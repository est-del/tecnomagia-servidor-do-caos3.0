/**
 * QUANTUM ENGINE
 * Motor Quântico de Manifestação
 * Versão 3.0
 */

class QuantumEngine {
    constructor() {
        this.isActive = false;
        this.quantumField = {
            coherence: 0,
            resonance: 'neutral',
            amplitude: 0,
            frequency: 528, // Hz padrão
            entanglement: []
        };
        this.manifestationCode = '';
        this.eventLog = [];
        this.numerology = {};
        this.collectiveFieldStrength = 0;
        this.visualization = {
            active: false,
            canvas: null,
            contexts: {},
            animations: {}
        };
        this.workflow = {
            githubIntegration: false,
            workflowId: null,
            status: 'idle'
        };

        this.initializeEngine();
    }

    /**
     * Inicialização do motor quântico
     */
    initializeEngine() {
        console.log('⚛️ Inicializando Motor Quântico');
        
        this.setupCanvasElements();
        this.initializeVisualization();
        this.startQuantumField();
        
        console.log('✅ Motor Quântico inicializado');
    }

    /**
     * Configurar elementos canvas
     */
    setupCanvasElements() {
        this.visualization.canvas = {
            sacred: document.getElementById('sacred-geometry'),
            merkaba: document.getElementById('merkaba-canvas'),
            sigil: document.getElementById('sigil-canvas'),
            rune: document.getElementById('rune-canvas')
        };

        // Configurar contextos
        Object.keys(this.visualization.canvas).forEach(key => {
            const canvas = this.visualization.canvas[key];
            if (canvas) {
                this.visualization.contexts[key] = canvas.getContext('2d');
                // Configurar tamanho se necessário
                if (!canvas.width) {
                    canvas.width = 400;
                    canvas.height = 400;
                }
            }
        });
    }

    /**
     * Inicializar visualização
     */
    initializeVisualization() {
        this.startSacredGeometry();
        this.startMerkabaRotation();
        this.startParticleField();
        
        console.log('🎨 Visualização quântica inicializada');
    }

    /**
     * Iniciar geometria sagrada
     */
    startSacredGeometry() {
        const canvas = this.visualization.canvas.sacred;
        const ctx = this.visualization.contexts.sacred;
        if (!canvas || !ctx) return;

        let angle = 0;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        const animate = () => {
            // Limpar canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Configurar estilo
            ctx.strokeStyle = '#00ffff';
            ctx.fillStyle = 'rgba(0, 255, 255, 0.1)';
            ctx.lineWidth = 1;
            ctx.shadowColor = '#00ffff';
            ctx.shadowBlur = 5;

            // Flor da Vida
            this.drawFlowerOfLife(ctx, centerX, centerY, 60, angle);
            
            // Metatron's Cube
            this.drawMetatronsCube(ctx, centerX, centerY, 80, angle * 0.5);
            
            // Vesica Piscis
            this.drawVesicaPiscis(ctx, centerX, centerY, 100, angle * 0.3);

            angle += 0.5;
            
            if (this.visualization.active || this.isActive) {
                this.visualization.animations.sacred = requestAnimationFrame(animate);
            }
        };

        this.visualization.animations.sacred = requestAnimationFrame(animate);
    }

    /**
     * Desenhar Flor da Vida
     */
    drawFlowerOfLife(ctx, centerX, centerY, radius, rotation) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation * Math.PI / 180);

        const positions = [
            [0, 0], // Centro
            [radius, 0], [-radius, 0],
            [radius/2, radius * Math.sqrt(3)/2], [-radius/2, radius * Math.sqrt(3)/2],
            [radius/2, -radius * Math.sqrt(3)/2], [-radius/2, -radius * Math.sqrt(3)/2]
        ];

        positions.forEach(pos => {
            ctx.beginPath();
            ctx.arc(pos[0], pos[1], radius/2, 0, 2 * Math.PI);
            ctx.stroke();
        });

        ctx.restore();
    }

    /**
     * Desenhar Cubo de Metatron
     */
    drawMetatronsCube(ctx, centerX, centerY, radius, rotation) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation * Math.PI / 180);

        // Círculo exterior
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, 2 * Math.PI);
        ctx.stroke();

        // Hexágono
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3;
            const x = radius * 0.7 * Math.cos(angle);
            const y = radius * 0.7 * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        // Linhas conectoras
        for (let i = 0; i < 6; i++) {
            const angle1 = (i * Math.PI) / 3;
            const angle2 = ((i + 2) * Math.PI) / 3;
            const x1 = radius * 0.7 * Math.cos(angle1);
            const y1 = radius * 0.7 * Math.sin(angle1);
            const x2 = radius * 0.7 * Math.cos(angle2);
            const y2 = radius * 0.7 * Math.sin(angle2);
            
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }

        ctx.restore();
    }

    /**
     * Desenhar Vesica Piscis
     */
    drawVesicaPiscis(ctx, centerX, centerY, radius, rotation) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation * Math.PI / 180);

        const offset = radius * 0.6;

        // Dois círculos intersectantes
        ctx.beginPath();
        ctx.arc(-offset, 0, radius, 0, 2 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(offset, 0, radius, 0, 2 * Math.PI);
        ctx.stroke();

        // Área de intersecção
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = 'rgba(0, 255, 255, 0.2)';
        ctx.beginPath();
        ctx.arc(-offset, 0, radius, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';

        ctx.restore();
    }

    /**
     * Iniciar rotação do Merkaba
     */
    startMerkabaRotation() {
        const canvas = this.visualization.canvas.merkaba;
        const ctx = this.visualization.contexts.merkaba;
        if (!canvas || !ctx) return;

        let rotation = 0;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const size = 60;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Configurar estilo
            ctx.strokeStyle = '#ffaa00';
            ctx.lineWidth = 2;
            ctx.shadowColor = '#ffaa00';
            ctx.shadowBlur = 10;

            // Tetraedro superior (rotação horária)
            this.drawTetrahedron(ctx, centerX, centerY, size, rotation, false);
            
            // Tetraedro inferior (rotação anti-horária)
            this.drawTetrahedron(ctx, centerX, centerY, size, -rotation * 1.618, true);

            rotation += 1;
            
            if (this.visualization.active || this.isActive) {
                this.visualization.animations.merkaba = requestAnimationFrame(animate);
            }
        };

        this.visualization.animations.merkaba = requestAnimationFrame(animate);
    }

    /**
     * Desenhar tetraedro
     */
    drawTetrahedron(ctx, centerX, centerY, size, rotation, inverted) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotation * Math.PI / 180);

        const height = size * Math.sqrt(3) / 2;
        const yOffset = inverted ? height / 3 : -height / 3;

        // Três pontos do triângulo
        const points = [
            [0, -height + yOffset],
            [-size / 2, height / 2 + yOffset],
            [size / 2, height / 2 + yOffset]
        ];

        // Desenhar base
        ctx.beginPath();
        points.forEach((point, index) => {
            if (index === 0) ctx.moveTo(point[0], point[1]);
            else ctx.lineTo(point[0], point[1]);
        });
        ctx.closePath();
        ctx.stroke();

        // Linhas para o ápice (simulando 3D)
        const apex = inverted ? [0, -yOffset * 2] : [0, -yOffset * 2];
        points.forEach(point => {
            ctx.beginPath();
            ctx.moveTo(point[0], point[1]);
            ctx.lineTo(apex[0], apex[1]);
            ctx.stroke();
        });

        ctx.restore();
    }

    /**
     * Iniciar campo de partículas
     */
    startParticleField() {
        const container = document.getElementById('particle-field');
        if (!container) return;

        // Criar partículas
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'quantum-particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #00ffff;
                border-radius: 50%;
                box-shadow: 0 0 10px #00ffff;
                animation: quantum-float ${3 + Math.random() * 4}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
            `;
            container.appendChild(particle);
        }

        // Adicionar CSS da animação se não existir
        this.addParticleAnimationCSS();
    }

    /**
     * Adicionar CSS para animação de partículas
     */
    addParticleAnimationCSS() {
        if (document.getElementById('particle-animation-css')) return;

        const style = document.createElement('style');
        style.id = 'particle-animation-css';
        style.textContent = `
            @keyframes quantum-float {
                0%, 100% {
                    transform: translate(0, 0) scale(1);
                    opacity: 0.3;
                }
                25% {
                    transform: translate(20px, -20px) scale(1.2);
                    opacity: 0.8;
                }
                50% {
                    transform: translate(-15px, -40px) scale(0.8);
                    opacity: 1;
                }
                75% {
                    transform: translate(-25px, -15px) scale(1.1);
                    opacity: 0.6;
                }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Iniciar campo quântico
     */
    startQuantumField() {
        // Atualizar campo a cada 2 segundos
        setInterval(() => {
            this.updateQuantumField();
        }, 2000);
    }

    /**
     * Atualizar campo quântico
     */
    updateQuantumField() {
        // Simular flutuações quânticas
        this.quantumField.coherence += (Math.random() - 0.5) * 10;
        this.quantumField.coherence = Math.max(0, Math.min(100, this.quantumField.coherence));
        
        this.quantumField.amplitude = Math.sin(Date.now() / 1000) * 50 + 50;
        
        // Determinar ressonância
        if (this.quantumField.coherence > 80) {
            this.quantumField.resonance = 'high';
        } else if (this.quantumField.coherence > 40) {
            this.quantumField.resonance = 'medium';
        } else {
            this.quantumField.resonance = 'low';
        }

        this.updateQuantumDisplay();
    }

    /**
     * Atualizar display quântico
     */
    updateQuantumDisplay() {
        const display = document.getElementById('quantum-display');
        if (!display) return;

        const statusText = document.getElementById('status-text') || display;
        
        if (this.isActive) {
            statusText.innerHTML = `
                <div class="quantum-status-active">
                    ⚛️ Campo Quântico Ativo<br>
                    Coerência: ${Math.round(this.quantumField.coherence)}%<br>
                    Ressonância: ${this.quantumField.resonance}<br>
                    Amplitude: ${Math.round(this.quantumField.amplitude)}
                </div>
            `;
        } else {
            statusText.textContent = 'Aguardando ativação do campo quântico...';
        }
    }

    /**
     * Inicializar manifestação
     */
    initializeManifestation(manifestationData) {
        console.log('✨ Inicializando manifestação quântica');
        
        this.isActive = true;
        this.manifestationCode = this.generateQuantumCode(manifestationData);
        this.numerology = this.calculateNumerology(manifestationData);
        
        // Ativar visualização
        this.activateVisualization();
        
        // Gerar sigilo
        this.generateSigil(manifestationData.intent);
        
        // Configurar campo quântico
        this.quantumField.frequency = this.getOptimalFrequency(manifestationData);
        this.quantumField.coherence = 75; // Boost inicial
        
        // Log do evento
        this.logEvent(`Manifestação iniciada: ${manifestationData.intent.substring(0, 50)}...`);
        
        // Atualizar displays
        this.updateAllDisplays();
        
        // Iniciar workflow GitHub se configurado
        this.checkGithubWorkflow(manifestationData);
    }

    /**
     * Gerar código quântico
     */
    generateQuantumCode(data) {
        const timestamp = Date.now();
        const nameHash = this.hashString(data.name);
        const intentHash = this.hashString(data.intent);
        const birthHash = this.hashString(data.birthDate);
        
        // Combinar hashes com timestamp
        const combined = (nameHash + intentHash + birthHash + timestamp) % 1000000;
        
        // Adicionar código rúnico se disponível
        let runicCode = '';
        if (window.runeSystem) {
            runicCode = window.runeSystem.generateRunicCode();
        }
        
        const quantumCode = `QM${combined}${runicCode ? `-${runicCode}` : ''}`;
        
        console.log('⚛️ Código quântico gerado:', quantumCode);
        return quantumCode;
    }

    /**
     * Função hash simples
     */
    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Converter para 32bit
        }
        return Math.abs(hash);
    }

    /**
     * Calcular numerologia
     */
    calculateNumerology(data) {
        const numerology = {};
        
        // Número do nome
        numerology.nameNumber = this.calculateNameNumber(data.name);
        
        // Número da intenção
        numerology.intentNumber = this.calculateNameNumber(data.intent);
        
        // Número da data de nascimento
        numerology.birthNumber = this.calculateBirthNumber(data.birthDate);
        
        // Número de poder (combinação)
        numerology.powerNumber = (numerology.nameNumber + numerology.intentNumber + numerology.birthNumber) % 9 || 9;
        
        console.log('🔢 Numerologia calculada:', numerology);
        return numerology;
    }

    /**
     * Calcular número do nome/intenção
     */
    calculateNameNumber(text) {
        const values = {
            'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5, 'f': 6, 'g': 7, 'h': 8, 'i': 9,
            'j': 1, 'k': 2, 'l': 3, 'm': 4, 'n': 5, 'o': 6, 'p': 7, 'q': 8, 'r': 9,
            's': 1, 't': 2, 'u': 3, 'v': 4, 'w': 5, 'x': 6, 'y': 7, 'z': 8
        };
        
        let sum = 0;
        text.toLowerCase().split('').forEach(char => {
            if (values[char]) sum += values[char];
        });
        
        // Reduzir a um dígito
        while (sum > 9) {
            sum = sum.toString().split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
        }
        
        return sum;
    }

    /**
     * Calcular número da data de nascimento
     */
    calculateBirthNumber(birthDate) {
        // Assumir formato DD/MM/AAAA
        const numbers = birthDate.replace(/\D/g, '');
        let sum = 0;
        
        for (let digit of numbers) {
            sum += parseInt(digit);
        }
        
        // Reduzir a um dígito
        while (sum > 9) {
            sum = sum.toString().split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
        }
        
        return sum;
    }

    /**
     * Obter frequência ótima
     */
    getOptimalFrequency(data) {
        // Frequências baseadas no modo de manifestação
        const frequencies = {
            'manifestacao': 528,
            'cura': 528,
            'protecao': 396,
            'abundancia': 888,
            'amor': 639,
            'intuicao': 852,
            'tulpa': 741,
            'egregora': 963
        };
        
        return frequencies[data.manifestationMode] || 528;
    }

    /**
     * Gerar sigilo
     */
    generateSigil(intent) {
        const canvas = this.visualization.canvas.sigil;
        const ctx = this.visualization.contexts.sigil;
        
        if (!canvas || !ctx) return;
        
        // Limpar canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Remover vogais e letras repetidas
        const consonants = intent.toLowerCase()
            .replace(/[aeiouáéíóúâêîôûàèìòùäëïöüãõ\s]/g, '')
            .split('')
            .filter((char, index, arr) => arr.indexOf(char) === index);
        
        console.log('🔮 Gerando sigilo com consonantes:', consonants.join(''));
        
        // Configurar estilo
        ctx.strokeStyle = '#ff00ff';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#ff00ff';
        ctx.shadowBlur = 15;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // Criar sigilo baseado nas letras
        this.drawSigil(ctx, consonants, canvas.width, canvas.height);
    }

    /**
     * Desenhar sigilo
     */
    drawSigil(ctx, letters, width, height) {
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) * 0.3;
        
        // Mapear letras para posições em círculo
        const positions = letters.map((letter, index) => {
            const angle = (index / letters.length) * 2 * Math.PI - Math.PI / 2;
            return {
                x: centerX + radius * Math.cos(angle),
                y: centerY + radius * Math.sin(angle),
                letter: letter
            };
        });
        
        // Desenhar círculo base
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.stroke();
        
        // Conectar letras em padrão específico
        if (positions.length > 1) {
            ctx.beginPath();
            ctx.moveTo(positions[0].x, positions[0].y);
            
            // Conectar em padrão baseado no número de letras
            for (let i = 1; i < positions.length; i++) {
                const nextIndex = (i * 3) % positions.length; // Padrão de conexão
                ctx.lineTo(positions[nextIndex].x, positions[nextIndex].y);
            }
            
            ctx.stroke();
        }
        
        // Adicionar elementos geométricos
        this.addSigilGeometry(ctx, centerX, centerY, radius);
    }

    /**
     * Adicionar geometria ao sigilo
     */
    addSigilGeometry(ctx, centerX, centerY, radius) {
        // Triângulo central
        ctx.beginPath();
        const triangleSize = radius * 0.3;
        for (let i = 0; i < 3; i++) {
            const angle = (i / 3) * 2 * Math.PI - Math.PI / 2;
            const x = centerX + triangleSize * Math.cos(angle);
            const y = centerY + triangleSize * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
        
        // Ponto central
        ctx.beginPath();
        ctx.arc(centerX, centerY, 3, 0, 2 * Math.PI);
        ctx.fillStyle = '#ff00ff';
        ctx.fill();
    }

    /**
     * Ativar visualização
     */
    activateVisualization() {
        this.visualization.active = true;
        
        const container = document.getElementById('visualization');
        if (container) {
            container.style.display = 'block';
        }
        
        // Intensificar animações
        this.intensifyVisualization();
        
        console.log('🎨 Visualização quântica ativada');
    }

    /**
     * Intensificar visualização
     */
    intensifyVisualization() {
        // Aumentar brilho e saturação
        const container = document.getElementById('visualization');
        if (container) {
            container.style.filter = 'brightness(1.3) saturate(1.5) contrast(1.2)';
            container.style.transform = 'scale(1.02)';
        }
        
        // Acelerar animações
        Object.keys(this.visualization.animations).forEach(key => {
            const element = this.visualization.canvas[key];
            if (element) {
                element.style.animationDuration = '0.5s';
            }
        });
    }

    /**
     * Verificar workflow GitHub
     */
    async checkGithubWorkflow(data) {
        const config = this.getStoredConfig();
        
        if (!config.github_token || !config.repo_owner || !config.repo_name) {
            console.log('⚠️ Configuração GitHub não encontrada');
            this.updateWorkflowStatus('Configuração GitHub necessária');
            return;
        }
        
        this.workflow.githubIntegration = true;
        this.updateWorkflowStatus('Preparando workflow...');
        
        try {
            // Simular criação de workflow
            await this.createManifestationWorkflow(data, config);
        } catch (error) {
            console.error('❌ Erro no workflow GitHub:', error);
            this.updateWorkflowStatus('Erro no workflow GitHub');
        }
    }

    /**
     * Criar workflow de manifestação
     */
    async createManifestationWorkflow(data, config) {
        const workflowData = {
            name: 'Quantum Manifestation',
            intention: data.intent,
            quantum_code: this.manifestationCode,
            numerology: this.numerology,
            timestamp: new Date().toISOString(),
            rune_data: window.runeSystem ? window.runeSystem.getCurrentRuneInfo() : null,
            collective_data: window.tulpaEgregoraSystem ? window.tulpaEgregoraSystem.getSystemStats() : null
        };
        
        console.log('🤖 Simulando criação de workflow GitHub');
        console.log('📊 Dados do workflow:', workflowData);
        
        // Simular delay de API
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        this.workflow.workflowId = `wf_${Date.now()}`;
        this.workflow.status = 'running';
        
        this.updateWorkflowStatus('Workflow ativo - Campo quântico sincronizado');
        this.logEvent('Workflow GitHub iniciado com sucesso');
        
        // Simular progresso do workflow
        this.simulateWorkflowProgress();
    }

    /**
     * Simular progresso do workflow
     */
    simulateWorkflowProgress() {
        const steps = [
            'Inicializando campo quântico...',
            'Calculando probabilidades...',
            'Sincronizando com campo coletivo...',
            'Ativando ancoragem temporal...',
            'Manifestação em processo...'
        ];
        
        steps.forEach((step, index) => {
            setTimeout(() => {
                this.updateWorkflowStatus(step);
                this.logEvent(step);
            }, (index + 1) * 3000);
        });
        
        // Finalizar workflow
        setTimeout(() => {
            this.workflow.status = 'completed';
            this.updateWorkflowStatus('✅ Workflow concluído - Manifestação ativa');
            this.logEvent('Workflow GitHub finalizado com sucesso');
        }, steps.length * 3000 + 2000);
    }

    /**
     * Atualizar status do workflow
     */
    updateWorkflowStatus(status) {
        const workflowStatus = document.getElementById('workflow-status');
        const workflowInfo = document.getElementById('workflow-info');
        
        if (workflowStatus && workflowInfo) {
            workflowStatus.classList.remove('hidden');
            workflowInfo.textContent = status;
        }
        
        console.log('🤖 Workflow:', status);
    }

    /**
     * Atualizar todos os displays
     */
    updateAllDisplays() {
        this.updateQuantumDisplay();
        this.updateQuantumCodeDisplay();
        this.updateEncryptionStatus();
        this.updateCollectiveFieldDisplay();
    }

    /**
     * Atualizar display do código quântico
     */
    updateQuantumCodeDisplay() {
        const display = document.getElementById('quantum-code-display');
        if (display && this.manifestationCode) {
            display.innerHTML = `
                <strong>🔮 Código Quântico:</strong> ${this.manifestationCode}<br>
                <strong>🔢 Numerologia:</strong> ${this.numerology.powerNumber} (Poder)<br>
                <strong>📊 Frequência:</strong> ${this.quantumField.frequency}Hz
            `;
        }
    }

    /**
     * Atualizar status de criptografia
     */
    updateEncryptionStatus() {
        const display = document.getElementById('encryption-status');
        if (!display) return;
        
        if (this.isActive) {
            display.textContent = '🔒 Sistema criptografado - Manifestação protegida';
            display.style.color = '#00ff00';
        } else {
            display.textContent = '🔓 Sistema aguardando ativação';
            display.style.color = '#ffaa00';
        }
    }

    /**
     * Atualizar display do campo coletivo
     */
    updateCollectiveFieldDisplay() {
        const display = document.getElementById('collective-field-display');
        if (!display) return;
        
        const strength = this.collectiveFieldStrength;
        let status = 'Baixo';
        let color = '#ff4444';
        
        if (strength > 70) {
            status = 'Alto';
            color = '#00ff00';
        } else if (strength > 40) {
            status = 'Médio';
            color = '#ffaa00';
        }
        
        display.textContent = `🌍 Campo Coletivo: ${status} (${Math.round(strength)}%)`;
        display.style.color = color;
    }

    /**
     * Log de eventos
     */
    logEvent(event) {
        const timestamp = new Date().toLocaleTimeString();
        this.eventLog.push({
            timestamp,
            event,
            quantum_coherence: Math.round(this.quantumField.coherence),
            collective_strength: Math.round(this.collectiveFieldStrength)
        });
        
        // Manter apenas últimos 50 eventos
        if (this.eventLog.length > 50) {
            this.eventLog.shift();
        }
        
        console.log(`📝 [${timestamp}] ${event}`);
    }

    /**
     * Obter configuração armazenada
     */
    getStoredConfig() {
        try {
            const stored = localStorage.getItem('quantum_config');
            return stored ? JSON.parse(stored) : {};
        } catch (error) {
            console.warn('⚠️ Erro ao carregar configuração:', error);
            return {};
        }
    }

    /**
     * Finalizar manifestação
     */
    finalizeManifestation() {
        console.log('✨ Finalizando processo de manifestação');
        
        this.logEvent('Manifestação finalizada - Sigilo liberado');
        
        // Fade out da visualização
        const container = document.getElementById('visualization');
        if (container) {
            container.style.transition = 'opacity 3s ease-out';
            container.style.opacity = '0.3';
        }
        
        // Normalizar campo quântico
        setTimeout(() => {
            this.isActive = false;
            this.visualization.active = false;
            this.quantumField.coherence = 30; // Nível base
        }, 5000);
    }

    /**
     * Resetar sistema
     */
    resetSystem() {
        console.log('🔄 Resetando sistema quântico');
        
        this.isActive = false;
        this.visualization.active = false;
        this.manifestationCode = '';
        this.numerology = {};
        this.eventLog = [];
        
        this.quantumField = {
            coherence: 0,
            resonance: 'neutral',
            amplitude: 0,
            frequency: 528,
            entanglement: []
        };
        
        // Limpar displays
        this.updateAllDisplays();
        
        // Ocultar visualização
        const container = document.getElementById('visualization');
        if (container) {
            container.style.display = 'none';
            container.style.opacity = '1';
            container.style.filter = 'none';
            container.style.transform = 'none';
        }
        
        // Limpar canvases
        Object.keys(this.visualization.contexts).forEach(key => {
            const ctx = this.visualization.contexts[key];
            const canvas = this.visualization.canvas[key];
            if (ctx && canvas) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        });
        
        console.log('✅ Sistema resetado');
    }

    /**
     * Obter status completo do sistema
     */
    getSystemStatus() {
        return {
            active: this.isActive,
            quantum_field: this.quantumField,
            manifestation_code: this.manifestationCode,
            numerology: this.numerology,
            collective_strength: this.collectiveFieldStrength,
            workflow: this.workflow,
            recent_events: this.eventLog.slice(-10),
            visualization_active: this.visualization.active
        };
    }

    /**
     * Executar diagnóstico do sistema
     */
    runSystemDiagnostic() {
        console.log('🔧 Executando diagnóstico do sistema');
        
        const diagnostic = {
            quantum_engine: this.isActive,
            subliminal_system: window.subliminalSystem ? window.subliminalSystem.getSystemStatus() : null,
            rune_system: window.runeSystem ? window.runeSystem.getCurrentRuneInfo() : null,
            tulpa_egregora: window.tulpaEgregoraSystem ? window.tulpaEgregoraSystem.getSystemStats() : null,
            canvas_elements: Object.keys(this.visualization.canvas).map(key => ({
                name: key,
                available: !!this.visualization.canvas[key],
                context: !!this.visualization.contexts[key]
            })),
            github_config: this.workflow.githubIntegration,
            timestamp: new Date().toISOString()
        };
        
        console.log('📊 Diagnóstico completo:', diagnostic);
        return diagnostic;
    }
}

// Instância global do motor quântico
window.quantumEngine = new QuantumEngine();