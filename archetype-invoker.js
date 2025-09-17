/**
 * BIOFEEDBACK SYSTEM
 * Sistema de Coerência Cardíaca com Integração de Wearables
 * Monitora HRV e estados coerentes para otimizar manifestações
 * Versão 1.0
 */

class BiofeedbackSystem {
    constructor() {
        this.isConnected = false;
        this.wearableDevice = null;
        this.apiEndpoint = null;
        this.heartRateData = [];
        this.hrvData = [];
        this.coherenceLevel = 0;
        this.coherenceState = 'preparing'; // preparing, low, medium, high, peak
        this.isMonitoring = false;
        this.biofeedbackInterval = null;
        
        this.coherenceHistory = [];
        this.optimalStates = [];
        this.manifestationReadiness = 0;
        
        // Parâmetros de coerência
        this.coherenceThresholds = {
            low: 30,
            medium: 60,
            high: 80,
            peak: 95
        };

        this.initializeSystem();
    }

    /**
     * Inicialização do sistema
     */
    initializeSystem() {
        console.log('💓 Inicializando Sistema de Biofeedback');
        
        this.setupEventListeners();
        this.loadStoredSettings();
        this.startHeartSimulation(); // Simulação até conexão real
        
        console.log('✅ Sistema de Biofeedback inicializado');
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        const connectWearable = document.getElementById('connectWearable');
        if (connectWearable) {
            connectWearable.addEventListener('click', () => {
                this.connectWearableDevice();
            });
        }

        // Listener para quando o modo de manifestação muda
        const manifestationMode = document.getElementById('manifestationMode');
        if (manifestationMode) {
            manifestationMode.addEventListener('change', () => {
                this.adjustCoherenceTargets();
            });
        }
    }

    /**
     * Conectar dispositivo wearable
     */
    async connectWearableDevice() {
        const apiUrl = document.getElementById('wearable-api')?.value;
        
        if (!apiUrl) {
            // Tentar detectar dispositivos disponíveis
            await this.detectAvailableDevices();
            return;
        }

        console.log('📱 Tentando conectar ao dispositivo wearable...');
        
        try {
            // Tentar conexão via Web Bluetooth (se disponível)
            if (navigator.bluetooth) {
                await this.connectViaBluetooth();
            } else {
                // Fallback para API REST
                await this.connectViaAPI(apiUrl);
            }
        } catch (error) {
            console.error('❌ Erro ao conectar dispositivo:', error);
            this.showConnectionError(error);
        }
    }

    /**
     * Detectar dispositivos disponíveis
     */
    async detectAvailableDevices() {
        console.log('🔍 Detectando dispositivos disponíveis...');
        
        const devices = [];
        
        // Verificar Web Bluetooth
        if (navigator.bluetooth) {
            devices.push({
                type: 'bluetooth',
                name: 'Dispositivos Bluetooth HR',
                available: true
            });
        }
        
        // Verificar WebHID (para dispositivos USB)
        if (navigator.hid) {
            devices.push({
                type: 'hid',
                name: 'Dispositivos USB HR',
                available: true
            });
        }
        
        // Verificar getUserMedia (para webcam como sensor improvisado)
        if (navigator.mediaDevices) {
            devices.push({
                type: 'camera',
                name: 'Câmera (PPG Improvisado)',
                available: true
            });
        }

        this.showDeviceSelection(devices);
    }

    /**
     * Conectar via Bluetooth
     */
    async connectViaBluetooth() {
        try {
            const device = await navigator.bluetooth.requestDevice({
                filters: [
                    { services: ['heart_rate'] },
                    { namePrefix: 'Polar' },
                    { namePrefix: 'Garmin' },
                    { namePrefix: 'Fitbit' }
                ],
                optionalServices: ['heart_rate', 'battery_service']
            });

            console.log('🔗 Dispositivo Bluetooth selecionado:', device.name);
            
            const server = await device.gatt.connect();
            const service = await server.getPrimaryService('heart_rate');
            const characteristic = await service.getCharacteristic('heart_rate_measurement');
            
            // Configurar notificações
            await characteristic.startNotifications();
            characteristic.addEventListener('characteristicvaluechanged', (event) => {
                this.handleHeartRateData(event.target.value);
            });

            this.isConnected = true;
            this.wearableDevice = device;
            this.updateConnectionStatus('Conectado via Bluetooth');
            
        } catch (error) {
            throw new Error(`Falha na conexão Bluetooth: ${error.message}`);
        }
    }

    /**
     * Conectar via API REST
     */
    async connectViaAPI(apiUrl) {
        try {
            const response = await fetch(`${apiUrl}/status`);
            if (!response.ok) {
                throw new Error(`API não responsiva: ${response.status}`);
            }
            
            const status = await response.json();
            console.log('🌐 API conectada:', status);
            
            this.apiEndpoint = apiUrl;
            this.isConnected = true;
            this.startAPIPolling();
            this.updateConnectionStatus('Conectado via API REST');
            
        } catch (error) {
            throw new Error(`Falha na conexão API: ${error.message}`);
        }
    }

    /**
     * Iniciar polling da API
     */
    startAPIPolling() {
        if (!this.apiEndpoint) return;
        
        const pollData = async () => {
            try {
                const response = await fetch(`${this.apiEndpoint}/heartrate`);
                const data = await response.json();
                
                this.processHeartRateFromAPI(data);
                
            } catch (error) {
                console.warn('⚠️ Erro no polling da API:', error);
            }
        };
        
        // Poll a cada 1 segundo
        this.biofeedbackInterval = setInterval(pollData, 1000);
    }

    /**
     * Processar dados de frequência cardíaca da API
     */
    processHeartRateFromAPI(data) {
        if (data.heartRate && data.heartRate > 0) {
            const timestamp = Date.now();
            
            this.heartRateData.push({
                bpm: data.heartRate,
                timestamp: timestamp,
                quality: data.quality || 'good'
            });
            
            // Calcular HRV se disponível
            if (data.rrIntervals) {
                this.calculateHRVFromRR(data.rrIntervals);
            } else {
                this.estimateHRV(data.heartRate);
            }
            
            this.updateBiofeedbackDisplay();
        }
    }

    /**
     * Lidar com dados de frequência cardíaca do Bluetooth
     */
    handleHeartRateData(value) {
        const heartRate = this.parseHeartRateValue(value);
        const timestamp = Date.now();
        
        this.heartRateData.push({
            bpm: heartRate,
            timestamp: timestamp,
            quality: 'bluetooth'
        });
        
        this.estimateHRV(heartRate);
        this.updateBiofeedbackDisplay();
    }

    /**
     * Analisar valor de frequência cardíaca do Bluetooth
     */
    parseHeartRateValue(value) {
        const flags = value.getUint8(0);
        let heartRate;
        
        if (flags & 0x01) {
            // 16-bit heart rate value
            heartRate = value.getUint16(1, true);
        } else {
            // 8-bit heart rate value
            heartRate = value.getUint8(1);
        }
        
        return heartRate;
    }

    /**
     * Estimar HRV baseado na frequência cardíaca
     */
    estimateHRV(heartRate) {
        // Método simplificado - em implementação real usaríamos RR intervals
        const timestamp = Date.now();
        
        // Simular variabilidade baseada na FC
        const baseVariability = 1000 / heartRate; // Intervalo base
        const variation = (Math.random() - 0.5) * 50; // Variação simulada
        
        const rrInterval = baseVariability + variation;
        
        this.hrvData.push({
            rrInterval: Math.max(400, rrInterval), // Mínimo 400ms
            timestamp: timestamp
        });
        
        // Manter apenas últimos 30 segundos
        const cutoff = timestamp - 30000;
        this.hrvData = this.hrvData.filter(d => d.timestamp > cutoff);
        
        this.calculateCoherence();
    }

    /**
     * Calcular HRV a partir de intervalos RR
     */
    calculateHRVFromRR(rrIntervals) {
        const timestamp = Date.now();
        
        rrIntervals.forEach(interval => {
            this.hrvData.push({
                rrInterval: interval,
                timestamp: timestamp
            });
        });
        
        // Manter apenas últimos 30 segundos
        const cutoff = timestamp - 30000;
        this.hrvData = this.hrvData.filter(d => d.timestamp > cutoff);
        
        this.calculateCoherence();
    }

    /**
     * Calcular coerência cardíaca
     */
    calculateCoherence() {
        if (this.hrvData.length < 10) {
            this.coherenceLevel = 0;
            return;
        }
        
        const intervals = this.hrvData.map(d => d.rrInterval);
        
        // Calcular RMSSD (raiz quadrada da média dos quadrados das diferenças)
        const differences = [];
        for (let i = 1; i < intervals.length; i++) {
            differences.push(Math.pow(intervals[i] - intervals[i-1], 2));
        }
        
        const rmssd = Math.sqrt(differences.reduce((a, b) => a + b, 0) / differences.length);
        
        // Análise de coerência por FFT simplificada
        const coherenceScore = this.analyzePowerSpectrum(intervals);
        
        // Combinar RMSSD e análise espectral
        this.coherenceLevel = Math.min(100, (rmssd * 0.1 + coherenceScore * 0.9));
        
        this.updateCoherenceState();
        this.recordCoherenceData();
    }

    /**
     * Analisar espectro de potência (versão simplificada)
     */
    analyzePowerSpectrum(intervals) {
        // Em implementação real usaríamos FFT
        // Aqui simulamos análise de regularidade/coerência
        
        const mean = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        const variance = intervals.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / intervals.length;
        const cv = Math.sqrt(variance) / mean; // Coeficiente de variação
        
        // Detectar ritmo coerente (0.1 Hz = 6 respirações por minuto)
        const coherentFreq = this.detectCoherentFrequency(intervals);
        
        // Score baseado em regularidade e presença de frequência coerente
        let coherenceScore = 0;
        
        if (coherentFreq > 0.08 && coherentFreq < 0.12) { // Próximo de 0.1 Hz
            coherenceScore += 50;
        }
        
        if (cv > 0.02 && cv < 0.06) { // Variabilidade ideal
            coherenceScore += 30;
        }
        
        // Penalizar arritmias
        if (cv > 0.15) {
            coherenceScore -= 20;
        }
        
        return Math.max(0, Math.min(100, coherenceScore));
    }

    /**
     * Detectar frequência coerente
     */
    detectCoherentFrequency(intervals) {
        // Método simplificado para detectar oscilação de 0.1 Hz
        if (intervals.length < 20) return 0;
        
        let peaks = 0;
        let valleys = 0;
        
        for (let i = 1; i < intervals.length - 1; i++) {
            if (intervals[i] > intervals[i-1] && intervals[i] > intervals[i+1]) peaks++;
            if (intervals[i] < intervals[i-1] && intervals[i] < intervals[i+1]) valleys++;
        }
        
        const oscillations = (peaks + valleys) / 2;
        const duration = (intervals.length - 1) * 1000; // ms
        const frequency = oscillations / (duration / 1000); // Hz
        
        return frequency;
    }

    /**
     * Atualizar estado de coerência
     */
    updateCoherenceState() {
        let newState = 'preparing';
        
        if (this.coherenceLevel >= this.coherenceThresholds.peak) {
            newState = 'peak';
        } else if (this.coherenceLevel >= this.coherenceThresholds.high) {
            newState = 'high';
        } else if (this.coherenceLevel >= this.coherenceThresholds.medium) {
            newState = 'medium';
        } else if (this.coherenceLevel >= this.coherenceThresholds.low) {
            newState = 'low';
        }
        
        if (newState !== this.coherenceState) {
            this.coherenceState = newState;
            this.onCoherenceStateChange(newState);
        }
    }

    /**
     * Callback para mudança de estado
     */
    onCoherenceStateChange(newState) {
        console.log(`💓 Estado de coerência: ${newState} (${Math.round(this.coherenceLevel)}%)`);
        
        // Notificar outros sistemas
        if (window.quantumEngine) {
            window.quantumEngine.logEvent(`Coerência cardíaca: ${newState}`);
        }
        
        // Ajustar manifestação baseada no estado
        this.adjustManifestationReadiness();
        
        // Feedback visual/auditivo baseado no estado
        this.provideBiofeedback(newState);
    }

    /**
     * Ajustar prontidão para manifestação
     */
    adjustManifestationReadiness() {
        const stateMultipliers = {
            'preparing': 0.2,
            'low': 0.4,
            'medium': 0.7,
            'high': 0.9,
            'peak': 1.0
        };
        
        this.manifestationReadiness = Math.round(this.coherenceLevel * stateMultipliers[this.coherenceState]);
    }

    /**
     * Fornecer biofeedback
     */
    provideBiofeedback(state) {
        const heartIcon = document.querySelector('.heart-icon');
        if (!heartIcon) return;
        
        // Ajustar cor e velocidade da animação
        const stateStyles = {
            'preparing': { color: '#666666', duration: '1.5s' },
            'low': { color: '#ff6666', duration: '1.2s' },
            'medium': { color: '#ffaa00', duration: '1.0s' },
            'high': { color: '#00ff00', duration: '0.8s' },
            'peak': { color: '#00ffff', duration: '0.6s' }
        };
        
        const style = stateStyles[state];
        heartIcon.style.background = style.color;
        heartIcon.style.animationDuration = style.duration;
        heartIcon.style.boxShadow = `0 0 20px ${style.color}`;
    }

    /**
     * Registrar dados de coerência
     */
    recordCoherenceData() {
        const record = {
            timestamp: Date.now(),
            coherenceLevel: this.coherenceLevel,
            coherenceState: this.coherenceState,
            manifestationReadiness: this.manifestationReadiness,
            heartRate: this.getCurrentHeartRate()
        };
        
        this.coherenceHistory.push(record);
        
        // Manter apenas últimas 2 horas
        const cutoff = Date.now() - 7200000;
        this.coherenceHistory = this.coherenceHistory.filter(r => r.timestamp > cutoff);
        
        // Detectar estados ótimos
        if (this.coherenceState === 'high' || this.coherenceState === 'peak') {
            this.recordOptimalState(record);
        }
    }

    /**
     * Registrar estado ótimo
     */
    recordOptimalState(record) {
        this.optimalStates.push({
            ...record,
            duration: this.calculateOptimalDuration()
        });
        
        // Manter apenas últimos 10 estados ótimos
        if (this.optimalStates.length > 10) {
            this.optimalStates.shift();
        }
        
        console.log('🎯 Estado ótimo registrado para manifestação');
    }

    /**
     * Calcular duração do estado ótimo
     */
    calculateOptimalDuration() {
        const recentOptimal = this.coherenceHistory.filter(r => 
            r.coherenceState === 'high' || r.coherenceState === 'peak'
        );
        
        if (recentOptimal.length < 2) return 0;
        
        const startTime = recentOptimal[0].timestamp;
        const endTime = recentOptimal[recentOptimal.length - 1].timestamp;
        
        return endTime - startTime; // Duration in ms
    }

    /**
     * Obter frequência cardíaca atual
     */
    getCurrentHeartRate() {
        if (this.heartRateData.length === 0) return 0;
        return this.heartRateData[this.heartRateData.length - 1].bpm;
    }

    /**
     * Atualizar display de biofeedback
     */
    updateBiofeedbackDisplay() {
        const hrvStatus = document.getElementById('hrv-status');
        const coherenceLevel = document.getElementById('coherence-level');
        
        if (hrvStatus) {
            const currentHR = this.getCurrentHeartRate();
            const status = this.isConnected ? `FC: ${currentHR} BPM` : 'Simulação ativa';
            hrvStatus.textContent = `Status: ${status}`;
        }
        
        if (coherenceLevel) {
            coherenceLevel.textContent = `Coerência: ${Math.round(this.coherenceLevel)}% (${this.coherenceState})`;
            
            // Cor baseada no estado
            const colors = {
                'preparing': '#666666',
                'low': '#ff6666',
                'medium': '#ffaa00',
                'high': '#00ff00',
                'peak': '#00ffff'
            };
            coherenceLevel.style.color = colors[this.coherenceState];
        }
    }

    /**
     * Iniciar simulação de batimentos cardíacos
     */
    startHeartSimulation() {
        console.log('💓 Iniciando simulação de batimentos cardíacos');
        
        const simulateHeartbeat = () => {
            // Simular FC variando entre 60-100 BPM
            const baseBPM = 70;
            const variation = Math.sin(Date.now() / 10000) * 15; // Variação lenta
            const noise = (Math.random() - 0.5) * 10; // Ruído
            const simulatedBPM = Math.round(baseBPM + variation + noise);
            
            const timestamp = Date.now();
            this.heartRateData.push({
                bpm: Math.max(50, Math.min(120, simulatedBPM)),
                timestamp: timestamp,
                quality: 'simulated'
            });
            
            // Manter apenas últimos 60 segundos
            const cutoff = timestamp - 60000;
            this.heartRateData = this.heartRateData.filter(d => d.timestamp > cutoff);
            
            // Simular HRV
            this.estimateHRV(simulatedBPM);
            this.updateBiofeedbackDisplay();
        };
        
        // Simular a cada 1 segundo
        this.biofeedbackInterval = setInterval(simulateHeartbeat, 1000);
    }

    /**
     * Parar monitoramento
     */
    stopMonitoring() {
        this.isMonitoring = false;
        
        if (this.biofeedbackInterval) {
            clearInterval(this.biofeedbackInterval);
            this.biofeedbackInterval = null;
        }
        
        console.log('💓 Monitoramento pausado');
    }

    /**
     * Ajustar alvos de coerência baseado no modo
     */
    adjustCoherenceTargets() {
        const mode = document.getElementById('manifestationMode')?.value;
        
        // Diferentes modos podem ter alvos diferentes
        const modeTargets = {
            'cura': { low: 40, medium: 70, high: 85, peak: 98 },
            'abundancia': { low: 35, medium: 65, high: 82, peak: 95 },
            'amor': { low: 45, medium: 75, high: 88, peak: 97 },
            'intuicao': { low: 50, medium: 80, high: 90, peak: 99 },
            'default': { low: 30, medium: 60, high: 80, peak: 95 }
        };
        
        this.coherenceThresholds = modeTargets[mode] || modeTargets['default'];
        console.log(`💓 Alvos ajustados para modo: ${mode}`);
    }

    /**
     * Mostrar seleção de dispositivos
     */
    showDeviceSelection(devices) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            border: 2px solid #00ffff;
            border-radius: 10px;
            padding: 20px;
            z-index: 10001;
            color: #ffffff;
            min-width: 400px;
        `;
        
        let content = '<h3>📱 Selecionar Dispositivo</h3>';
        
        devices.forEach((device, index) => {
            content += `
                <div style="margin: 10px 0; padding: 10px; border: 1px solid #00ffff; cursor: pointer;" 
                     onclick="window.biofeedbackSystem.selectDevice('${device.type}')">
                    <strong>${device.name}</strong><br>
                    <small>Tipo: ${device.type}</small>
                </div>
            `;
        });
        
        content += `
            <div style="margin-top: 20px; text-align: center;">
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="padding: 10px 20px; background: transparent; border: 1px solid #ff0000; color: #ff0000; cursor: pointer;">
                    Cancelar
                </button>
            </div>
        `;
        
        modal.innerHTML = content;
        document.body.appendChild(modal);
    }

    /**
     * Selecionar tipo de dispositivo
     */
    async selectDevice(type) {
        // Remover modal
        const modal = document.getElementById('device-selection');
        if (modal) modal.remove();
        
        console.log(`📱 Selecionado dispositivo tipo: ${type}`);
        
        try {
            switch (type) {
                case 'bluetooth':
                    await this.connectViaBluetooth();
                    break;
                case 'camera':
                    await this.connectViaCamera();
                    break;
                case 'hid':
                    await this.connectViaHID();
                    break;
                default:
                    throw new Error('Tipo de dispositivo não suportado');
            }
        } catch (error) {
            console.error('❌ Erro na conexão:', error);
            this.showConnectionError(error);
        }
    }

    /**
     * Conectar via câmera (PPG improvisado)
     */
    async connectViaCamera() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'user' },
                audio: false 
            });
            
            console.log('📹 Câmera conectada para PPG');
            
            // Criar elemento de vídeo oculto
            const video = document.createElement('video');
            video.srcObject = stream;
            video.play();
            video.style.display = 'none';
            document.body.appendChild(video);
            
            this.isConnected = true;
            this.wearableDevice = { type: 'camera', stream: stream };
            this.startCameraPPG(video);
            this.updateConnectionStatus('Conectado via Câmera (PPG)');
            
        } catch (error) {
            throw new Error(`Falha na conexão da câmera: ${error.message}`);
        }
    }

    /**
     * Iniciar PPG via câmera
     */
    startCameraPPG(video) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 100;
        canvas.height = 100;
        
        const processPPG = () => {
            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imageData.data;
                
                // Calcular média do canal vermelho (PPG)
                let redSum = 0;
                for (let i = 0; i < data.length; i += 4) {
                    redSum += data[i]; // Canal vermelho
                }
                
                const redAverage = redSum / (data.length / 4);
                
                // Simular detecção de pico baseada na variação do vermelho
                const simulatedBPM = this.extractBPMFromRedChannel(redAverage);
                
                const timestamp = Date.now();
                this.heartRateData.push({
                    bpm: simulatedBPM,
                    timestamp: timestamp,
                    quality: 'camera_ppg',
                    redValue: redAverage
                });
                
                this.estimateHRV(simulatedBPM);
                this.updateBiofeedbackDisplay();
            }
            
            if (this.isConnected && this.wearableDevice?.type === 'camera') {
                requestAnimationFrame(processPPG);
            }
        };
        
        processPPG();
    }

    /**
     * Extrair BPM do canal vermelho (método simplificado)
     */
    extractBPMFromRedChannel(redValue) {
        // Método muito simplificado - implementação real seria mais complexa
        const baselineRed = 120; // Valor base
        const variation = Math.abs(redValue - baselineRed);
        
        // Simular BPM baseado na variação
        const baseBPM = 70;
        const bpmVariation = (variation / 50) * 20; // Converter variação para BPM
        
        return Math.round(Math.max(50, Math.min(120, baseBPM + bpmVariation - 10)));
    }

    /**
     * Atualizar status de conexão
     */
    updateConnectionStatus(status) {
        const connectBtn = document.getElementById('connectWearable');
        if (connectBtn) {
            connectBtn.textContent = this.isConnected ? '✅ Conectado' : '📱 Conectar Wearable';
            connectBtn.disabled = this.isConnected;
        }
        
        console.log(`💓 Status: ${status}`);
    }

    /**
     * Mostrar erro de conexão
     */
    showConnectionError(error) {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(255, 0, 0, 0.9);
            color: white;
            padding: 15px;
            border-radius: 5px;
            z-index: 10000;
            max-width: 300px;
        `;
        errorDiv.innerHTML = `
            <h4>❌ Erro de Conexão</h4>
            <p>${error.message}</p>
            <small>Continuando com simulação...</small>
        `;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }

    /**
     * Carregar configurações salvas
     */
    loadStoredSettings() {
        try {
            const stored = localStorage.getItem('biofeedback_settings');
            if (stored) {
                const settings = JSON.parse(stored);
                this.coherenceThresholds = settings.thresholds || this.coherenceThresholds;
                this.apiEndpoint = settings.apiEndpoint;
                console.log('💓 Configurações carregadas');
            }
        } catch (error) {
            console.warn('⚠️ Erro ao carregar configurações:', error);
        }
    }

    /**
     * Salvar configurações
     */
    saveSettings() {
        try {
            const settings = {
                thresholds: this.coherenceThresholds,
                apiEndpoint: this.apiEndpoint,
                lastUpdated: Date.now()
            };
            localStorage.setItem('biofeedback_settings', JSON.stringify(settings));
        } catch (error) {
            console.warn('⚠️ Erro ao salvar configurações:', error);
        }
    }

    /**
     * Obter estatísticas de coerência
     */
    getCoherenceStats() {
        if (this.coherenceHistory.length === 0) {
            return {
                averageCoherence: 0,
                peakStates: 0,
                optimalDuration: 0,
                manifestationReadiness: 0
            };
        }
        
        const avgCoherence = this.coherenceHistory.reduce((sum, r) => sum + r.coherenceLevel, 0) / this.coherenceHistory.length;
        const peakStates = this.coherenceHistory.filter(r => r.coherenceState === 'peak').length;
        const totalOptimalTime = this.optimalStates.reduce((sum, s) => sum + (s.duration || 0), 0);
        
        return {
            averageCoherence: Math.round(avgCoherence),
            peakStates: peakStates,
            optimalDuration: Math.round(totalOptimalTime / 1000), // segundos
            manifestationReadiness: this.manifestationReadiness,
            currentState: this.coherenceState,
            isConnected: this.isConnected
        };
    }

    /**
     * Integração com sistema de manifestação
     */
    enhanceManifestationWithBiofeedback(intention, quantumCode) {
        const stats = this.getCoherenceStats();
        
        return {
            originalIntention: intention,
            coherenceBoost: Math.round(this.coherenceLevel),
            manifestationReadiness: this.manifestationReadiness,
            currentState: this.coherenceState,
            optimalStates: this.optimalStates.length,
            biofeedbackActive: this.isConnected,
            heartRateVariability: this.hrvData.length > 0 ? 'Active' : 'Simulated',
            coherenceGuidance: this.generateCoherenceGuidance()
        };
    }

    /**
     * Gerar orientação de coerência
     */
    generateCoherenceGuidance() {
        const guidances = {
            'preparing': 'Respire profundamente e concentre-se no coração. A coerência está se desenvolvendo.',
            'low': 'Continue a respiração consciente. Visualize gratidão fluindo do coração.',
            'medium': 'Excelente! Mantenha o foco no coração e respire em ritmo suave.',
            'high': 'Estado ideal para manifestação! Sua energia cardíaca está alinhada.',
            'peak': 'Coerência perfeita! Este é o momento ideal para programar sua intenção.'
        };
        
        return guidances[this.coherenceState] || guidances['preparing'];
    }

    /**
     * Sistema de diagnóstico
     */
    runDiagnostic() {
        return {
            biofeedbackSystem: {
                connected: this.isConnected,
                monitoring: this.isMonitoring,
                deviceType: this.wearableDevice?.type || 'none',
                coherenceState: this.coherenceState,
                coherenceLevel: this.coherenceLevel,
                manifestationReadiness: this.manifestationReadiness,
                dataPoints: {
                    heartRate: this.heartRateData.length,
                    hrv: this.hrvData.length,
                    coherenceHistory: this.coherenceHistory.length
                }
            },
            stats: this.getCoherenceStats(),
            timestamp: new Date().toISOString()
        };
    }

    /**
     * Desconectar dispositivo
     */
    disconnect() {
        this.stopMonitoring();
        this.isConnected = false;
        
        if (this.wearableDevice?.stream) {
            this.wearableDevice.stream.getTracks().forEach(track => track.stop());
        }
        
        this.wearableDevice = null;
        this.updateConnectionStatus('Desconectado');
        
        // Voltar para simulação
        this.startHeartSimulation();
        
        console.log('💓 Dispositivo desconectado');
    }
}

// Instância global do sistema de biofeedback
window.biofeedbackSystem = new BiofeedbackSystem();