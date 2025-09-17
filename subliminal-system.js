/**
 * SUBLIMINAL SYSTEM
 * Sistema de Programação Inconsciente e Flash Subliminar
 * Versão 3.0
 */

class SubliminalSystem {
    constructor() {
        this.flashElement = null;
        this.isFlashActive = false;
        this.flashInterval = null;
        this.subliminalAudio = null;
        this.audioContext = null;
        this.intensity = 5;
        this.flashMessages = [];
        this.affirmationBank = [];
        this.isInitialized = false;
        
        this.initializeSystem();
    }

    /**
     * Inicialização do Sistema Subliminar
     */
    initializeSystem() {
        console.log('🧠 Inicializando Sistema Subliminar');
        
        this.flashElement = document.getElementById('subliminal-flash');
        this.setupEventListeners();
        this.loadAffirmationBank();
        this.isInitialized = true;
        
        console.log('✅ Sistema Subliminar inicializado');
    }

    /**
     * Configuração dos event listeners
     */
    setupEventListeners() {
        const enableSubliminal = document.getElementById('enableSubliminal');
        const flashIntensity = document.getElementById('flashIntensity');
        const intensityValue = document.getElementById('intensityValue');

        if (enableSubliminal) {
            enableSubliminal.addEventListener('change', (e) => {
                if (e.target.checked) {
                    this.enableFlashSystem();
                } else {
                    this.disableFlashSystem();
                }
                
                flashIntensity.disabled = !e.target.checked;
            });
        }

        if (flashIntensity) {
            flashIntensity.addEventListener('input', (e) => {
                this.intensity = parseInt(e.target.value);
                if (intensityValue) {
                    intensityValue.textContent = this.intensity;
                }
                
                if (this.isFlashActive) {
                    this.updateFlashFrequency();
                }
            });
        }

        // Listener para upload de áudio subliminar
        const subliminalAudio = document.getElementById('subliminalAudio');
        if (subliminalAudio) {
            subliminalAudio.addEventListener('change', (e) => {
                this.handleSubliminalAudioUpload(e.target.files[0]);
            });
        }
    }

    /**
     * Banco de afirmações por categoria
     */
    loadAffirmationBank() {
        this.affirmationBank = {
            abundancia: [
                'Eu sou próspero e abundante',
                'O dinheiro flui para mim facilmente',
                'Eu mereço abundância',
                'Oportunidades de riqueza surgem constantemente',
                'Minha riqueza cresce exponencialmente'
            ],
            amor: [
                'Eu sou amado e amável',
                'O amor flui em minha vida',
                'Relacionamentos saudáveis me cercam',
                'Eu irradio amor incondicional',
                'Meu coração está aberto ao amor'
            ],
            cura: [
                'Meu corpo se cura naturalmente',
                'Eu irradio saúde e vitalidade',
                'Cada célula do meu corpo vibra em perfeita saúde',
                'Eu me recupero completamente',
                'Energia curativa flui através de mim'
            ],
            protecao: [
                'Eu estou protegido e seguro',
                'Apenas energias positivas me afetam',
                'Minha aura é impenetrável a negatividade',
                'Luz divina me protege constantemente',
                'Estou blindado contra todo mal'
            ],
            intuicao: [
                'Minha intuição é clara e confiável',
                'Eu confio na minha sabedoria interior',
                'Respostas chegam a mim facilmente',
                'Meu terceiro olho está desperto',
                'Eu recebo orientação divina constantemente'
            ]
        };
        
        console.log('📚 Banco de afirmações carregado');
    }

    /**
     * Ativação do sistema de flash
     */
    enableFlashSystem() {
        if (!this.flashElement) return;
        
        this.isFlashActive = true;
        this.startFlashSequence();
        
        console.log('⚡ Flash subliminar ativado');
    }

    /**
     * Desativação do sistema de flash
     */
    disableFlashSystem() {
        this.isFlashActive = false;
        
        if (this.flashInterval) {
            clearInterval(this.flashInterval);
            this.flashInterval = null;
        }
        
        if (this.flashElement) {
            this.flashElement.classList.remove('active');
        }
        
        console.log('⚡ Flash subliminar desativado');
    }

    /**
     * Sequência de flash subliminar
     */
    startFlashSequence() {
        if (!this.isFlashActive || !this.flashElement) return;
        
        // Calcular frequência baseada na intensidade (1-10)
        const baseFrequency = 30000; // 30 segundos base
        const frequency = baseFrequency - (this.intensity * 2000); // Mais intenso = mais frequente
        
        this.flashInterval = setInterval(() => {
            if (this.isFlashActive) {
                this.executeFlash();
            }
        }, frequency);
        
        console.log(`⚡ Flash configurado para ${frequency/1000}s de intervalo`);
    }

    /**
     * Executar flash subliminar
     */
    executeFlash() {
        if (!this.flashElement) return;
        
        // Selecionar mensagem aleatória se houver
        const message = this.getRandomFlashMessage();
        
        // Aplicar flash visual
        this.flashElement.style.opacity = 0.02 + (this.intensity * 0.001); // Muito sutil
        this.flashElement.classList.add('active');
        
        // Flash muito rápido (subliminar)
        setTimeout(() => {
            this.flashElement.classList.remove('active');
            this.flashElement.style.opacity = 0;
        }, 16); // ~1 frame em 60fps
        
        // Log para debug (não visível ao usuário)
        console.log('⚡ Flash executado:', message || 'visual apenas');
    }

    /**
     * Atualizar frequência do flash
     */
    updateFlashFrequency() {
        if (this.flashInterval) {
            clearInterval(this.flashInterval);
        }
        
        if (this.isFlashActive) {
            this.startFlashSequence();
        }
    }

    /**
     * Configurar mensagens de flash baseadas na intenção
     */
    configureSubliminalMessages(intention, manifestationMode) {
        this.flashMessages = [];
        
        // Adicionar intenção principal
        this.flashMessages.push(intention);
        
        // Adicionar afirmações da categoria
        if (this.affirmationBank[manifestationMode]) {
            this.flashMessages = this.flashMessages.concat(
                this.affirmationBank[manifestationMode]
            );
        }
        
        // Adicionar variações da intenção
        const variations = this.generateIntentionVariations(intention);
        this.flashMessages = this.flashMessages.concat(variations);
        
        console.log(`📝 ${this.flashMessages.length} mensagens subliminares configuradas`);
    }

    /**
     * Gerar variações da intenção
     */
    generateIntentionVariations(intention) {
        const variations = [];
        const baseIntention = intention.toLowerCase();
        
        // Variações com diferentes tempos verbais
        if (baseIntention.includes('eu sou')) {
            variations.push(baseIntention.replace('eu sou', 'eu estou sendo'));
            variations.push(baseIntention.replace('eu sou', 'eu me torno'));
        }
        
        if (baseIntention.includes('eu tenho')) {
            variations.push(baseIntention.replace('eu tenho', 'eu possuo'));
            variations.push(baseIntention.replace('eu tenho', 'eu recebo'));
        }
        
        // Adicionar intensificadores
        variations.push(baseIntention + ' agora');
        variations.push(baseIntention + ' completamente');
        variations.push('Definitivamente ' + baseIntention);
        
        return variations;
    }

    /**
     * Obter mensagem aleatória para flash
     */
    getRandomFlashMessage() {
        if (this.flashMessages.length === 0) return null;
        
        const randomIndex = Math.floor(Math.random() * this.flashMessages.length);
        return this.flashMessages[randomIndex];
    }

    /**
     * Upload e processamento de áudio subliminar
     */
    handleSubliminalAudioUpload(file) {
        if (!file) return;
        
        console.log('🎵 Processando áudio subliminar:', file.name);
        
        const reader = new FileReader();
        reader.onload = (e) => {
            this.processSubliminalAudio(e.target.result);
        };
        
        reader.readAsArrayBuffer(file);
    }

    /**
     * Processar áudio subliminar
     */
    async processSubliminalAudio(arrayBuffer) {
        try {
            // Inicializar contexto de áudio se necessário
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            // Decodificar áudio
            const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer.slice(0));
            
            // Processar para tornar subliminar
            const subliminalBuffer = this.makeSubliminal(audioBuffer);
            
            // Armazenar para reprodução
            this.subliminalAudio = subliminalBuffer;
            
            console.log('✅ Áudio subliminar processado e pronto');
            
            // Notificar sucesso
            this.showSubliminalStatus('Áudio subliminar carregado');
            
        } catch (error) {
            console.error('❌ Erro ao processar áudio subliminar:', error);
            this.showSubliminalStatus('Erro no áudio subliminar');
        }
    }

    /**
     * Tornar áudio subliminar (reduzir volume drasticamente)
     */
    makeSubliminal(audioBuffer) {
        const subliminalBuffer = this.audioContext.createBuffer(
            audioBuffer.numberOfChannels,
            audioBuffer.length,
            audioBuffer.sampleRate
        );
        
        // Processar cada canal
        for (let channel = 0; channel < audioBuffer.numberOfChannels; channel++) {
            const inputData = audioBuffer.getChannelData(channel);
            const outputData = subliminalBuffer.getChannelData(channel);
            
            for (let i = 0; i < inputData.length; i++) {
                // Reduzir volume para nível subliminar (1-3% do original)
                outputData[i] = inputData[i] * (0.01 + (this.intensity * 0.002));
            }
        }
        
        return subliminalBuffer;
    }

    /**
     * Reproduzir áudio subliminar
     */
    playSubliminalAudio(duration = 30000) {
        if (!this.subliminalAudio || !this.audioContext) {
            console.warn('⚠️ Áudio subliminar não disponível');
            return;
        }
        
        try {
            const source = this.audioContext.createBufferSource();
            const gainNode = this.audioContext.createGain();
            
            source.buffer = this.subliminalAudio;
            source.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Volume muito baixo
            gainNode.gain.setValueAtTime(0.01, this.audioContext.currentTime);
            
            source.start();
            
            // Parar após duração especificada
            setTimeout(() => {
                try {
                    source.stop();
                } catch (e) {
                    // Ignorar erro se já parou
                }
            }, duration);
            
            console.log('🎵 Áudio subliminar reproduzindo por', duration/1000, 'segundos');
            this.showSubliminalStatus('Áudio subliminar ativo');
            
        } catch (error) {
            console.error('❌ Erro ao reproduzir áudio subliminar:', error);
        }
    }

    /**
     * Mostrar status subliminar
     */
    showSubliminalStatus(message) {
        // Criar ou atualizar indicador de status subliminar
        let statusElement = document.getElementById('subliminal-status');
        
        if (!statusElement) {
            statusElement = document.createElement('div');
            statusElement.id = 'subliminal-status';
            statusElement.style.cssText = `
                position: fixed;
                top: 10px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0, 0, 0, 0.8);
                color: #0ff;
                padding: 5px 15px;
                border-radius: 15px;
                font-size: 12px;
                z-index: 9998;
                border: 1px solid #0ff;
            `;
            document.body.appendChild(statusElement);
        }
        
        statusElement.textContent = `🧠 ${message}`;
        
        // Auto-remover após 3 segundos
        setTimeout(() => {
            if (statusElement.parentNode) {
                statusElement.parentNode.removeChild(statusElement);
            }
        }, 3000);
    }

    /**
     * Sistema de reforço subliminar durante o ritual
     */
    activateRitualReinforcement(intention, duration = 300000) { // 5 minutos padrão
        console.log('🔄 Ativando reforço subliminar para ritual');
        
        // Configurar mensagens específicas
        const ritualMessages = [
            intention,
            'Minha intenção se manifesta agora',
            'O universo conspira a meu favor',
            'Eu sou um poderoso criador da realidade',
            'Minha manifestação é inevitável'
        ];
        
        this.flashMessages = ritualMessages;
        
        // Ativar flash se não estiver ativo
        if (!this.isFlashActive) {
            this.isFlashActive = true;
            this.startFlashSequence();
        }
        
        // Reproduzir áudio subliminar se disponível
        if (this.subliminalAudio) {
            this.playSubliminalAudio(duration);
        }
        
        // Desativar após duração
        setTimeout(() => {
            this.deactivateRitualReinforcement();
        }, duration);
        
        console.log(`🔄 Reforço subliminar ativo por ${duration/1000} segundos`);
    }

    /**
     * Desativar reforço ritual
     */
    deactivateRitualReinforcement() {
        console.log('🔄 Desativando reforço subliminar');
        
        // Manter o sistema ativo se foi ativado manualmente
        const enableCheckbox = document.getElementById('enableSubliminal');
        if (!enableCheckbox || !enableCheckbox.checked) {
            this.disableFlashSystem();
        }
    }

    /**
     * Programação de afirmações durante estado gnóstico
     */
    programGnosticAffirmations(intention, gnosticDuration = 180000) { // 3 minutos
        console.log('🧘 Iniciando programação gnóstica');
        
        // Mensagens específicas para estado gnóstico
        const gnosticAffirmations = [
            'Minha mente subconsciente aceita esta verdade',
            intention,
            'Esta realidade já existe no campo quântico',
            'Eu ancoro esta manifestação no presente',
            'Meu ser interior alinha com esta verdade'
        ];
        
        // Aumentar temporariamente a intensidade durante o estado gnóstico
        const originalIntensity = this.intensity;
        this.intensity = Math.min(10, this.intensity + 2);
        
        // Configurar mensagens
        this.flashMessages = gnosticAffirmations;
        
        // Ativar sistema
        if (!this.isFlashActive) {
            this.isFlashActive = true;
            this.startFlashSequence();
        } else {
            this.updateFlashFrequency();
        }
        
        // Restaurar intensidade original após o período gnóstico
        setTimeout(() => {
            this.intensity = originalIntensity;
            this.updateFlashFrequency();
            console.log('🧘 Programação gnóstica finalizada');
        }, gnosticDuration);
        
        console.log(`🧘 Programação gnóstica ativa por ${gnosticDuration/1000} segundos`);
    }

    /**
     * Status do sistema
     */
    getSystemStatus() {
        return {
            initialized: this.isInitialized,
            flashActive: this.isFlashActive,
            intensity: this.intensity,
            messagesLoaded: this.flashMessages.length,
            audioLoaded: !!this.subliminalAudio,
            audioContextReady: !!this.audioContext
        };
    }
}

// Instância global do sistema subliminar
window.subliminalSystem = new SubliminalSystem();