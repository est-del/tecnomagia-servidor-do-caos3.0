/**
 * RUNE SYSTEM
 * Sistema de Runas Nórdicas para Manifestação
 * Versão 3.0
 */

class RuneSystem {
    constructor() {
        this.runeData = {
            'fehu': {
                symbol: 'ᚠ',
                name: 'Fehu',
                meaning: 'Gado, Riqueza, Posse',
                element: 'Fire',
                energy: 'Abundância, Prosperidade, Sucesso material',
                color: '#ffaa00',
                direction: 'Norte'
            },
            'uruz': {
                symbol: 'ᚢ',
                name: 'Uruz',
                meaning: 'Auroque, Força Primitiva',
                element: 'Earth',
                energy: 'Força, Saúde, Vitalidade, Coragem',
                color: '#aa4400',
                direction: 'Nordeste'
            },
            'thurisaz': {
                symbol: 'ᚦ',
                name: 'Thurisaz',
                meaning: 'Gigante, Martelo de Thor',
                element: 'Fire',
                energy: 'Proteção, Defesa, Poder destrutivo-criativo',
                color: '#ff4400',
                direction: 'Leste'
            },
            'ansuz': {
                symbol: 'ᚨ',
                name: 'Ansuz',
                meaning: 'Deus, Odin, Respiração Divina',
                element: 'Air',
                energy: 'Comunicação, Sabedoria, Inspiração divina',
                color: '#4488ff',
                direction: 'Sudeste'
            },
            'raidho': {
                symbol: 'ᚱ',
                name: 'Raidho',
                meaning: 'Cavalgada, Jornada',
                element: 'Air',
                energy: 'Movimento, Viagem, Progresso pessoal',
                color: '#88aaff',
                direction: 'Sul'
            },
            'kenaz': {
                symbol: 'ᚲ',
                name: 'Kenaz',
                meaning: 'Tocha, Conhecimento',
                element: 'Fire',
                energy: 'Iluminação, Criatividade, Transformação',
                color: '#ffff44',
                direction: 'Sudoeste'
            },
            'gebo': {
                symbol: 'ᚷ',
                name: 'Gebo',
                meaning: 'Presente, Troca',
                element: 'Air',
                energy: 'União, Parceria, Equilíbrio nas trocas',
                color: '#ff88aa',
                direction: 'Oeste'
            },
            'wunjo': {
                symbol: 'ᚹ',
                name: 'Wunjo',
                meaning: 'Alegria, Perfeição',
                element: 'Air',
                energy: 'Felicidade, Harmonia, Realização',
                color: '#44ff44',
                direction: 'Noroeste'
            }
        };

        this.selectedRune = null;
        this.runeCanvas = null;
        this.isActive = false;
        this.animationFrame = null;
        this.runeRotation = 0;

        this.initializeSystem();
    }

    /**
     * Inicialização do sistema de runas
     */
    initializeSystem() {
        console.log('🔥 Inicializando Sistema de Runas');
        
        this.runeCanvas = document.getElementById('rune-canvas');
        this.setupEventListeners();
        
        console.log('✅ Sistema de Runas inicializado');
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        const runeSelect = document.getElementById('runeType');
        if (runeSelect) {
            runeSelect.addEventListener('change', (e) => {
                this.selectRune(e.target.value);
            });
        }
    }

    /**
     * Selecionar uma runa
     */
    selectRune(runeType) {
        if (runeType === 'none') {
            this.selectedRune = null;
            this.deactivateRune();
            console.log('🔥 Runa desativada');
            return;
        }

        if (!this.runeData[runeType]) {
            console.warn(`⚠️ Runa não encontrada: ${runeType}`);
            return;
        }

        this.selectedRune = this.runeData[runeType];
        console.log(`🔥 Runa selecionada: ${this.selectedRune.name} (${this.selectedRune.symbol})`);
        
        this.activateRune();
    }

    /**
     * Ativar sistema de runa
     */
    activateRune() {
        if (!this.selectedRune || !this.runeCanvas) return;

        this.isActive = true;
        this.startRuneAnimation();
        
        // Notificar sistema principal
        if (window.quantumEngine) {
            window.quantumEngine.logEvent(`Runa ${this.selectedRune.name} ativada`);
        }
        
        console.log(`🔥 Energia da runa ${this.selectedRune.name} ativada`);
    }

    /**
     * Desativar sistema de runa
     */
    deactivateRune() {
        this.isActive = false;
        this.selectedRune = null;
        
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
        
        if (this.runeCanvas) {
            const ctx = this.runeCanvas.getContext('2d');
            ctx.clearRect(0, 0, this.runeCanvas.width, this.runeCanvas.height);
        }
    }

    /**
     * Animação das runas
     */
    startRuneAnimation() {
        if (!this.isActive || !this.selectedRune || !this.runeCanvas) return;

        const animate = () => {
            this.drawRuneVisualization();
            this.runeRotation += 0.5;
            
            if (this.isActive) {
                this.animationFrame = requestAnimationFrame(animate);
            }
        };

        animate();
    }

    /**
     * Desenhar visualização da runa
     */
    drawRuneVisualization() {
        const ctx = this.runeCanvas.getContext('2d');
        const width = this.runeCanvas.width;
        const height = this.runeCanvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        // Limpar canvas
        ctx.clearRect(0, 0, width, height);

        // Configurar estilo
        ctx.strokeStyle = this.selectedRune.color;
        ctx.fillStyle = this.selectedRune.color;
        ctx.lineWidth = 2;
        ctx.shadowColor = this.selectedRune.color;
        ctx.shadowBlur = 15;

        // Desenhar círculo de poder nos cantos
        this.drawCornerRunes(ctx, width, height);

        // Desenhar runa central (maior)
        this.drawCentralRune(ctx, centerX, centerY, 60);
    }

    /**
     * Desenhar runas nos cantos
     */
    drawCornerRunes(ctx, width, height, radius = 30) {
        const positions = [
            [radius, radius], // Top-left
            [width - radius, radius], // Top-right
            [width - radius, height - radius], // Bottom-right
            [radius, height - radius] // Bottom-left
        ];

        positions.forEach((pos, index) => {
            ctx.save();
            ctx.translate(pos[0], pos[1]);
            ctx.rotate((this.runeRotation + index * 90) * Math.PI / 180);
            
            // Círculo de energia
            ctx.beginPath();
            ctx.arc(0, 0, radius * 0.8, 0, 2 * Math.PI);
            ctx.strokeStyle = this.selectedRune.color;
            ctx.globalAlpha = 0.3;
            ctx.stroke();
            
            // Símbolo da runa
            ctx.globalAlpha = 0.7;
            ctx.font = `${radius}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.selectedRune.symbol, 0, 0);
            
            ctx.restore();
        });
    }

    /**
     * Desenhar runa central
     */
    drawCentralRune(ctx, x, y, size) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.sin(this.runeRotation * Math.PI / 180) * 0.2);

        // Círculo de poder principal
        ctx.beginPath();
        ctx.arc(0, 0, size * 1.2, 0, 2 * Math.PI);
        ctx.strokeStyle = this.selectedRune.color;
        ctx.globalAlpha = 0.4;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Círculo interno pulsante
        const pulseScale = 1 + Math.sin(this.runeRotation * Math.PI / 90) * 0.1;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.8 * pulseScale, 0, 2 * Math.PI);
        ctx.globalAlpha = 0.2;
        ctx.fill();

        // Símbolo da runa principal
        ctx.globalAlpha = 1;
        ctx.font = `${size * 1.5}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = this.selectedRune.color;
        ctx.fillText(this.selectedRune.symbol, 0, 0);

        // Nome da runa
        ctx.font = `${size * 0.2}px Arial`;
        ctx.fillText(this.selectedRune.name, 0, size * 1.8);

        ctx.restore();
    }

    /**
     * Obter correspondência rúnica para manifestação
     */
    getRuneCorrespondence(manifestationMode) {
        const correspondences = {
            'abundancia': 'fehu',
            'amor': 'gebo',
            'protecao': 'thurisaz',
            'cura': 'uruz',
            'intuicao': 'ansuz',
            'manifestacao': 'kenaz'
        };

        return correspondences[manifestationMode] || 'kenaz';
    }

    /**
     * Sugerir runa automaticamente
     */
    suggestRune(manifestationMode, intention) {
        const suggestedType = this.getRuneCorrespondence(manifestationMode);
        const suggested = this.runeData[suggestedType];

        if (suggested) {
            console.log(`🔥 Runa sugerida: ${suggested.name} para ${manifestationMode}`);
            
            // Atualizar select se existir
            const runeSelect = document.getElementById('runeType');
            if (runeSelect) {
                runeSelect.value = suggestedType;
                this.selectRune(suggestedType);
            }
            
            return suggested;
        }

        return null;
    }

    /**
     * Ativar energia rúnica durante ritual
     */
    activateRunicEnergy(duration = 300000) { // 5 minutos padrão
        if (!this.selectedRune) {
            console.warn('⚠️ Nenhuma runa selecionada para ativação');
            return;
        }

        console.log(`🔥 Ativando energia rúnica de ${this.selectedRune.name} por ${duration/1000}s`);

        // Intensificar animação
        this.intensifyAnimation(true);

        // Criar campo de energia rúnica
        this.createRunicField();

        // Desativar após duração
        setTimeout(() => {
            this.intensifyAnimation(false);
            console.log(`🔥 Energia rúnica de ${this.selectedRune.name} normalizada`);
        }, duration);
    }

    /**
     * Intensificar animação
     */
    intensifyAnimation(intensify) {
        if (!this.runeCanvas) return;

        if (intensify) {
            this.runeCanvas.style.filter = 'brightness(1.5) saturate(1.3)';
            this.runeCanvas.style.transform = 'scale(1.05)';
        } else {
            this.runeCanvas.style.filter = 'brightness(1) saturate(1)';
            this.runeCanvas.style.transform = 'scale(1)';
        }
    }

    /**
     * Criar campo de energia rúnica
     */
    createRunicField() {
        if (!this.selectedRune) return;

        // Adicionar partículas de energia nos elementos do DOM
        const container = document.querySelector('.visualization-container');
        if (!container) return;

        // Criar partículas rúnicas
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: absolute;
                    width: 20px;
                    height: 20px;
                    font-size: 16px;
                    color: ${this.selectedRune.color};
                    pointer-events: none;
                    z-index: 100;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    text-shadow: 0 0 10px ${this.selectedRune.color};
                    animation: runic-float 4s ease-in-out infinite;
                `;
                particle.textContent = this.selectedRune.symbol;
                particle.className = 'runic-particle';
                
                container.appendChild(particle);
                
                // Remover após animação
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 4000);
            }, i * 500);
        }

        // Adicionar CSS da animação se não existir
        this.addRunicAnimationCSS();
    }

    /**
     * Adicionar CSS para animação rúnica
     */
    addRunicAnimationCSS() {
        if (document.getElementById('runic-animation-css')) return;

        const style = document.createElement('style');
        style.id = 'runic-animation-css';
        style.textContent = `
            @keyframes runic-float {
                0%, 100% { 
                    transform: translateY(0) rotate(0deg) scale(1);
                    opacity: 0.3;
                }
                25% { 
                    transform: translateY(-20px) rotate(90deg) scale(1.1);
                    opacity: 0.8;
                }
                50% { 
                    transform: translateY(-40px) rotate(180deg) scale(1.2);
                    opacity: 1;
                }
                75% { 
                    transform: translateY(-20px) rotate(270deg) scale(1.1);
                    opacity: 0.8;
                }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Obter informações da runa atual
     */
    getCurrentRuneInfo() {
        if (!this.selectedRune) return null;

        return {
            name: this.selectedRune.name,
            symbol: this.selectedRune.symbol,
            meaning: this.selectedRune.meaning,
            element: this.selectedRune.element,
            energy: this.selectedRune.energy,
            color: this.selectedRune.color,
            direction: this.selectedRune.direction,
            isActive: this.isActive
        };
    }

    /**
     * Gerar código rúnico para o quantum code
     */
    generateRunicCode() {
        if (!this.selectedRune) return '';

        // Combinar símbolo com energia numérica
        const nameValue = this.selectedRune.name.split('').reduce((sum, char) => {
            return sum + char.charCodeAt(0);
        }, 0);

        const elementValue = {
            'Fire': 1,
            'Earth': 2,
            'Air': 3,
            'Water': 4
        }[this.selectedRune.element] || 1;

        const runicNumber = (nameValue * elementValue) % 1000;
        
        return `${this.selectedRune.symbol}-${runicNumber}`;
    }

    /**
     * Integração com sistema de manifestação
     */
    enhanceManifestationWithRunes(intention, quantumCode) {
        if (!this.selectedRune) return intention;

        const runicBlessing = this.generateRunicBlessing(intention);
        const enhancedIntention = `${intention}\n\nAbençoado pela runa ${this.selectedRune.name} (${this.selectedRune.symbol}): ${this.selectedRune.energy}`;

        console.log(`🔥 Manifestação aprimorada com energia rúnica de ${this.selectedRune.name}`);
        
        return {
            originalIntention: intention,
            enhancedIntention,
            runicBlessing,
            runicCode: this.generateRunicCode(),
            runeInfo: this.getCurrentRuneInfo()
        };
    }

    /**
     * Gerar bênção rúnica
     */
    generateRunicBlessing(intention) {
        if (!this.selectedRune) return '';

        const blessings = {
            'fehu': `Que os caminhos da prosperidade se abram diante de ti. ${this.selectedRune.symbol}`,
            'uruz': `Que a força primitiva da vida flua através de ti. ${this.selectedRune.symbol}`,
            'thurisaz': `Que sejas protegido dos obstáculos e negatividade. ${this.selectedRune.symbol}`,
            'ansuz': `Que a sabedoria divina guie teus passos. ${this.selectedRune.symbol}`,
            'raidho': `Que tua jornada seja abençoada com progresso. ${this.selectedRune.symbol}`,
            'kenaz': `Que a chama da criação ilumine tua manifestação. ${this.selectedRune.symbol}`,
            'gebo': `Que as trocas sejam justas e harmoniosas. ${this.selectedRune.symbol}`,
            'wunjo': `Que a alegria e perfeição coroem tua realização. ${this.selectedRune.symbol}`
        };

        const selectedBlessing = blessings[Object.keys(this.runeData).find(key => 
            this.runeData[key] === this.selectedRune
        )];

        return selectedBlessing || `Que as runas abençoem tua manifestação. ${this.selectedRune.symbol}`;
    }
}

// Instância global do sistema de runas
window.runeSystem = new RuneSystem();