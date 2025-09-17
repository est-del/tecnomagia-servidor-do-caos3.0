/**
 * TULPA & EGREGORA SYSTEM
 * Sistema de Criação de Tulpas e Gestão de Egrégoras
 * Versão 3.0
 */

class TulpaEgregoraSystem {
    constructor() {
        this.tulpas = [];
        this.egregoraConnections = [];
        this.currentEgregora = null;
        this.collectiveField = {
            strength: 0,
            participants: 0,
            resonance: 'neutral'
        };
        this.maharishiEffect = {
            active: false,
            threshold: 7, // Raiz quadrada de 1% da população crítica
            currentParticipants: 0,
            coherenceLevel: 0
        };
        this.synchronicityTracker = {
            events: [],
            patterns: [],
            lastUpdate: Date.now()
        };

        this.initializeSystem();
    }

    /**
     * Inicialização do Sistema
     */
    initializeSystem() {
        console.log('🧠 Inicializando Sistema Tulpa-Egrégora');
        
        this.loadStoredData();
        this.setupEventListeners();
        this.initializeMaharishiField();
        this.startSynchronicityTracking();
        
        console.log('✅ Sistema Tulpa-Egrégora inicializado');
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Listener para modo de manifestação que afeta criação de tulpas
        const manifestationMode = document.getElementById('manifestationMode');
        if (manifestationMode) {
            manifestationMode.addEventListener('change', (e) => {
                if (e.target.value === 'tulpa') {
                    this.showTulpaCreationInterface();
                } else if (e.target.value === 'egregora') {
                    this.showEgregoraInterface();
                }
            });
        }

        // Listener para botão Maharishi
        const maharishiBtn = document.getElementById('maharishiBtn');
        if (maharishiBtn) {
            maharishiBtn.addEventListener('click', () => {
                this.activateMaharishiEffect();
            });
        }
    }

    /**
     * Carregar dados armazenados
     */
    loadStoredData() {
        try {
            const storedTulpas = localStorage.getItem('quantum_tulpas');
            if (storedTulpas) {
                this.tulpas = JSON.parse(storedTulpas);
            }

            const storedEgregoras = localStorage.getItem('quantum_egregoras');
            if (storedEgregoras) {
                this.egregoraConnections = JSON.parse(storedEgregoras);
            }

            this.updateTulpaStatus();
        } catch (error) {
            console.warn('⚠️ Erro ao carregar dados Tulpa-Egrégora:', error);
        }
    }

    /**
     * Salvar dados
     */
    saveData() {
        try {
            localStorage.setItem('quantum_tulpas', JSON.stringify(this.tulpas));
            localStorage.setItem('quantum_egregoras', JSON.stringify(this.egregoraConnections));
        } catch (error) {
            console.warn('⚠️ Erro ao salvar dados Tulpa-Egrégora:', error);
        }
    }

    /**
     * Criar nova Tulpa
     */
    createTulpa(intention, name, personality, purpose) {
        const tulpa = {
            id: this.generateTulpaId(),
            name: name || `Tulpa_${Date.now()}`,
            intention: intention,
            personality: personality || 'Auxiliar focado na manifestação',
            purpose: purpose || 'Apoiar a materialização da intenção',
            createdAt: Date.now(),
            strength: 1,
            lastInteraction: Date.now(),
            interactions: 0,
            manifestations: [],
            attributes: this.generateTulpaAttributes(intention),
            status: 'nascente',
            energy: 100
        };

        this.tulpas.push(tulpa);
        this.saveData();
        this.updateTulpaStatus();
        
        console.log(`🧠 Tulpa criada: ${tulpa.name} (${tulpa.id})`);
        
        // Iniciar processo de desenvolvimento
        this.developTulpa(tulpa.id);
        
        return tulpa;
    }

    /**
     * Gerar ID único para tulpa
     */
    generateTulpaId() {
        return `tulpa_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Gerar atributos da tulpa baseados na intenção
     */
    generateTulpaAttributes(intention) {
        const intentionLower = intention.toLowerCase();
        
        let attributes = {
            focus: 5,
            creativity: 5,
            protection: 5,
            wisdom: 5,
            manifestation: 5
        };

        // Ajustar baseado na intenção
        if (intentionLower.includes('próspero') || intentionLower.includes('abundância')) {
            attributes.manifestation = 8;
            attributes.focus = 7;
        }
        if (intentionLower.includes('proteg') || intentionLower.includes('segur')) {
            attributes.protection = 9;
            attributes.focus = 6;
        }
        if (intentionLower.includes('amor') || intentionLower.includes('relacionamento')) {
            attributes.creativity = 7;
            attributes.wisdom = 6;
        }
        if (intentionLower.includes('sabedoria') || intentionLower.includes('conhecimento')) {
            attributes.wisdom = 9;
            attributes.creativity = 7;
        }

        return attributes;
    }

    /**
     * Desenvolver tulpa ao longo do tempo
     */
    developTulpa(tulpaId) {
        const tulpa = this.tulpas.find(t => t.id === tulpaId);
        if (!tulpa) return;

        // Simular desenvolvimento gradual
        const developmentInterval = setInterval(() => {
            if (tulpa.strength < 10) {
                tulpa.strength += 0.1;
                tulpa.interactions += 1;
                
                // Evolução de status
                if (tulpa.strength >= 3 && tulpa.status === 'nascente') {
                    tulpa.status = 'desenvolvendo';
                    console.log(`🧠 ${tulpa.name} está se desenvolvendo`);
                } else if (tulpa.strength >= 7 && tulpa.status === 'desenvolvendo') {
                    tulpa.status = 'estabelecida';
                    console.log(`🧠 ${tulpa.name} está estabelecida`);
                } else if (tulpa.strength >= 10 && tulpa.status === 'estabelecida') {
                    tulpa.status = 'autônoma';
                    console.log(`🧠 ${tulpa.name} atingiu autonomia`);
                    clearInterval(developmentInterval);
                }
                
                this.saveData();
                this.updateTulpaStatus();
            }
        }, 30000); // A cada 30 segundos

        // Limitar desenvolvimento a 10 minutos
        setTimeout(() => {
            clearInterval(developmentInterval);
        }, 600000);
    }

    /**
     * Interagir com tulpa
     */
    interactWithTulpa(tulpaId, interactionType = 'meditation') {
        const tulpa = this.tulpas.find(t => t.id === tulpaId);
        if (!tulpa) return null;

        tulpa.lastInteraction = Date.now();
        tulpa.interactions += 1;
        tulpa.energy = Math.min(100, tulpa.energy + 5);

        // Tipos de interação afetam desenvolvimento diferentemente
        const interactionEffects = {
            'meditation': { strength: 0.2, focus: 0.1 },
            'visualization': { strength: 0.1, creativity: 0.2 },
            'ritual': { strength: 0.3, manifestation: 0.2 },
            'communication': { strength: 0.1, wisdom: 0.1 }
        };

        const effect = interactionEffects[interactionType] || interactionEffects['meditation'];
        
        tulpa.strength = Math.min(10, tulpa.strength + effect.strength);
        
        // Atualizar atributos específicos
        Object.keys(effect).forEach(attr => {
            if (attr !== 'strength' && tulpa.attributes[attr]) {
                tulpa.attributes[attr] = Math.min(10, tulpa.attributes[attr] + effect[attr]);
            }
        });

        this.saveData();
        console.log(`🧠 Interação com ${tulpa.name}: ${interactionType}`);
        
        return this.generateTulpaResponse(tulpa, interactionType);
    }

    /**
     * Gerar resposta da tulpa
     */
    generateTulpaResponse(tulpa, interactionType) {
        const responses = {
            'meditation': [
                `${tulpa.name}: "Sinto a energia da manifestação fluindo..."`,
                `${tulpa.name}: "A intenção está se cristalizando no campo quântico."`,
                `${tulpa.name}: "Estou fortalecendo a ancoragem temporal."`
            ],
            'visualization': [
                `${tulpa.name}: "Vejo a realidade desejada tomando forma."`,
                `${tulpa.name}: "As imagens mentais estão carregando o campo morfogenético."`,
                `${tulpa.name}: "A visualização está criando pontes entre dimensões."`
            ],
            'ritual': [
                `${tulpa.name}: "O ritual amplifica nossa conexão com o universo."`,
                `${tulpa.name}: "Sinto as energias se alinhando perfeitamente."`,
                `${tulpa.name}: "O poder coletivo está crescendo exponencialmente."`
            ],
            'communication': [
                `${tulpa.name}: "Estou aqui para apoiar sua jornada."`,
                `${tulpa.name}: "Nossa conexão fortalece a manifestação."`,
                `${tulpa.name}: "Juntos, somos mais poderosos."`
            ]
        };

        const typeResponses = responses[interactionType] || responses['communication'];
        const randomResponse = typeResponses[Math.floor(Math.random() * typeResponses.length)];
        
        return randomResponse;
    }

    /**
     * Conectar a uma egrégora
     */
    connectToEgregora(egregoraName, intention, participantId = null) {
        const connection = {
            id: this.generateEgregoraId(),
            name: egregoraName,
            intention: intention,
            participantId: participantId || this.generateParticipantId(),
            connectedAt: Date.now(),
            strength: 1,
            contributions: 0,
            lastActivity: Date.now(),
            status: 'conectado'
        };

        this.egregoraConnections.push(connection);
        this.currentEgregora = connection;
        
        // Simular outros participantes
        this.simulateEgregoraActivity(connection);
        
        this.saveData();
        this.updateCollectiveField();
        
        console.log(`🌍 Conectado à egrégora: ${egregoraName}`);
        
        return connection;
    }

    /**
     * Simular atividade da egrégora
     */
    simulateEgregoraActivity(connection) {
        // Simular 3-12 participantes
        const participantCount = 3 + Math.floor(Math.random() * 10);
        this.collectiveField.participants = participantCount;
        
        // Atualizar força baseada no número de participantes
        this.collectiveField.strength = Math.min(100, participantCount * 8.5);
        
        // Simular atividade contínua
        const activityInterval = setInterval(() => {
            if (connection.status === 'conectado') {
                connection.contributions += 1;
                connection.strength = Math.min(10, connection.strength + 0.1);
                connection.lastActivity = Date.now();
                
                // Variar número de participantes
                const variation = Math.floor(Math.random() * 3) - 1; // -1, 0, ou +1
                this.collectiveField.participants = Math.max(1, this.collectiveField.participants + variation);
                this.collectiveField.strength = Math.min(100, this.collectiveField.participants * 8.5);
                
                this.updateCollectiveField();
                this.checkMaharishiThreshold();
            }
        }, 45000); // A cada 45 segundos

        // Limpar intervalo após 30 minutos
        setTimeout(() => {
            clearInterval(activityInterval);
        }, 1800000);
    }

    /**
     * Inicializar campo Maharishi
     */
    initializeMaharishiField() {
        this.maharishiEffect.currentParticipants = this.collectiveField.participants;
        this.updateMaharishiStatus();
    }

    /**
     * Verificar limite do Efeito Maharishi
     */
    checkMaharishiThreshold() {
        const participants = this.collectiveField.participants + this.tulpas.length;
        this.maharishiEffect.currentParticipants = participants;
        
        if (participants >= this.maharishiEffect.threshold) {
            if (!this.maharishiEffect.active) {
                this.maharishiEffect.active = true;
                this.activateMaharishiEffect();
            }
            
            // Calcular nível de coerência
            this.maharishiEffect.coherenceLevel = Math.min(100, (participants / this.maharishiEffect.threshold) * 100);
        } else {
            this.maharishiEffect.active = false;
            this.maharishiEffect.coherenceLevel = (participants / this.maharishiEffect.threshold) * 100;
        }
        
        this.updateMaharishiStatus();
    }

    /**
     * Ativar Efeito Maharishi
     */
    activateMaharishiEffect() {
        console.log('🧘‍♂️ Efeito Maharishi ativado!');
        
        this.maharishiEffect.active = true;
        
        // Mostrar seção Maharishi
        const maharishiSection = document.getElementById('maharishi-section');
        if (maharishiSection) {
            maharishiSection.style.display = 'block';
        }
        
        // Ativar indicadores de sincronicidade
        this.activateSynchronicityIndicators();
        
        // Aumentar força do campo coletivo
        this.collectiveField.resonance = 'high';
        this.collectiveField.strength = Math.min(100, this.collectiveField.strength * 1.5);
        
        this.updateCollectiveField();
        
        // Log do evento
        if (window.quantumEngine) {
            window.quantumEngine.logEvent('Efeito Maharishi ativado - Campo coletivo crítico');
        }
    }

    /**
     * Ativar indicadores de sincronicidade
     */
    activateSynchronicityIndicators() {
        const tracker = document.getElementById('synchronicity-tracker');
        if (!tracker) return;
        
        const indicators = tracker.querySelectorAll('.sync-indicator');
        
        indicators.forEach((indicator, index) => {
            setTimeout(() => {
                indicator.classList.add('active');
            }, index * 2000);
        });
    }

    /**
     * Rastreamento de sincronicidades
     */
    startSynchronicityTracking() {
        // Simular eventos de sincronicidade
        setInterval(() => {
            if (this.maharishiEffect.active) {
                this.generateSynchronicityEvent();
            }
        }, 120000); // A cada 2 minutos quando Maharishi ativo
    }

    /**
     * Gerar evento de sincronicidade
     */
    generateSynchronicityEvent() {
        const eventTypes = [
            'Número repetitivo avistado',
            'Encontro inesperado significativo',
            'Informação relevante recebida',
            'Oportunidade apresentada',
            'Confirmação externa da intenção',
            'Sonho premonitório',
            'Sinal da natureza',
            'Tecnologia respondendo à intenção'
        ];
        
        const event = {
            id: Date.now(),
            type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
            timestamp: Date.now(),
            significance: Math.floor(Math.random() * 5) + 6, // 6-10
            noted: false
        };
        
        this.synchronicityTracker.events.push(event);
        
        // Manter apenas últimos 10 eventos
        if (this.synchronicityTracker.events.length > 10) {
            this.synchronicityTracker.events.shift();
        }
        
        console.log(`🎯 Sincronicidade detectada: ${event.type}`);
    }

    /**
     * Atualizar status das tulpas
     */
    updateTulpaStatus() {
        const tulpaStatus = document.getElementById('tulpa-status');
        if (!tulpaStatus) return;
        
        const activeTulpas = this.tulpas.length;
        const strongTulpas = this.tulpas.filter(t => t.strength >= 7).length;
        
        if (activeTulpas === 0) {
            tulpaStatus.textContent = '🧠 Tulpas: Inativas';
        } else {
            tulpaStatus.textContent = `🧠 Tulpas: ${activeTulpas} ativas (${strongTulpas} estabelecidas)`;
        }
    }

    /**
     * Atualizar campo coletivo
     */
    updateCollectiveField() {
        if (window.quantumEngine) {
            window.quantumEngine.collectiveFieldStrength = this.collectiveField.strength;
            window.quantumEngine.updateCollectiveFieldDisplay();
        }
        
        const display = document.getElementById('collective-field-display');
        if (display) {
            const intensity = this.collectiveField.strength > 70 ? 'Alto' : 
                           this.collectiveField.strength > 40 ? 'Médio' : 'Baixo';
            display.textContent = `🌍 Campo Coletivo: ${intensity} (${this.collectiveField.participants} participantes)`;
        }
    }

    /**
     * Atualizar status Maharishi
     */
    updateMaharishiStatus() {
        const maharishiBtn = document.getElementById('maharishiBtn');
        if (maharishiBtn) {
            if (this.maharishiEffect.active) {
                maharishiBtn.textContent = '🌊 EFEITO MAHARISHI ATIVO';
                maharishiBtn.style.borderColor = '#00ff00';
                maharishiBtn.style.color = '#00ff00';
            } else {
                const progress = Math.round(this.maharishiEffect.coherenceLevel);
                maharishiBtn.textContent = `🧘‍♂️ MAHARISHI (${progress}%)`;
            }
        }
    }

    /**
     * Interface de criação de tulpa
     */
    showTulpaCreationInterface() {
        // Esta função seria expandida para mostrar uma interface específica
        console.log('🧠 Interface de criação de Tulpa ativada');
        
        // Criar tulpa automaticamente baseada na intenção atual
        setTimeout(() => {
            const intention = document.getElementById('intent').value;
            const name = document.getElementById('name').value;
            
            if (intention && name) {
                this.createTulpa(
                    intention, 
                    `Tulpa de ${name}`, 
                    'Entidade auxiliar focada na manifestação',
                    'Amplificar e sustentar a intenção de manifestação'
                );
            }
        }, 1000);
    }

    /**
     * Interface de egrégora
     */
    showEgregoraInterface() {
        console.log('🌍 Interface de Egrégora ativada');
        
        const config = window.quantumEngine ? window.quantumEngine.getStoredConfig() : {};
        const egregoraName = config.egregora_name || 'Servidor do Caos';
        const intention = document.getElementById('intent').value;
        
        if (egregoraName && intention) {
            this.connectToEgregora(egregoraName, intention);
        }
    }

    /**
     * Gerar IDs
     */
    generateEgregoraId() {
        return `egregora_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    generateParticipantId() {
        return `participant_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    }

    /**
     * Obter estatísticas
     */
    getSystemStats() {
        return {
            tulpas: {
                total: this.tulpas.length,
                active: this.tulpas.filter(t => t.status !== 'inativa').length,
                autonomous: this.tulpas.filter(t => t.status === 'autônoma').length
            },
            egregora: {
                connected: this.egregoraConnections.length > 0,
                participants: this.collectiveField.participants,
                strength: this.collectiveField.strength
            },
            maharishi: {
                active: this.maharishiEffect.active,
                coherence: this.maharishiEffect.coherenceLevel,
                threshold: this.maharishiEffect.threshold,
                current: this.maharishiEffect.currentParticipants
            },
            synchronicity: {
                events: this.synchronicityTracker.events.length,
                recent: this.synchronicityTracker.events.filter(e => 
                    Date.now() - e.timestamp < 3600000 // última hora
                ).length
            }
        };
    }

    /**
     * Limpar dados antigos
     */
    cleanupOldData() {
        // Remover tulpas inativas há mais de 24h
        const dayAgo = Date.now() - (24 * 60 * 60 * 1000);
        this.tulpas = this.tulpas.filter(t => 
            t.lastInteraction > dayAgo || t.status !== 'inativa'
        );
        
        // Remover conexões de egrégora antigas
        this.egregoraConnections = this.egregoraConnections.filter(e =>
            e.lastActivity > dayAgo
        );
        
        // Remover eventos de sincronicidade antigos
        const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
        this.synchronicityTracker.events = this.synchronicityTracker.events.filter(e =>
            e.timestamp > weekAgo
        );
        
        this.saveData();
        console.log('🧹 Limpeza de dados antigos concluída');
    }

    /**
     * Integração com manifestação
     */
    enhanceManifestationWithCollective(intention, quantumCode) {
        const stats = this.getSystemStats();
        
        let enhancement = {
            originalIntention: intention,
            collectiveBoost: this.collectiveField.strength,
            tulpaSupport: stats.tulpas.active,
            maharishiActive: this.maharishiEffect.active,
            synchronicityLevel: stats.synchronicity.recent
        };
        
        if (stats.tulpas.active > 0) {
            enhancement.tulpaMessages = this.tulpas.map(t => 
                this.interactWithTulpa(t.id, 'ritual')
            );
        }
        
        if (this.maharishiEffect.active) {
            enhancement.maharishiBlessing = "O campo coletivo amplifica exponencialmente sua manifestação. Sincronicidades estão se alinhando.";
        }
        
        console.log('🌍 Manifestação aprimorada com força coletiva');
        return enhancement;
    }
}

// Instância global do sistema tulpa-egrégora
window.tulpaEgregoraSystem = new TulpaEgregoraSystem();