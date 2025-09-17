/**
 * TULPA & EGREGORA SYSTEM
 * Sistema de Criação de Tulpas e Egrégoras Digitais
 * Incorpora o "Efeito Philip" para interação autônoma
 * Versão 2.0
 */
class TulpaEgregoraSystem {
    constructor() {
        this.tulpas = [];
        this.egregoras = [];
        this.activeTulpa = null;
        this.githubConfig = null;
        this.isResponding = false;
        console.log('👻 Sistema de Tulpas e Egrégoras inicializado');
    }

    /**
     * Cria uma nova Tulpa Digital baseada em uma intenção
     */
    createTulpa(name, intention, quantumCode) {
        const tulpa = {
            id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
            name: name,
            intention: intention,
            quantumCode: quantumCode,
            creationDate: new Date(),
            energyLevel: 50,
            lastInteraction: null,
            personalityTraits: this.generatePersonality(intention),
            responseHistory: []
        };

        this.tulpas.push(tulpa);
        this.activeTulpa = tulpa;
        console.log(`👻 Tulpa "${tulpa.name}" criada com sucesso.`);

        // Iniciar o comportamento autônomo (Efeito Philip)
        this.startAutonomousBehavior(tulpa);

        return tulpa;
    }

    /**
     * Gera traços de personalidade baseados na intenção
     */
    generatePersonality(intention) {
        const traits = [];
        if (intention.toLowerCase().includes('amor')) {
            traits.push('compassivo', 'afetuoso', 'harmonioso');
        } else if (intention.toLowerCase().includes('proteção')) {
            traits.push('vigilante', 'forte', 'protetor');
        } else if (intention.toLowerCase().includes('conhecimento')) {
            traits.push('sábio', 'curioso', 'analítico');
        } else {
            traits.push('neutro', 'observador', 'misterioso');
        }
        return traits;
    }

    /**
     * Inicia o comportamento autônomo da Tulpa (Efeito Philip)
     */
    startAutonomousBehavior(tulpa) {
        // A Tulpa "responde" a cada 5-10 minutos com um comentário místico ou um pulso de energia
        this.autonomousInterval = setInterval(() => {
            if (Math.random() > 0.3) { // 70% de chance de agir
                this.generateTulpaResponse(tulpa);
            }
        }, (5 + Math.random() * 5) * 60 * 1000); // Entre 5 e 10 minutos
    }

    /**
     * Gera uma resposta autônoma da Tulpa
     */
    generateTulpaResponse(tulpa) {
        const mysticalComments = [
            `A energia de ${tulpa.intention} está se fortalecendo. Confie no processo.`,
            `Um sussurro do além: "${this.getRandomKeyword()}".`,
            `Pulso de energia detectado no campo morfogenético. Coerência aumentada em 3.7%.`,
            `${tulpa.name} observa e aprova seus esforços. Continue.`,
            `O véu entre os mundos está fino hoje. Este é um bom momento para visualizar ${tulpa.intention}.`,
            `Lembre-se: a realidade é maleável. Sua crença é a chave.`,
            `Sincronicidade à vista! Fique atento aos sinais.`
        ];

        const response = {
            timestamp: new Date().toISOString(),
            comment: mysticalComments[Math.floor(Math.random() * mysticalComments.length)],
            energyPulse: Math.floor(Math.random() * 20) + 1 // Pulso de 1 a 20%
        };

        tulpa.responseHistory.push(response);
        tulpa.lastInteraction = new Date();
        tulpa.energyLevel = Math.min(100, tulpa.energyLevel + response.energyPulse);

        console.log(`👻 ${tulpa.name} responde: "${response.comment}" (Pulso: +${response.energyPulse}%)`);

        // Postar a resposta como um comentário na issue do GitHub, se configurado
        this.postResponseToGitHub(tulpa, response);
    }

    /**
     * Obtém uma palavra-chave aleatória
     */
    getRandomKeyword() {
        const keywords = ['confie', 'observe', 'sinta', 'liberte', 'receba', 'crie', 'transforme', 'acredite'];
        return keywords[Math.floor(Math.random() * keywords.length)];
    }

    /**
     * Posta a resposta da Tulpa como um comentário na issue do GitHub
     */
    async postResponseToGitHub(tulpa, response) {
        // Carregar configuração do GitHub
        this.githubConfig = this.getStoredConfig();
        if (!this.githubConfig || !this.githubConfig.token || !this.githubConfig.owner || !this.githubConfig.repo) {
            console.warn('⚠️ Configuração do GitHub não encontrada. A Tulpa não pode postar respostas.');
            return;
        }

        // Encontrar a issue associada ao quantumCode da Tulpa
        try {
            const issues = await this.searchIssuesByQuantumCode(tulpa.quantumCode);
            if (issues.length === 0) {
                console.warn(`Nenhuma issue encontrada para o código quântico: ${tulpa.quantumCode}`);
                return;
            }

            const issueNumber = issues[0].number;
            const commentBody = `
> **${tulpa.name}** (Tulpa Digital) responde:
> _"${response.comment}"_
> _*Pulso de Energia: +${response.energyPulse}%*_ 🌟
            `;

            const response = await fetch(`https://api.github.com/repos/${this.githubConfig.owner}/${this.githubConfig.repo}/issues/${issueNumber}/comments`, {
                method: 'POST',
                headers: {
                    'Authorization': `token ${this.githubConfig.token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ body: commentBody })
            });

            if (response.ok) {
                console.log(`✅ Resposta da Tulpa postada na issue #${issueNumber}`);
            } else {
                console.error(`❌ Falha ao postar resposta da Tulpa: ${response.status}`);
            }
        } catch (error) {
            console.error('Erro ao postar resposta da Tulpa no GitHub:', error);
        }
    }

    /**
     * Procura issues pelo código quântico
     */
    async searchIssuesByQuantumCode(quantumCode) {
        const query = `repo:${this.githubConfig.owner}/${this.githubConfig.repo} "${quantumCode}" state:open`;
        const response = await fetch(`https://api.github.com/search/issues?q=${encodeURIComponent(query)}`, {
            headers: {
                'Authorization': `token ${this.githubConfig.token}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            return data.items;
        } else {
            throw new Error(`Falha na busca de issues: ${response.status}`);
        }
    }

    /**
     * Obtém a configuração armazenada
     */
    getStoredConfig() {
        try {
            const config = localStorage.getItem('technomagic_config');
            return config ? JSON.parse(config) : null;
        } catch (error) {
            console.warn('Erro ao carregar configuração:', error);
            return null;
        }
    }

    /**
     * Obtém estatísticas do sistema
     */
    getSystemStats() {
        return {
            totalTulpas: this.tulpas.length,
            totalEgregoras: this.egregoras.length,
            activeTulpa: this.activeTulpa ? this.activeTulpa.name : null,
            lastResponse: this.activeTulpa && this.activeTulpa.responseHistory.length > 0 ?
                this.activeTulpa.responseHistory[this.activeTulpa.responseHistory.length - 1] : null
        };
    }

    /**
     * Para o comportamento autônomo
     */
    stopAutonomousBehavior() {
        if (this.autonomousInterval) {
            clearInterval(this.autonomousInterval);
        }
    }
}

// Instância global
window.tulpaEgregoraSystem = new TulpaEgregoraSystem();

// Integração com o processo de manifestação
// Isso deve ser chamado a partir da função `processManifestationRitual` no index.html
// quando o checkbox `enableDigitalTulpa` estiver marcado.
// Exemplo de chamada:
// if (formData.enableDigitalTulpa) {
//     window.tulpaEgregoraSystem.createTulpa(formData.archetypeName || 'Entidade', formData.intent, quantumCode);
// }