/**
 * MAIN.JS - Sistema Principal de Controle
 * Coordena todos os subsistemas e gerencia o fluxo do ritual
 * Versão 3.0
 */

class MainController {
    constructor() {
        this.currentStep = 'idle';
        this.ritualActive = false;
        this.config = {};
        this.manifestationData = {};
        this.timers = {};
        this.audioElements = {};
        this.workflow = {
            active: false,
            steps: ['preparation', 'gnostic', 'collapse', 'maharishi', 'release'],
            currentIndex: -1
        };

        this.initializeSystem();
    }

    /**
     * Inicialização do sistema principal
     */
    initializeSystem() {
        console.log('🌌 Inicializando Servidor do Caos');
        
        // Aguardar carregamento dos subsistemas
        this.waitForSubsystems().then(() => {
            this.setupEventListeners();
            this.loadStoredConfig();
            this.initializeInterface();
            this.startSystemMonitoring();
            
            console.log('✅ Sistema principal inicializado');
        });
    }

    /**
     * Aguardar carregamento dos subsistemas
     */
    async waitForSubsystems() {
        const maxWait = 10000; // 10 segundos
        const interval = 100;
        let waited = 0;

        while (waited < maxWait) {
            if (window.quantumEngine && window.subliminalSystem && 
                window.runeSystem && window.tulpaEgregoraSystem) {
                return;
            }
            await new Promise(resolve => setTimeout(resolve, interval));
            waited += interval;
        }
        
        console.warn('⚠️ Alguns subsistemas podem não ter carregado completamente');
    }

    /**
     * Configurar event listeners principais
     */
    setupEventListeners() {
        // Form principal
        const manifestForm = document.getElementById('manifestForm');
        if (manifestForm) {
            manifestForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.startManifestation();
            });
        }

        // Botões de análise e teste
        const analyzeBtn = document.getElementById('analyzeBtn');
        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', () => this.analyzeIntention());
        }

        const testConnectionBtn = document.getElementById('testConnectionBtn');
        if (testConnectionBtn) {
            testConnectionBtn.addEventListener('click', () => this.testConnection());
        }

        // Controles de áudio
        const playBinauralBtn = document.getElementById('playBinauralBtn');
        if (playBinauralBtn) {
            playBinauralBtn.addEventListener('click', () => this.playBinauralBeats());
        }

        const playSubliminalBtn = document.getElementById('playSubliminalBtn');
        if (playSubliminalBtn) {
            playSubliminalBtn.addEventListener('click', () => this.playSubliminal());
        }

        // Workflow do ritual
        this.setupRitualEventListeners();

        // Listeners de formulário
        this.setupFormEventListeners();
    }

    /**
     * Event listeners do ritual
     */
    setupRitualEventListeners() {
        // Preparação
        const continuePreparationBtn = document.getElementById('continuePreparationBtn');
        if (continuePreparationBtn) {
            continuePreparationBtn.addEventListener('click', () => this.continueToGnostic());
        }

        // Estado gnóstico
        const startGnosticBtn = document.getElementById('startGnosticBtn');
        if (startGnosticBtn) {
            startGnosticBtn.addEventListener('click', () => this.startGnosticInduction());
        }

        // Colapso
        const collapseBtn = document.getElementById('collapseBtn');
        if (collapseBtn) {
            collapseBtn.addEventListener('click', () => this.executeCollapse());
        }

        // Maharishi
        const maharishiBtn = document.getElementById('maharishiBtn');
        if (maharishiBtn) {
            maharishiBtn.addEventListener('click', () => this.activateMaharishi());
        }

        // Liberação
        const closeEyesBtn = document.getElementById('closeEyesBtn');
        if (closeEyesBtn) {
            closeEyesBtn.addEventListener('click', () => this.closeVisualization());
        }

        const distractBtn = document.getElementById('distractBtn');
        if (distractBtn) {
            distractBtn.addEventListener('click', () => this.activateDistraction());
        }

        // Checklist de preparação
        this.setupPreparationChecklist();
    }

    /**
     * Setup do checklist de preparação
     */
    setupPreparationChecklist() {
        const checkboxes = ['prep1', 'prep2', 'prep3', 'prep4'];
        const continueBtn = document.getElementById('continuePreparationBtn');

        checkboxes.forEach(id => {
            const checkbox = document.getElementById(id);
            if (checkbox) {
                checkbox.addEventListener('change', () => {
                    const allChecked = checkboxes.every(checkId => {
                        const check = document.getElementById(checkId);
                        return check && check.checked;
                    });
                    
                    if (continueBtn) {
                        continueBtn.disabled = !allChecked;
                    }
                });
            }
        });
    }

    /**
     * Event listeners do formulário
     */
    setupFormEventListeners() {
        // Análise em tempo real da intenção
        const intentField = document.getElementById('intent');
        if (intentField) {
            let timeout;
            intentField.addEventListener('input', () => {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    this.analyzeIntentionRealtime();
                }, 1000);
            });
        }

        // Modo de manifestação
        const manifestationMode = document.getElementById('manifestationMode');
        if (manifestationMode) {
            manifestationMode.addEventListener('change', () => {
                this.updateModeSettings();
            });
        }

        // Frequências Solfeggio
        this.setupSolfeggioControls();

        // Upload de arquivos
        this.setupFileUploads();
    }

    /**
     * Configurar controles Solfeggio
     */
    setupSolfeggioControls() {
        const container = document.getElementById('solfeggio-freq');
        if (!container) return;

        const frequencies = [
            { freq: 396, name: 'Libertação do Medo' },
            { freq: 417, name: 'Facilitação da Mudança' },
            { freq: 528, name: 'Transformação e Milagres' },
            { freq: 639, name: 'Conexão e Relacionamentos' },
            { freq: 741, name: 'Expressão e Soluções' },
            { freq: 852, name: 'Despertar da Intuição' }
        ];

        frequencies.forEach(f => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'frequency-btn';
            button.textContent = `${f.freq}Hz`;
            button.title = f.name;
            button.addEventListener('click', () => this.selectFrequency(f.freq));
            container.appendChild(button);
        });
    }

    /**
     * Setup de uploads de arquivo
     */
    setupFileUploads() {
        const testimonyPhoto = document.getElementById('testimonyPhoto');
        if (testimonyPhoto) {
            testimonyPhoto.addEventListener('change', (e) => {
                this.handleTestimonyPhoto(e.target.files[0]);
            });
        }

        const radionicGraphic = document.getElementById('radionicGraphic');
        if (radionicGraphic) {
            radionicGraphic.addEventListener('change', (e) => {
                this.handleRadionicGraphic(e.target.files[0]);
            });
        }
    }

    /**
     * Analisar intenção
     */
    analyzeIntention() {
        const intent = document.getElementById('intent').value;
        if (!intent) {
            this.showMessage('Digite uma intenção para análise', 'warning');
            return;
        }

        console.log('🔍 Analisando intenção:', intent);

        // Análise básica
        const analysis = this.performIntentionAnalysis(intent);
        this.displayIntentionAnalysis(analysis);

        // Sugerir runa baseada na análise
        if (window.runeSystem) {
            const mode = document.getElementById('manifestationMode').value;
            window.runeSystem.suggestRune(mode, intent);
        }

        // Configurar mensagens subliminares
        if (window.subliminalSystem) {
            const mode = document.getElementById('manifestationMode').value;
            window.subliminalSystem.configureSubliminalMessages(intent, mode);
        }
    }

    /**
     * Análise em tempo real da intenção
     */
    analyzeIntentionRealtime() {
        const intent = document.getElementById('intent').value;
        if (intent.length < 10) return;

        const analysis = this.performIntentionAnalysis(intent);
        const display = document.getElementById('intent-analysis');
        
        if (display) {
            display.classList.remove('hidden');
            display.innerHTML = `
                <div class="analysis-result">
                    <strong>Força da Intenção:</strong> ${analysis.strength}%<br>
                    <strong>Clareza:</strong> ${analysis.clarity}<br>
                    <strong>Tempo Verbal:</strong> ${analysis.tense}
                </div>
            `;
        }
    }

    /**
     * Realizar análise da intenção
     */
    performIntentionAnalysis(intent) {
        const words = intent.toLowerCase().split(' ');
        let strength = 50;
        let clarity = 'Média';
        let tense = 'Indefinido';

        // Análise de força
        const powerWords = ['sou', 'tenho', 'mereço', 'recebo', 'manifesto', 'realizo'];
        const weakWords = ['espero', 'gostaria', 'talvez', 'quero', 'desejo'];
        
        powerWords.forEach(word => {
            if (intent.toLowerCase().includes(word)) strength += 15;
        });
        
        weakWords.forEach(word => {
            if (intent.toLowerCase().includes(word)) strength -= 10;
        });

        // Análise de tempo verbal
        if (intent.includes('sou') || intent.includes('tenho') || intent.includes('estou')) {
            tense = 'Presente (Ideal)';
            strength += 20;
        } else if (intent.includes('serei') || intent.includes('terei') || intent.includes('vou')) {
            tense = 'Futuro (Menos Efetivo)';
            strength -= 10;
        }

        // Análise de clareza
        if (intent.length > 100) {
            clarity = 'Muito Específica';
        } else if (intent.length > 50) {
            clarity = 'Boa Especificidade';
        } else if (intent.length < 20) {
            clarity = 'Muito Vaga';
            strength -= 15;
        }

        strength = Math.max(0, Math.min(100, strength));

        return { strength, clarity, tense, wordCount: words.length };
    }

    /**
     * Exibir análise da intenção
     */
    displayIntentionAnalysis(analysis) {
        const display = document.getElementById('intent-analysis');
        if (!display) return;

        display.classList.remove('hidden');
        display.innerHTML = `
            <div class="analysis-detailed">
                <h4>📊 Análise da Intenção</h4>
                <div class="strength-bar">
                    <div class="strength-fill" style="width: ${analysis.strength}%"></div>
                    <span>Força: ${analysis.strength}%</span>
                </div>
                <p><strong>Clareza:</strong> ${analysis.clarity}</p>
                <p><strong>Tempo Verbal:</strong> ${analysis.tense}</p>
                <p><strong>Palavras:</strong> ${analysis.wordCount}</p>
                ${analysis.strength < 70 ? '<p class="suggestion">💡 Dica: Use tempo presente ("Eu sou" ao invés de "Eu serei")</p>' : ''}
            </div>
        `;
    }

    /**
     * Testar conexão
     */
    async testConnection() {
        const statusIndicator = document.getElementById('status-indicator');
        const statusText = document.getElementById('status-text');

        if (statusIndicator && statusText) {
            statusText.textContent = 'Testando conexão...';
            statusIndicator.className = 'status-indicator testing';
        }

        try {
            // Simular teste de conexão
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Verificar configuração do GitHub
            const config = this.getStoredConfig();
            const hasConfig = config.github_token && config.repo_owner && config.repo_name;
            
            if (hasConfig) {
                if (statusIndicator && statusText) {
                    statusText.textContent = 'Conexão estabelecida';
                    statusIndicator.className = 'status-indicator connected';
                }
                this.showMessage('✅ Conexão com campo quântico estabelecida', 'success');
            } else {
                if (statusIndicator && statusText) {
                    statusText.textContent = 'Configuração necessária';
                    statusIndicator.className = 'status-indicator warning';
                }
                this.showMessage('⚠️ Configure suas credenciais GitHub para conectar ao campo', 'warning');
            }
        } catch (error) {
            if (statusIndicator && statusText) {
                statusText.textContent = 'Erro de conexão';
                statusIndicator.className = 'status-indicator error';
            }
            this.showMessage('❌ Erro ao conectar com o campo quântico', 'error');
            console.error('Erro no teste de conexão:', error);
        }
    }

    /**
     * Iniciar manifestação
     */
    startManifestation() {
        console.log('✨ Iniciando processo de manifestação');

        // Coletar dados do formulário
        this.manifestationData = this.collectFormData();
        
        // 🔮 Gerar código quântico único e simbólico
        function generateQuantumCode(intent) {
        // normalizar texto da intenção
        const cleanIntent = intent.trim().toUpperCase();

        // hash simples baseado nos caracteres da intenção
        let hash = 0;
        for (let i = 0; i < cleanIntent.length; i++) {
            hash = (hash << 5) - hash + cleanIntent.charCodeAt(i);
            hash |= 0; // converte para 32-bit int
        }

        // timestamp em base36 (curto e único no tempo)
        const timePart = Date.now().toString(36).toUpperCase();

        // parte aleatória para reforçar unicidade
        const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();

        // monta o código no formato simbólico
        return `Q-${Math.abs(hash).toString(36).toUpperCase()}-${timePart}-${randomPart}`;
        }

        // gerar código e atualizar display
        const generatedCode = generateQuantumCode(this.manifestationData.intent);
        updateQuantumCode(generatedCode);

        
        // Validar dados
        if (!this.validateManifestationData()) {
            return;
        }

        // Mostrar seção de preparação
        this.showRitualSection('preparation-section');
        this.workflow.currentIndex = 0;
        this.ritualActive = true;

        // Inicializar quantum engine
        if (window.quantumEngine) {
            window.quantumEngine.initializeManifestation(this.manifestationData);
        }

        // Ativar sistemas auxiliares
        this.activateAuxiliarySystems();

        this.showMessage('🌌 Ritual de manifestação iniciado', 'success');
    }

    /**
     * Coletar dados do formulário
     */
    collectFormData() {
        return {
            intent: document.getElementById('intent').value,
            name: document.getElementById('name').value,
            birthDate: document.getElementById('birthDate').value,
            location: document.getElementById('location').value,
            manifestationMode: document.getElementById('manifestationMode').value,
            runeType: document.getElementById('runeType').value,
            pantacleType: document.getElementById('pantacleType').value,
            timestamp: Date.now()
        };
    }

    /**
     * Validar dados de manifestação
     */
    validateManifestationData() {
        const { intent, name, birthDate } = this.manifestationData;

        if (!intent || intent.trim().length < 10) {
            this.showMessage('❌ A intenção deve ter pelo menos 10 caracteres', 'error');
            return false;
        }

        if (!name || name.trim().length < 2) {
            this.showMessage('❌ Nome é obrigatório', 'error');
            return false;
        }

        if (!birthDate) {
            this.showMessage('❌ Data de nascimento é obrigatória', 'error');
            return false;
        }

        return true;
    }

    /**
     * Ativar sistemas auxiliares
     */
    activateAuxiliarySystems() {
        const { manifestationMode, intent } = this.manifestationData;

        // Sistema Subliminar
        if (window.subliminalSystem) {
            window.subliminalSystem.configureSubliminalMessages(intent, manifestationMode);
            window.subliminalSystem.activateRitualReinforcement(intent);
        }

        // Sistema de Runas
        if (window.runeSystem && this.manifestationData.runeType !== 'none') {
            window.runeSystem.selectRune(this.manifestationData.runeType);
            window.runeSystem.activateRunicEnergy();
        }

        // Sistema Tulpa-Egrégora
        if (window.tulpaEgregoraSystem) {
            if (manifestationMode === 'tulpa') {
                window.tulpaEgregoraSystem.createTulpa(intent, `Tulpa de ${this.manifestationData.name}`);
            } else if (manifestationMode === 'egregora') {
                const config = this.getStoredConfig();
                const egregoraName = config.egregora_name || 'Servidor do Caos';
                window.tulpaEgregoraSystem.connectToEgregora(egregoraName, intent);
            }
        }
    }

    /**
     * Continuar para estado gnóstico
     */
    continueToGnostic() {
        this.hideRitualSection('preparation-section');
        this.showRitualSection('gnostic-section');
        this.workflow.currentIndex = 1;
        
        console.log('🧘 Preparação para estado gnóstico');
    }

    /**
     * Iniciar indução gnóstica
     */
    startGnosticInduction() {
        console.log('🌀 Iniciando indução gnóstica');
        
        const timer = document.getElementById('gnostic-timer');
        const breathingGuide = document.getElementById('breathing-guide');
        
        if (breathingGuide) {
            breathingGuide.style.display = 'block';
        }

        // Timer de 3 minutos
        this.startTimer('gnostic', 180, (timeLeft) => {
            if (timer) {
                const minutes = Math.floor(timeLeft / 60);
                const seconds = timeLeft % 60;
                timer.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            }
        }, () => {
            this.completeGnosticInduction();
        });

        // Ativar áudio binaural theta
        this.playBinauralBeats('theta');

        // Ativar programação subliminar gnóstica
        if (window.subliminalSystem) {
            window.subliminalSystem.programGnosticAffirmations(this.manifestationData.intent);
        }

        // Animar guia de respiração
        this.animateBreathingGuide();
    }

    /**
     * Animar guia de respiração
     */
    animateBreathingGuide() {
        const breathCircle = document.querySelector('.breath-circle');
        if (!breathCircle) return;

        let phase = 'inhale';
        const cycleTime = 8000; // 8 segundos por ciclo completo

        const animate = () => {
            if (phase === 'inhale') {
                breathCircle.style.transform = 'scale(1.5)';
                breathCircle.style.background = 'rgba(0, 255, 255, 0.3)';
                setTimeout(() => {
                    phase = 'hold1';
                    breathCircle.style.background = 'rgba(255, 255, 0, 0.3)';
                }, 2000);
            } else if (phase === 'hold1') {
                setTimeout(() => {
                    phase = 'exhale';
                    breathCircle.style.transform = 'scale(0.8)';
                    breathCircle.style.background = 'rgba(255, 100, 100, 0.3)';
                }, 2000);
            } else if (phase === 'exhale') {
                setTimeout(() => {
                    phase = 'hold2';
                    breathCircle.style.background = 'rgba(100, 255, 100, 0.3)';
                }, 2000);
            } else {
                setTimeout(() => {
                    phase = 'inhale';
                }, 2000);
            }

            if (this.timers.gnostic) {
                setTimeout(animate, cycleTime);
            }
        };

        animate();
    }

    /**
     * Completar indução gnóstica
     */
    completeGnosticInduction() {
        console.log('🌀 Indução gnóstica completada');
        
        this.hideRitualSection('gnostic-section');
        this.showRitualSection('collapse-section');
        this.workflow.currentIndex = 2;
    }

    /**
     * Executar colapso da função de onda
     */
    executeCollapse() {
        console.log('👁️‍🗨️ Executando colapso da função de onda');
        
        const timer = document.getElementById('collapse-timer');
        const quantumStates = document.getElementById('quantum-states');
        
        // Animar estados quânticos
        if (quantumStates) {
            const states = quantumStates.querySelectorAll('.state-bubble');
            states.forEach((state, index) => {
                setTimeout(() => {
                    state.classList.add('collapsing');
                    if (state.dataset.state === 'reality') {
                        setTimeout(() => {
                            state.classList.add('collapsed');
                        }, 3000);
                    }
                }, index * 1000);
            });
        }

        // Timer de 7 segundos
        this.startTimer('collapse', 7, (timeLeft) => {
            if (timer) {
                timer.textContent = `0:0${timeLeft}`;
            }
        }, () => {
            this.completeCollapse();
        });

        // Intensificar visualização
        if (window.quantumEngine) {
            window.quantumEngine.intensifyVisualization();
        }
    }

    /**
     * Completar colapso
     */
    completeCollapse() {
        console.log('✨ Colapso da função de onda completado');
        
        this.hideRitualSection('collapse-section');
        
        // Verificar se Maharishi está ativo
        if (window.tulpaEgregoraSystem && window.tulpaEgregoraSystem.maharishiEffect.active) {
            this.showRitualSection('maharishi-section');
            this.workflow.currentIndex = 3;
        } else {
            this.showRitualSection('release-section');
            this.workflow.currentIndex = 4;
        }
    }

    /**
     * Ativar Maharishi
     */
    activateMaharishi() {
        console.log('🧘‍♂️ Ativando Efeito Maharishi');
        
        if (window.tulpaEgregoraSystem) {
            window.tulpaEgregoraSystem.activateMaharishiEffect();
        }

        setTimeout(() => {
            this.hideRitualSection('maharishi-section');
            this.showRitualSection('release-section');
            this.workflow.currentIndex = 4;
        }, 5000);
    }

    /**
     * Fechar visualização
     */
    closeVisualization() {
        const visualization = document.getElementById('visualization');
        if (visualization) {
            visualization.style.display = 'none';
        }
        console.log('👁️ Visualização fechada');
    }

    /**
     * Ativar distração
     */
    activateDistraction() {
        // Parar todos os áudios rituais
        this.stopAllAudio();
        
        // Tocar música relaxante ou sons da natureza
        this.playDistractingAudio();
        
        // Mostrar mensagem de sucesso
        this.showFinalSuccessMessage();
        
        console.log('🎵 Sistema de distração ativado');
    }

    /**
     * Mostrar seção do ritual
     */
    showRitualSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.style.display = 'block';
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }

    /**
     * Ocultar seção do ritual
     */
    hideRitualSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.style.display = 'none';
        }
    }

    /**
     * Iniciar timer
     */
    startTimer(name, seconds, callback, onComplete) {
        if (this.timers[name]) {
            clearInterval(this.timers[name]);
        }

        let timeLeft = seconds;
        
        this.timers[name] = setInterval(() => {
            if (callback) callback(timeLeft);
            
            timeLeft--;
            
            if (timeLeft < 0) {
                clearInterval(this.timers[name]);
                delete this.timers[name];
                if (onComplete) onComplete();
            }
        }, 1000);
    }

    /**
     * Tocar batimentos binaurais
     */
    playBinauralBeats(type = 'theta') {
        console.log(`🎧 Reproduzindo batimentos binaurais: ${type}`);
        
        // Implementação básica com Web Audio API
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            
            const frequencies = {
                theta: { left: 200, right: 206 }, // 6 Hz diferença
                alpha: { left: 200, right: 210 }, // 10 Hz diferença
                beta: { left: 200, right: 220 }   // 20 Hz diferença
            };
            
            const freq = frequencies[type] || frequencies.theta;
            
            // Criar osciladores
            const leftOsc = audioCtx.createOscillator();
            const rightOsc = audioCtx.createOscillator();
            
            // Criar ganho para controle de volume
            const leftGain = audioCtx.createGain();
            const rightGain = audioCtx.createGain();
            const merger = audioCtx.createChannelMerger(2);
            
            // Configurar frequências
            leftOsc.frequency.setValueAtTime(freq.left, audioCtx.currentTime);
            rightOsc.frequency.setValueAtTime(freq.right, audioCtx.currentTime);
            
            // Configurar volume baixo
            leftGain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            rightGain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            
            // Conectar nós
            leftOsc.connect(leftGain);
            rightOsc.connect(rightGain);
            leftGain.connect(merger, 0, 0);
            rightGain.connect(merger, 0, 1);
            merger.connect(audioCtx.destination);
            
            // Iniciar
            leftOsc.start();
            rightOsc.start();
            
            // Armazenar referências para controle
            this.audioElements.binaural = {
                context: audioCtx,
                oscillators: [leftOsc, rightOsc],
                gains: [leftGain, rightGain]
            };
            
            // Atualizar status
            const audioStatus = document.getElementById('audio-status');
            if (audioStatus) {
                audioStatus.textContent = `Binaural ${type} ativo`;
            }
            
        } catch (error) {
            console.error('Erro ao reproduzir batimentos binaurais:', error);
        }
    }

    /**
     * Tocar áudio subliminar
     */
    playSubliminal() {
        if (window.subliminalSystem && window.subliminalSystem.subliminalAudio) {
            window.subliminalSystem.playSubliminalAudio(300000); // 5 minutos
            console.log('🔄 Áudio subliminar reproduzindo');
        } else {
            this.showMessage('ℹ️ Carregue um arquivo de áudio subliminar primeiro', 'info');
        }
    }

    /**
     * Parar todos os áudios
     */
    stopAllAudio() {
        // Parar binaurais
        if (this.audioElements.binaural) {
            try {
                this.audioElements.binaural.oscillators.forEach(osc => osc.stop());
                this.audioElements.binaural.context.close();
            } catch (e) {
                console.warn('Erro ao parar áudio binaural:', e);
            }
            delete this.audioElements.binaural;
        }

        // Atualizar status
        const audioStatus = document.getElementById('audio-status');
        if (audioStatus) {
            audioStatus.textContent = 'Silencioso';
        }
    }

    /**
     * Tocar áudio de distração
     */
    playDistractingAudio() {
        // Implementar reprodução de sons relaxantes
        console.log('🎵 Iniciando áudio de distração');
    }

    /**
     * Selecionar frequência Solfeggio
     */
    selectFrequency(frequency) {
        console.log(`🔊 Frequência selecionada: ${frequency}Hz`);
        
        const display = document.getElementById('frequency-display');
        if (display) {
            display.textContent = `🔊 Frequência: ${frequency}Hz`;
        }

        // Remover seleção anterior
        const buttons = document.querySelectorAll('.frequency-btn');
        buttons.forEach(btn => btn.classList.remove('selected'));
        
        // Adicionar seleção atual
        const selectedBtn = Array.from(buttons).find(btn => btn.textContent === `${frequency}Hz`);
        if (selectedBtn) {
            selectedBtn.classList.add('selected');
        }
    }

    /**
     * Atualizar configurações do modo
     */
    updateModeSettings() {
        const mode = document.getElementById('manifestationMode').value;
        console.log('🔮 Modo de manifestação alterado:', mode);
        
        // Sugerir runa baseada no modo
        if (window.runeSystem) {
            window.runeSystem.suggestRune(mode, '');
        }
        
        // Configurar pantáculo padrão
        this.suggestPantacle(mode);
        
        // Configurar frequência Solfeggio sugerida
        this.suggestFrequency(mode);
    }

    /**
     * Sugerir pantáculo baseado no modo
     */
    suggestPantacle(mode) {
        const suggestions = {
            'abundancia': 'abundance',
            'amor': 'love',
            'protecao': 'protection',
            'cura': 'healing',
            'intuicao': 'wisdom',
            'tulpa': 'power',
            'egregora': 'power'
        };
        
        const pantacleSelect = document.getElementById('pantacleType');
        const suggested = suggestions[mode];
        
        if (pantacleSelect && suggested) {
            pantacleSelect.value = suggested;
        }
    }

    /**
     * Sugerir frequência baseada no modo
     */
    suggestFrequency(mode) {
        const suggestions = {
            'abundancia': 528,
            'amor': 639,
            'protecao': 396,
            'cura': 528,
            'intuicao': 852,
            'manifestacao': 528
        };
        
        const suggested = suggestions[mode] || 528;
        this.selectFrequency(suggested);
    }

    /**
     * Upload de foto testemunha
     */
    handleTestimonyPhoto(file) {
        if (!file) return;
        
        console.log('📸 Processando foto testemunha:', file.name);
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const witnessContainer = document.getElementById('witness-container');
            const witnessImage = document.getElementById('witness-image');
            
            if (witnessContainer && witnessImage) {
                witnessImage.src = e.target.result;
                witnessContainer.style.display = 'block';
                console.log('✅ Foto testemunha carregada');
            }
        };
        
        reader.readAsDataURL(file);
    }

    /**
     * Upload de gráfico radiônico
     */
    handleRadionicGraphic(file) {
        if (!file) return;
        
        console.log('🖼️ Processando gráfico radiônico:', file.name);
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const radioContainer = document.getElementById('radiographic-container');
            const radioImage = document.getElementById('radiographic-image');
            
            if (radioContainer && radioImage) {
                radioImage.src = e.target.result;
                radioContainer.style.display = 'block';
                console.log('✅ Gráfico radiônico carregado');
            }
        };
        
        reader.readAsDataURL(file);
    }

    /**
     * Monitoramento do sistema
     */
    startSystemMonitoring() {
        setInterval(() => {
            this.updateSystemStatus();
            this.updateEnergyLevel();
            this.calculateNextCycle();
        }, 5000); // A cada 5 segundos
    }

    /**
     * Atualizar status do sistema
     */
    updateSystemStatus() {
        const systemStatus = document.getElementById('system-status');
        if (!systemStatus) return;

        let status = 'Sistema operacional';
        
        if (this.ritualActive) {
            status = `Ritual ativo - Etapa ${this.workflow.currentIndex + 1}/5`;
        } else if (window.quantumEngine && window.quantumEngine.isActive) {
            status = 'Campo quântico estabilizado';
        }
        
        systemStatus.textContent = status;
    }

    /**
     * Atualizar nível energético
     */
    updateEnergyLevel() {
        const energyLevel = document.getElementById('energy-level');
        if (!energyLevel) return;

        let energy = 0;
        
        // Calcular energia baseada nos sistemas ativos
        if (window.subliminalSystem && window.subliminalSystem.isFlashActive) energy += 20;
        if (window.runeSystem && window.runeSystem.isActive) energy += 25;
        if (window.tulpaEgregoraSystem) {
            const stats = window.tulpaEgregoraSystem.getSystemStats();
            energy += stats.tulpas.active * 10;
            energy += Math.min(stats.egregora.strength, 30);
        }
        if (this.ritualActive) energy += 30;
        
        energy = Math.min(100, energy);
        
        energyLevel.textContent = `Nível energético: ${energy}%`;
        energyLevel.style.color = energy > 70 ? '#00ff00' : energy > 40 ? '#ffaa00' : '#ff4444';
    }

    /**
     * Calcular próximo ciclo
     */
    calculateNextCycle() {
        const nextCycle = document.getElementById('next-cycle');
        if (!nextCycle) return;

        // Calcular próximo horário favorável (simulação)
        const now = new Date();
        const nextHour = new Date(now);
        nextHour.setHours(now.getHours() + 1, 0, 0, 0);
        
        const timeUntil = nextHour - now;
        const minutes = Math.floor(timeUntil / 60000);
        
        nextCycle.textContent = `Próximo ciclo: ${minutes} minutos`;
    }

    /**
     * Carregar configuração armazenada
     */
    loadStoredConfig() {
        try {
            const stored = localStorage.getItem('quantum_config');
            if (stored) {
                this.config = JSON.parse(stored);
                this.applyStoredConfig();
            }
        } catch (error) {
            console.warn('⚠️ Erro ao carregar configuração:', error);
        }
    }

    /**
     * Aplicar configuração armazenada
     */
    applyStoredConfig() {
        const fields = ['github-token', 'repo-owner', 'repo-name', 'egregora-name'];
        
        fields.forEach(field => {
            const element = document.getElementById(field);
            const configKey = field.replace('-', '_');
            
            if (element && this.config[configKey]) {
                element.value = this.config[configKey];
            }
        });
    }

    /**
     * Obter configuração armazenada
     */
    getStoredConfig() {
        return this.config;
    }

    /**
     * Inicializar interface
     */
    initializeInterface() {
        // Configurar fases lunares
        this.updateLunarPhase();
        
        // Inicializar grid quântico
        this.initializeQuantumGrid();
        
        // Configurar visualizador de áudio
        this.initializeAudioVisualizer();
        
        console.log('🖥️ Interface inicializada');
    }

    /**
     * Atualizar fase lunar
     */
    updateLunarPhase() {
        const lunarDisplay = document.getElementById('lunar-phase-display');
        if (!lunarDisplay) return;

        // Simulação de fase lunar baseada na data
        const now = new Date();
        const lunarCycle = 29.5; // dias
        const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
        const lunarPhase = (dayOfYear % lunarCycle) / lunarCycle;

        let phase, emoji;
        if (lunarPhase < 0.125) {
            phase = 'Lua Nova';
            emoji = '🌑';
        } else if (lunarPhase < 0.375) {
            phase = 'Lua Crescente';
            emoji = '🌒';
        } else if (lunarPhase < 0.625) {
            phase = 'Lua Cheia';
            emoji = '🌕';
        } else if (lunarPhase < 0.875) {
            phase = 'Lua Minguante';
            emoji = '🌘';
        } else {
            phase = 'Lua Nova';
            emoji = '🌑';
        }

        lunarDisplay.textContent = `${emoji} ${phase}`;
    }

    /**
     * Inicializar grid quântico
     */
    initializeQuantumGrid() {
        const grid = document.getElementById('quantum-grid');
        if (!grid) return;

        // Criar células do grid
        for (let i = 0; i < 64; i++) {
            const cell = document.createElement('div');
            cell.className = 'quantum-cell';
            cell.style.animationDelay = `${Math.random() * 2}s`;
            grid.appendChild(cell);
        }
    }

    /**
     * Inicializar visualizador de áudio
     */
    initializeAudioVisualizer() {
        const visualizer = document.getElementById('audio-visualizer');
        if (!visualizer) return;

        // Criar barras do visualizador
        for (let i = 0; i < 32; i++) {
            const bar = document.createElement('div');
            bar.className = 'visualizer-bar';
            bar.style.animationDelay = `${i * 50}ms`;
            visualizer.appendChild(bar);
        }
    }

    /**
     * Mostrar mensagem
     */
    showMessage(message, type = 'info') {
        // Criar elemento de mensagem
        const messageEl = document.createElement('div');
        messageEl.className = `message message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'error' ? 'rgba(255,0,0,0.8)' : 
                          type === 'success' ? 'rgba(0,255,0,0.8)' : 
                          type === 'warning' ? 'rgba(255,255,0,0.8)' : 
                          'rgba(0,255,255,0.8)'};
            color: ${type === 'warning' ? '#000' : '#fff'};
            padding: 10px 20px;
            border-radius: 5px;
            z-index: 10000;
            border: 1px solid ${type === 'error' ? '#ff0000' : 
                                type === 'success' ? '#00ff00' : 
                                type === 'warning' ? '#ffff00' : '#00ffff'};
        `;

        document.body.appendChild(messageEl);

        // Remover após 4 segundos
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 4000);
    }

    /**
     * Mostrar mensagem final de sucesso
     */
    showFinalSuccessMessage() {
        const message = `
✨ MANIFESTAÇÃO CONCLUÍDA ✨

Seu sigilo foi carregado com energia gnóstica e liberado no campo quântico.
Agora é hora de confiar no processo e permitir que o universo trabalhe.

Mantenha-se atento às sincronicidades nos próximos dias.
Sua manifestação está em andamento.

Lembre-se: "O desejo é morto no momento de sua satisfação." - Austin Osman Spare
        `;

        this.showMessage(message, 'success');
        
        // Log de conclusão
        console.log('🎉 Processo de manifestação concluído com sucesso');
        
        // Reset do workflow
        this.ritualActive = false;
        this.workflow.currentIndex = -1;
    }
}

// Funções globais para configuração (versão corrigida)
function toggleConfig() {
    const panel = document.querySelector('.config-panel');
    if (panel) {
        panel.classList.toggle('active');
        console.log('Painel de configurações:', panel.classList.contains('active') ? 'aberto' : 'fechado');
    } else {
        console.error('Painel de configurações não encontrado');
    }
}

function saveConfig() {
    const config = {
        github_token: document.getElementById('github-token')?.value || '',
        repo_owner: document.getElementById('repo-owner')?.value || '',
        repo_name: document.getElementById('repo-name')?.value || '',
        egregora_name: document.getElementById('egregora-name')?.value || ''
    };

    try {
        localStorage.setItem('quantum_config', JSON.stringify(config));
        if (window.mainController) {
            window.mainController.config = config;
        }
        
        // Feedback visual
        const message = document.createElement('div');
        message.textContent = '✅ Configurações salvas';
        message.style.cssText = `
            position: fixed;
            top: 50px;
            right: 20px;
            background: rgba(0,255,0,0.8);
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            z-index: 10000;
            border: 1px solid #0f0;
        `;
        document.body.appendChild(message);
        
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 2000);
        
    } catch (error) {
        console.error('Erro ao salvar configuração:', error);
    }
}

// Inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.mainController = new MainController();
});

// Garantir instância global do controlador
window.mainController = new MainController();

// Função para abrir/fechar painel de config
window.toggleConfig = function () {
  const form = document.getElementById('config-form');
  if (form) {
    form.style.display = form.style.display === 'block' ? 'none' : 'block';
  }
};

// Função para salvar configurações do GitHub
window.saveConfig = function () {
  const token = document.getElementById('github-token').value;
  const owner = document.getElementById('repo-owner').value;
  const repo = document.getElementById('repo-name').value;

  const config = {
    github_token: token,
    repo_owner: owner,
    repo_name: repo
  };

  // Armazena no localStorage
  localStorage.setItem('manifestConfig', JSON.stringify(config));

  // Atualiza no MainController também
  if (window.mainController) {
    window.mainController.config = config;
  }

  alert('✅ Configurações salvas com sucesso!');
};

async function triggerWorkflow() {
  const config = window.mainController?.config || JSON.parse(localStorage.getItem("manifestConfig")) || {};

  if (!config.github_token || !config.repo_owner || !config.repo_name) {
    alert("⚠️ Configure Token, Owner e Repo antes de ativar.");
    return;
  }

  const url = `https://api.github.com/repos/${config.repo_owner}/${config.repo_name}/actions/workflows/quantum-energization.yml/dispatches`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Accept": "application/vnd.github.v3+json",
      "Authorization": `token ${config.github_token}`
    },
    body: JSON.stringify({
      ref: "main", // branch
      inputs: {
        quantum_code: document.getElementById("intent")?.value || "DEFAULT-CODE",
        intensity: "7" // pode ligar a outro input se quiser
      }
    })
  });

  if (res.ok) {
    alert("✅ Workflow disparado com sucesso!");
  } else {
    const err = await res.text();
    console.error(err);
    alert("❌ Erro ao disparar workflow: " + err);
  }
}

function updateQuantumCode(code) {
  const display = document.getElementById("quantum-code-display");
  if (display) {
    display.textContent = code;
  }
}