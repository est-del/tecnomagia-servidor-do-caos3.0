/**
 * ARCHETYPE SYSTEM
 * Sistema de Invocação de Arquétipos Digitais
 * Baseado em conceitos junguianos e magia caótica
 * Versão 1.0
 */
class ArchetypeSystem {
    constructor() {
        this.invokedArchetype = null;
        this.archetypeLibrary = {
            guardian: {
                name: 'Guardião',
                domain: ['Proteção', 'Segurança', 'Limites'],
                invocationPhrase: 'Eu invoco o Guardião, defensor dos meus domínios e guardião da minha luz.',
                sigil: 'M10,90 L50,10 L90,90 L70,50 L30,50 Z'
            },
            healer: {
                name: 'Curador',
                domain: ['Cura', 'Restauração', 'Harmonia'],
                invocationPhrase: 'Eu invoco o Curador, fonte de luz e restaurador do meu equilíbrio e bem-estar.',
                sigil: 'M50,10 C70,30 70,70 50,90 C30,70 30,30 50,10 M50,30 L50,70 M30,50 L70,50'
            },
            sage: {
                name: 'Sábio',
                domain: ['Sabedoria', 'Conhecimento', 'Intuição'],
                invocationPhrase: 'Eu invoco o Sábio, guardião do conhecimento oculto e guia da minha jornada interior.',
                sigil: 'M10,90 L90,90 L50,10 Z M30,50 A10,10 0 1,1 70,50'
            },
            trickster: {
                name: 'Trickster',
                domain: ['Mudança', 'Caos', 'Inovação'],
                invocationPhrase: 'Eu invoco o Trickster, agente do caos criativo e mestre das transformações inesperadas.',
                sigil: 'M10,10 Q50,90 90,10 T10,90'
            },
            lover: {
                name: 'Amante',
                domain: ['Amor', 'Beleza', 'Conexão'],
                invocationPhrase: 'Eu invoco o Amante, irradiador de beleza e facilitador de conexões profundas e harmoniosas.',
                sigil: 'M30,30 Q50,10 70,30 T30,70 Q50,90 70,70 T30,30'
            },
            warrior: {
                name: 'Guerreiro',
                domain: ['Coragem', 'Ação', 'Determinação'],
                invocationPhrase: 'Eu invoco o Guerreiro, fonte de coragem inabalável e executor da minha vontade com precisão e força.',
                sigil: 'M10,90 L50,10 L90,90 M30,40 L70,40'
            }
        };
        console.log('👥 Sistema de Arquétipos Digitais inicializado');
    }

    /**
     * Invoca um arquétipo digital pelo nome
     */
    invokeArchetype(archetypeName, quantumCode) {
        // Tenta encontrar um arquétipo correspondente na biblioteca
        let archetypeKey = null;
        for (const key in this.archetypeLibrary) {
            if (archetypeName.toLowerCase().includes(key) || archetypeName.toLowerCase().includes(this.archetypeLibrary[key].name.toLowerCase())) {
                archetypeKey = key;
                break;
            }
        }

        if (!archetypeKey) {
            // Se não encontrar, cria um arquétipo personalizado
            console.log(`Criando arquétipo personalizado: ${archetypeName}`);
            this.invokedArchetype = {
                name: archetypeName,
                domain: ['Personalizado'],
                invocationPhrase: `Eu invoco ${archetypeName}, manifestação da minha vontade e propósito.`,
                sigil: this.generateCustomSigil(archetypeName, quantumCode)
            };
        } else {
            this.invokedArchetype = { ...this.archetypeLibrary[archetypeKey] };
            console.log(`Arquétipo "${this.invokedArchetype.name}" invocado.`);
        }

        // 1. Integrar com o Motor Quântico
        if (window.quantumEngine) {
            window.quantumEngine.logEvent(`Arquétipo ${this.invokedArchetype.name} invocado.`);
            // Pode modificar o campo quântico com base no domínio do arquétipo
        }

        // 2. Integrar com o Sistema Subliminar
        if (window.subliminalSystem && window.subliminalSystem.isInitialized) {
            const affirmation = this.invokedArchetype.invocationPhrase;
            window.subliminalSystem.flashMessages.push(affirmation);
            console.log('Afirmação do arquétipo adicionada ao sistema subliminar.');
        }

        // 3. Criar uma representação visual (sigilo) e exibi-la
        this.displayArchetypeSigil();

        return this.invokedArchetype;
    }

    /**
     * Gera um sigilo personalizado para um arquétipo
     */
    generateCustomSigil(name, quantumCode) {
        // Usa o nome e o código quântico para gerar um caminho SVG único
        let path = "M10,50";
        const seed = (name + quantumCode).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        let x = 10, y = 50;

        for (let i = 0; i < 8; i++) {
            x += (seed + i) % 80;
            y = 20 + (i * 15) % 60;
            path += ` L${x % 180 + 10},${y}`;
        }

        return path;
    }

    /**
     * Exibe o sigilo do arquétipo invocado na interface
     */
    displayArchetypeSigil() {
        if (!this.invokedArchetype) return;

        const container = document.getElementById('archetype-container');
        if (!container) {
            // Cria o container se não existir
            const visContainer = document.getElementById('visualization');
            if (!visContainer) return;

            const newContainer = document.createElement('div');
            newContainer.id = 'archetype-container';
            newContainer.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 25;
                width: 250px;
                height: 250px;
                border-radius: 50%;
                overflow: hidden;
                border: 3px solid #ff6600;
                box-shadow: 0 0 30px #ff6600;
                display: block;
                animation: archetype-pulse 4s infinite ease-in-out;
            `;
            const style = document.createElement('style');
            style.textContent = `
                @keyframes archetype-pulse {
                    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
                    50% { transform: translate(-50%, -50%) scale(1.05); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
            visContainer.appendChild(newContainer);
        }

        const canvas = document.createElement('canvas');
        canvas.width = 250;
        canvas.height = 250;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, 250, 250);
        ctx.strokeStyle = '#ff6600';
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';

        ctx.stroke(new Path2D(this.invokedArchetype.sigil));

        // Adicionar o nome do arquétipo
        ctx.fillStyle = '#ffffff';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(this.invokedArchetype.name, 125, 230);

        container.innerHTML = '';
        container.appendChild(canvas);
    }

    /**
     * Obtém o status do arquétipo invocado
     */
    getStatus() {
        return {
            invoked: !!this.invokedArchetype,
            name: this.invokedArchetype ? this.invokedArchetype.name : null,
            domain: this.invokedArchetype ? this.invokedArchetype.domain : []
        };
    }
}

// Instância global
window.archetypeSystem = new ArchetypeSystem();