/**
 * KAMEA SYSTEM
 * Sistema de Kameas Planetários para Manifestação
 * Baseado nos quadrados mágicos tradicionais
 * Versão 1.0
 */

class KameaSystem {
    constructor() {
        this.kameas = {
            saturn: {
                name: 'Kamea de Saturno',
                planet: 'Saturno',
                size: 3,
                purpose: 'Proteção, Disciplina, Estrutura',
                color: '#444444',
                number: 15, // Soma de cada linha/coluna
                matrix: [
                    [4, 9, 2],
                    [3, 5, 7],
                    [8, 1, 6]
                ]
            },
            jupiter: {
                name: 'Kamea de Júpiter',
                planet: 'Júpiter',
                size: 4,
                purpose: 'Prosperidade, Expansão, Sabedoria',
                color: '#0066cc',
                number: 34,
                matrix: [
                    [4, 14, 15, 1],
                    [9, 7, 6, 12],
                    [5, 11, 10, 8],
                    [16, 2, 3, 13]
                ]
            },
            mars: {
                name: 'Kamea de Marte',
                planet: 'Marte',
                size: 5,
                purpose: 'Força, Coragem, Ação',
                color: '#cc0000',
                number: 65,
                matrix: [
                    [11, 24, 7, 20, 3],
                    [4, 12, 25, 8, 16],
                    [17, 5, 13, 21, 9],
                    [10, 18, 1, 14, 22],
                    [23, 6, 19, 2, 15]
                ]
            },
            sun: {
                name: 'Kamea do Sol',
                planet: 'Sol',
                size: 6,
                purpose: 'Poder, Liderança, Sucesso',
                color: '#ffcc00',
                number: 111,
                matrix: [
                    [6, 32, 3, 34, 35, 1],
                    [7, 11, 27, 28, 8, 30],
                    [19, 14, 16, 15, 23, 24],
                    [18, 20, 22, 21, 17, 13],
                    [25, 29, 10, 9, 26, 12],
                    [36, 5, 33, 4, 2, 31]
                ]
            },
            venus: {
                name: 'Kamea de Vênus',
                planet: 'Vênus',
                size: 7,
                purpose: 'Amor, Beleza, Harmonia',
                color: '#00cc66',
                number: 175,
                matrix: [
                    [22, 47, 16, 41, 10, 35, 4],
                    [5, 23, 48, 17, 42, 11, 29],
                    [30, 6, 24, 49, 18, 36, 12],
                    [13, 31, 7, 25, 43, 19, 37],
                    [38, 14, 32, 1, 26, 44, 20],
                    [21, 39, 8, 33, 2, 27, 45],
                    [46, 15, 40, 9, 34, 3, 28]
                ]
            },
            mercury: {
                name: 'Kamea de Mercúrio',
                planet: 'Mercúrio',
                size: 8,
                purpose: 'Comunicação, Conhecimento, Agilidade',
                color: '#ff6600',
                number: 260,
                matrix: [
                    [8, 58, 59, 5, 4, 62, 63, 1],
                    [49, 15, 14, 52, 53, 11, 10, 56],
                    [41, 23, 22, 44, 45, 19, 18, 48],
                    [32, 34, 35, 29, 28, 38, 39, 25],
                    [40, 26, 27, 37, 36, 30, 31, 33],
                    [17, 47, 46, 20, 21, 43, 42, 24],
                    [9, 55, 54, 12, 13, 51, 50, 16],
                    [64, 2, 3, 61, 60, 6, 7, 57]
                ]
            },
            moon: {
                name: 'Kamea da Lua',
                planet: 'Lua',
                size: 9,
                purpose: 'Intuição, Ciclos, Receptividade',
                color: '#cccccc',
                number: 369,
                matrix: [
                    [37, 78, 29, 70, 21, 62, 13, 54, 5],
                    [6, 38, 79, 30, 71, 22, 63, 14, 46],
                    [47, 7, 39, 80, 31, 72, 23, 55, 15],
                    [16, 48, 8, 40, 81, 32, 64, 24, 56],
                    [57, 17, 49, 9, 41, 73, 33, 65, 25],
                    [26, 58, 18, 50, 1, 42, 74, 34, 66],
                    [67, 27, 59, 10, 51, 2, 43, 75, 35],
                    [36, 68, 19, 60, 11, 52, 3, 44, 76],
                    [77, 28, 69, 20, 61, 12, 53, 4, 45]
                ]
            }
        };

        this.selectedKamea = null;
        this.kameaCanvas = null;
        this.isActive = false;
        this.animationFrame = null;
        this.powerLevel = 0;

        this.initializeSystem();
    }

    /**
     * Inicialização do sistema de kameas
     */
    initializeSystem() {
        console.log('🔢 Inicializando Sistema de Kameas');
        
        this.setupEventListeners();
        this.updateKameaDisplay();
        
        console.log('✅ Sistema de Kameas inicializado');
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        const kameaSelect = document.getElementById('kamea');
        if (kameaSelect) {
            kameaSelect.addEventListener('change', (e) => {
                this.selectKamea(e.target.value);
            });
        }
    }

    /**
     * Selecionar um kamea
     */
    selectKamea(kameaType) {
        if (kameaType === 'none') {
            this.selectedKamea = null;
            this.deactivateKamea();
            console.log('🔢 Kamea desativado');
            return;
        }

        if (!this.kameas[kameaType]) {
            console.warn(`⚠️ Kamea não encontrado: ${kameaType}`);
            return;
        }

        this.selectedKamea = this.kameas[kameaType];
        console.log(`🔢 Kamea selecionado: ${this.selectedKamea.name}`);
        
        this.activateKamea();
        this.displayKamea();
    }

    /**
     * Ativar sistema de kamea
     */
    activateKamea() {
        if (!this.selectedKamea) return;

        this.isActive = true;
        this.powerLevel = 0;
        this.startKameaAnimation();
        
        // Notificar sistema principal
        if (window.quantumEngine) {
            window.quantumEngine.logEvent(`Kamea ${this.selectedKamea.planet} ativado`);
        }
        
        console.log(`🔢 Energia do Kamea ${this.selectedKamea.planet} ativada`);
    }

    /**
     * Desativar sistema de kamea
     */
    deactivateKamea() {
        this.isActive = false;
        this.selectedKamea = null;
        this.powerLevel = 0;
        
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
        
        this.hideKamea();
    }

    /**
     * Exibir kamea na visualização
     */
    displayKamea() {
        if (!this.selectedKamea) return;

        const kameaContainer = document.getElementById('kamea-container');
        const kameaGrid = document.getElementById('kamea-grid');
        
        if (!kameaContainer || !kameaGrid) return;

        // Configurar container
        kameaContainer.style.display = 'block';
        kameaContainer.style.borderColor = this.selectedKamea.color;
        kameaContainer.style.boxShadow = `0 0 15px ${this.selectedKamea.color}`;

        // Configurar grid
        const size = this.selectedKamea.size;
        kameaGrid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
        kameaGrid.innerHTML = '';

        // Preencher células
        this.selectedKamea.matrix.forEach((row, rowIndex) => {
            row.forEach((value, colIndex) => {
                const cell = document.createElement('div');
                cell.className = 'kamea-cell';
                cell.textContent = value;
                cell.style.color = this.selectedKamea.color;
                cell.dataset.row = rowIndex;
                cell.dataset.col = colIndex;
                cell.dataset.value = value;
                
                kameaGrid.appendChild(cell);
            });
        });

        console.log(`🔢 Kamea ${this.selectedKamea.planet} exibido (${size}x${size})`);
    }

    /**
     * Ocultar kamea
     */
    hideKamea() {
        const kameaContainer = document.getElementById('kamea-container');
        if (kameaContainer) {
            kameaContainer.style.display = 'none';
        }
    }

    /**
     * Animação do kamea
     */
    startKameaAnimation() {
        if (!this.isActive || !this.selectedKamea) return;

        const animate = () => {
            this.updateKameaPower();
            this.animateKameaCells();
            
            if (this.isActive) {
                this.animationFrame = requestAnimationFrame(animate);
            }
        };

        animate();
    }

    /**
     * Atualizar poder do kamea
     */
    updateKameaPower() {
        if (this.powerLevel < 100) {
            this.powerLevel += 0.5;
        }
        
        // Atualizar display do poder
        this.updatePowerDisplay();
    }

    /**
     * Animar células do kamea
     */
    animateKameaCells() {
        const cells = document.querySelectorAll('.kamea-cell');
        if (!cells.length) return;

        const time = Date.now() * 0.001;
        
        cells.forEach((cell, index) => {
            const value = parseInt(cell.dataset.value);
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            
            // Calcular intensidade baseada no valor e posição
            const intensity = (value / (this.selectedKamea.size * this.selectedKamea.size)) * 
                             (Math.sin(time + index * 0.1) * 0.5 + 0.5);
            
            // Aplicar brilho
            const brightness = 0.5 + intensity * 0.5;
            cell.style.filter = `brightness(${brightness})`;
            
            // Ocasionalmente pulsar células especiais
            if (Math.sin(time * 2 + value * 0.1) > 0.95) {
                cell.style.transform = 'scale(1.1)';
                cell.style.boxShadow = `0 0 10px ${this.selectedKamea.color}`;
            } else {
                cell.style.transform = 'scale(1)';
                cell.style.boxShadow = 'none';
            }
        });
    }

    /**
     * Atualizar display do poder
     */
    updatePowerDisplay() {
        // Atualizar no painel de status se disponível
        const powerDisplay = document.getElementById('kamea-power');
        if (powerDisplay && this.selectedKamea) {
            powerDisplay.textContent = `🔢 ${this.selectedKamea.planet}: ${Math.round(this.powerLevel)}%`;
        }
    }

    /**
     * Calcular assinatura numerológica do kamea
     */
    calculateKameaSignature(intention) {
        if (!this.selectedKamea) return null;

        // Converter intenção em números
        const intentionSum = intention.toLowerCase()
            .split('')
            .reduce((sum, char) => {
                const code = char.charCodeAt(0);
                return sum + (code >= 97 && code <= 122 ? code - 96 : 0);
            }, 0);

        // Combinar com número mágico do kamea
        const signature = (intentionSum * this.selectedKamea.number) % 1000000;
        
        return {
            kameaNumber: this.selectedKamea.number,
            intentionSum: intentionSum,
            signature: signature,
            planet: this.selectedKamea.planet,
            purpose: this.selectedKamea.purpose
        };
    }

    /**
     * Ativar poder do kamea para ritual
     */
    activateKameaPower(duration = 300000) { // 5 minutos padrão
        if (!this.selectedKamea) {
            console.warn('⚠️ Nenhum kamea selecionado para ativação');
            return;
        }

        console.log(`🔢 Ativando poder do Kamea de ${this.selectedKamea.planet} por ${duration/1000}s`);

        // Intensificar animação
        this.intensifyAnimation(true);

        // Criar campo de energia kamea
        this.createKameaField();

        // Desativar após duração
        setTimeout(() => {
            this.intensifyAnimation(false);
            console.log(`🔢 Poder do Kamea de ${this.selectedKamea.planet} normalizado`);
        }, duration);
    }

    /**
     * Intensificar animação
     */
    intensifyAnimation(intensify) {
        const kameaContainer = document.getElementById('kamea-container');
        if (!kameaContainer) return;

        if (intensify) {
            kameaContainer.style.filter = 'brightness(1.5) saturate(1.3)';
            kameaContainer.style.transform = 'scale(1.1)';
            kameaContainer.style.boxShadow = `0 0 30px ${this.selectedKamea.color}`;
        } else {
            kameaContainer.style.filter = 'brightness(1) saturate(1)';
            kameaContainer.style.transform = 'scale(1)';
            kameaContainer.style.boxShadow = `0 0 15px ${this.selectedKamea.color}`;
        }
    }

    /**
     * Criar campo de energia kamea
     */
    createKameaField() {
        if (!this.selectedKamea) return;

        const container = document.querySelector('.visualization-container');
        if (!container) return;

        // Criar partículas numerológicas
        for (let i = 0; i < this.selectedKamea.size * 2; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: absolute;
                    width: 25px;
                    height: 25px;
                    font-size: 14px;
                    font-weight: bold;
                    color: ${this.selectedKamea.color};
                    pointer-events: none;
                    z-index: 100;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    text-shadow: 0 0 10px ${this.selectedKamea.color};
                    animation: kamea-float 4s ease-in-out infinite;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                `;
                
                // Usar números do kamea
                const randomValue = this.selectedKamea.matrix
                    [Math.floor(Math.random() * this.selectedKamea.size)]
                    [Math.floor(Math.random() * this.selectedKamea.size)];
                
                particle.textContent = randomValue;
                particle.className = 'kamea-particle';
                
                container.appendChild(particle);
                
                // Remover após animação
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 4000);
            }, i * 300);
        }

        // Adicionar CSS da animação se não existir
        this.addKameaAnimationCSS();
    }

    /**
     * Adicionar CSS para animação kamea
     */
    addKameaAnimationCSS() {
        if (document.getElementById('kamea-animation-css')) return;

        const style = document.createElement('style');
        style.id = 'kamea-animation-css';
        style.textContent = `
            @keyframes kamea-float {
                0%, 100% { 
                    transform: translateY(0) rotate(0deg) scale(1);
                    opacity: 0.3;
                }
                25% { 
                    transform: translateY(-30px) rotate(90deg) scale(1.2);
                    opacity: 0.8;
                }
                50% { 
                    transform: translateY(-60px) rotate(180deg) scale(1.3);
                    opacity: 1;
                }
                75% { 
                    transform: translateY(-30px) rotate(270deg) scale(1.1);
                    opacity: 0.6;
                }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Obter correspondência kamea para manifestação
     */
    getKameaCorrespondence(manifestationMode) {
        const correspondences = {
            'abundancia': 'jupiter',
            'amor': 'venus',
            'protecao': 'saturn',
            'cura': 'sun',
            'intuicao': 'moon',
            'manifestacao': 'sun'
        };

        return correspondences[manifestationMode] || 'jupiter';
    }

    /**
     * Sugerir kamea automaticamente
     */
    suggestKamea(manifestationMode, intention) {
        const suggestedType = this.getKameaCorrespondence(manifestationMode);
        const suggested = this.kameas[suggestedType];

        if (suggested) {
            console.log(`🔢 Kamea sugerido: ${suggested.name} para ${manifestationMode}`);
            
            // Atualizar select se existir
            const kameaSelect = document.getElementById('kamea');
            if (kameaSelect) {
                kameaSelect.value = suggestedType;
                this.selectKamea(suggestedType);
            }
            
            return suggested;
        }

        return null;
    }

    /**
     * Obter informações do kamea atual
     */
    getCurrentKameaInfo() {
        if (!this.selectedKamea) return null;

        return {
            name: this.selectedKamea.name,
            planet: this.selectedKamea.planet,
            size: this.selectedKamea.size,
            purpose: this.selectedKamea.purpose,
            number: this.selectedKamea.number,
            color: this.selectedKamea.color,
            powerLevel: this.powerLevel,
            isActive: this.isActive
        };
    }

    /**
     * Gerar código kamea para o quantum code
     */
    generateKameaCode() {
        if (!this.selectedKamea) return '';

        // Combinar número mágico com poder atual
        const kameaNumber = this.selectedKamea.number;
        const powerFactor = Math.floor(this.powerLevel);
        
        const kameaCode = (kameaNumber * powerFactor) % 10000;
        
        return `K${this.selectedKamea.planet.charAt(0).toUpperCase()}-${kameaCode}`;
    }

    /**
     * Integração com sistema de manifestação
     */
    enhanceManifestationWithKamea(intention, quantumCode) {
        if (!this.selectedKamea) return intention;

        const kameaSignature = this.calculateKameaSignature(intention);
        const kameaBless = this.generateKameaBless(intention);
        
        const enhancedIntention = `${intention}\n\nEnergizado pelo ${this.selectedKamea.name}: ${this.selectedKamea.purpose}`;

        console.log(`🔢 Manifestação aprimorada com energia do Kamea de ${this.selectedKamea.planet}`);
        
        return {
            originalIntention: intention,
            enhancedIntention,
            kameaBless,
            kameaCode: this.generateKameaCode(),
            kameaSignature,
            kameaInfo: this.getCurrentKameaInfo()
        };
    }

    /**
     * Gerar benção kamea
     */
    generateKameaBless(intention) {
        if (!this.selectedKamea) return '';

        const blessings = {
            'saturn': `Que a disciplina e estrutura de Saturno fortaleçam sua manifestação com estabilidade duradoura.`,
            'jupiter': `Que a expansão e prosperidade de Júpiter multipliquem infinitamente sua abundância.`,
            'mars': `Que a força e coragem de Marte impulsionem sua manifestação com poder imparável.`,
            'sun': `Que o poder e liderança do Sol iluminem seu caminho para o sucesso absoluto.`,
            'venus': `Que o amor e harmonia de Vênus atraiam beleza e relacionamentos perfeitos.`,
            'mercury': `Que a agilidade e conhecimento de Mercúrio acelerem a materialização de seus desejos.`,
            'moon': `Que os ciclos e intuição da Lua guiem sua manifestação através dos mistérios ocultos.`
        };

        const planetKey = Object.keys(this.kameas).find(key => 
            this.kameas[key] === this.selectedKamea
        );

        return blessings[planetKey] || `Que os poderes planetários abençoem sua manifestação.`;
    }

    /**
     * Verificar alinhamentos planetários (simulado)
     */
    checkPlanetaryAlignment() {
        if (!this.selectedKamea) return null;

        // Simular alinhamento baseado na hora atual
        const now = new Date();
        const hourFactor = now.getHours() / 24;
        const dayFactor = now.getDay() / 7;
        
        // Cada planeta tem "horários" mais favoráveis
        const planetaryHours = {
            'saturn': [6, 13, 20], // 6h, 13h, 20h
            'jupiter': [1, 8, 15, 22], // 1h, 8h, 15h, 22h
            'mars': [2, 9, 16, 23], // 2h, 9h, 16h, 23h
            'sun': [7, 14, 21], // 7h, 14h, 21h
            'venus': [3, 10, 17], // 3h, 10h, 17h
            'mercury': [4, 11, 18], // 4h, 11h, 18h
            'moon': [5, 12, 19] // 5h, 12h, 19h
        };

        const planetKey = Object.keys(this.kameas).find(key => 
            this.kameas[key] === this.selectedKamea
        );

        const favorableHours = planetaryHours[planetKey] || [];
        const currentHour = now.getHours();
        const isAligned = favorableHours.includes(currentHour);
        
        return {
            planet: this.selectedKamea.planet,
            isAligned: isAligned,
            currentHour: currentHour,
            favorableHours: favorableHours,
            alignmentStrength: isAligned ? 100 : Math.max(20, 80 - Math.abs(currentHour - favorableHours[0]) * 10)
        };
    }

    /**
     * Atualizar display do kamea
     */
    updateKameaDisplay() {
        // Atualizar informações no painel de status
        if (this.selectedKamea) {
            const alignment = this.checkPlanetaryAlignment();
            console.log(`🔢 Alinhamento planetário: ${alignment.alignmentStrength}%`);
        }
    }

    /**
     * Sistema de diagnóstico
     */
    runDiagnostic() {
        return {
            kameaSystem: {
                active: this.isActive,
                selectedKamea: this.selectedKamea ? this.selectedKamea.name : null,
                powerLevel: this.powerLevel,
                alignment: this.checkPlanetaryAlignment()
            },
            availableKameas: Object.keys(this.kameas).length,
            timestamp: new Date().toISOString()
        };
    }
}

// Instância global do sistema de kameas
window.kameaSystem = new KameaSystem();