/**
 * ORACLE SYSTEM
 * Sistema de Consulta a Oráculos (Tarô, I Ching, Runas)
 * Versão 1.0
 */
class OracleSystem {
    constructor() {
        this.tarotDeck = this.initializeTarot();
        this.ichingHexagrams = this.initializeIChing();
        this.runes = this.initializeRunes();
        console.log('🃏 Sistema de Oráculos inicializado');
    }

    /**
     * Inicializa o baralho de Tarô (Arcanos Maiores)
     */
    initializeTarot() {
        return [
            { id: 0, name: 'O Louco', keywords: ['Novos começos', 'Espontaneidade', 'Fé', 'Viagem'], meaning: 'O início de uma jornada, inocência, potencial ilimitado.' },
            { id: 1, name: 'O Mago', keywords: ['Poder', 'Habilidade', 'Criatividade', 'Vontade'], meaning: 'Manifestação, recursofulness, poder pessoal.' },
            { id: 2, name: 'A Sacerdotisa', keywords: ['Intuição', 'Segredo', 'Inconsciente', 'Mistério'], meaning: 'Sabedoria interior, o desconhecido, o divino feminino.' },
            { id: 3, name: 'A Imperatriz', keywords: ['Fertilidade', 'Natureza', 'Criatividade', 'Abundância'], meaning: 'Maternidade, beleza, natureza, nutrição.' },
            { id: 4, name: 'O Imperador', keywords: ['Autoridade', 'Estrutura', 'Controle', 'Pai'], meaning: 'Ordem, estabilidade, liderança, poder secular.' },
            { id: 5, name: 'O Hierofante', keywords: ['Tradição', 'Conformidade', 'Moralidade', 'Espiritualidade'], meaning: 'Ensino espiritual, instituições, casamento.' },
            { id: 6, name: 'Os Amantes', keywords: ['Amor', 'Harmonia', 'Relacionamentos', 'Valores'], meaning: 'Escolhas, alinhamento, amor, beleza.' },
            { id: 7, name: 'A Carruagem', keywords: ['Vontade', 'Controle', 'Sucesso', 'Determinação'], meaning: 'Vitória, superação de obstáculos, foco.' },
            { id: 8, name: 'A Força', keywords: ['Coragem', 'Paciência', 'Influência', 'Comp paixão'], meaning: 'Força interior, coragem, persuasão suave.' },
            { id: 9, name: 'O Eremita', keywords: ['Introspecção', 'Sabedoria', 'Solidão', 'Orientação'], meaning: 'Busca interior, orientação, prudência.' },
            { id: 10, name: 'A Roda da Fortuna', keywords: ['Destino', 'Ciclos', 'Sorte', 'Mudança'], meaning: 'Karma, ciclos da vida, boa ou má sorte.' },
            { id: 11, name: 'A Justiça', keywords: ['Justiça', 'Verdade', 'Lei', 'Causa e Efeito'], meaning: 'Equilíbrio, honestidade, responsabilidade.' },
            { id: 12, name: 'O Enforcado', keywords: ['Perspectiva', 'Rendição', 'Espera', 'Sacrifício'], meaning: 'Nova perspectiva, pausa, entrega.' },
            { id: 13, name: 'A Morte', keywords: ['Transformação', 'Final', 'Transição', 'Renovação'], meaning: 'Fim de um ciclo, mudança profunda, renascimento.' },
            { id: 14, name: 'A Temperança', keywords: ['Moderação', 'Combinação', 'Paciência', 'Propósito'], meaning: 'Equilíbrio, alquimia, integração, propósito.' },
            { id: 15, name: 'O Diabo', keywords: ['Materialismo', 'Obsessão', 'Ilusão', 'Vícios'], meaning: 'Escravidão, materialismo, ignorância, paixão.' },
            { id: 16, name: 'A Torre', keywords: 'Revelação', 'Desastre', 'Libertação', 'Iluminação'], meaning: 'Colapso repentino, revelação, libertação.' },
            { id: 17, name: 'A Estrela', keywords: ['Esperança', 'Inspiração', 'Renovação', 'Fé'], meaning: 'Esperança, fé, propósito, renovação espiritual.' },
            { id: 18, name: 'A Lua', keywords: ['Ilusão', 'Medo', 'Inconsciente', 'Intuição'], meaning: 'Ilusão, medo, ansiedade, o inconsciente.' },
            { id: 19, name: 'O Sol', keywords: ['Sucesso', 'Alegria', 'Vitalidade', 'Clareza'], meaning: 'Sucesso, alegria, energia, clareza, realização.' },
            { id: 20, name: 'O Julgamento', keywords: ['Renascimento', 'Absolvição', 'Chamado', 'Decisão'], meaning: 'Renascimento, despertar, decisões de vida.' },
            { id: 21, name: 'O Mundo', keywords: ['Conclusão', 'Integração', 'Viagem', 'Realização'], meaning: 'Conclusão, integração, realização, viagem.' }
        ];
    }

    /**
     * Inicializa os hexagramas do I Ching
     */
    initializeIChing() {
        return [
            { number: 1, name: 'Ch’ien - O Criativo', judgment: 'O criativo trabalha sublime sucesso, perseverança é favorável.' },
            { number: 2, name: 'K’un - O Receptivo', judgment: 'O receptivo traz sublime sucesso. Favorável por perseverar. Se o companheiro é encontrado, não há culpa.' },
            { number: 3, name: 'Chun - Dificuldade Inicial', judgment: 'Dificuldade inicial. Supremo sucesso, perseverança favorável. Nada deve ser empreendido. É favorável estabelecer ajudantes.' },
            { number: 4, name: 'Mêng - A Insensatez Juvenil', judgment: 'A insensatez juvenil tem sucesso. Não é eu que procuro o jovem insensato; o jovem insensato me procura.' },
            { number: 5, name: 'Hsü - A Espera', judgment: 'A espera. Se você for sincero, terá luz e sucesso. Perseverança traz boa fortuna. É favorável atravessar a grande água.' },
            { number: 6, name: 'Sung - Conflito', judgment: 'Conflito. Você se envolve em um conflito desfavorável. Deixe-o ir, vá embora, abaixe a cabeça e evite.' },
            // ... (Adicionar mais hexagramas conforme necessário)
            { number: 64, name: 'Wei Chi - Antes da Conclusão', judgment: 'Antes da conclusão. Sucesso. Mas se a pequena raposa, quase depois de ter atravessado a água, fica molhada na cauda, não há nada favorável.' }
        ];
    }

    /**
     * Inicializa as Runas (Futhark Antigo)
     */
    initializeRunes() {
        return [
            { symbol: 'ᚠ', name: 'Fehu', meaning: 'Riqueza, gado, prosperidade móvel.' },
            { symbol: 'ᚢ', name: 'Uruz', meaning: 'Força, saúde, vitalidade, energia primordial.' },
            { symbol: 'ᚦ', name: 'Thurisaz', meaning: 'Gigante, defesa, conflito, catalisador.' },
            { symbol: 'ᚨ', name: 'Ansuz', meaning: 'Deus, comunicação, sabedoria, inspiração.' },
            { symbol: 'ᚱ', name: 'Raido', meaning: 'Viagem, movimento, ritmo, destino.' },
            { symbol: 'ᚲ', name: 'Kenaz', meaning: 'Tocha, conhecimento, criatividade, transformação.' },
            { symbol: 'ᚷ', name: 'Gebo', meaning: 'Presente, parceria, troca, equilíbrio.' },
            { symbol: 'ᚹ', name: 'Wunjo', meaning: 'Alegria, prazer, harmonia, realização.' },
            // ... (Adicionar mais runas conforme necessário)
            { symbol: 'ᛟ', name: 'Othala', meaning: 'Herança, propriedade ancestral, lar, tradição.' }
        ];
    }

    /**
     * Realiza uma leitura de oráculo com base no tipo e na intenção
     */
    async getReading(oracleType, userIntent) {
        let reading = {
            type: oracleType,
            timestamp: new Date().toISOString(),
            cards: [],
            hexagrams: [],
            drawnRunes: [],
            interpretation: '',
            advice: ''
        };

        switch (oracleType) {
            case 'tarot':
                // Sorteia 3 cartas
                for (let i = 0; i < 3; i++) {
                    const randomIndex = Math.floor(Math.random() * this.tarotDeck.length);
                    reading.cards.push(this.tarotDeck[randomIndex]);
                }
                reading.interpretation = this.interpretTarotReading(reading.cards, userIntent);
                reading.advice = `Meditação sobre as cartas: ${reading.cards.map(c => c.name).join(', ')}.`;
                break;

            case 'iching':
                // Sorteia 1 hexagrama
                const randomHexIndex = Math.floor(Math.random() * this.ichingHexagrams.length);
                reading.hexagrams.push(this.ichingHexagrams[randomHexIndex]);
                reading.interpretation = this.interpretIChingReading(reading.hexagrams[0], userIntent);
                reading.advice = `Contemple o significado de ${reading.hexagrams[0].name}.`;
                break;

            case 'runes':
                // Sorteia 3 runas
                for (let i = 0; i < 3; i++) {
                    const randomRuneIndex = Math.floor(Math.random() * this.runes.length);
                    reading.drawnRunes.push(this.runes[randomRuneIndex]);
                }
                reading.interpretation = this.interpretRuneReading(reading.drawnRunes, userIntent);
                reading.advice = `Meditação sobre as runas: ${reading.drawnRunes.map(r => r.symbol + ' ' + r.name).join(', ')}.`;
                break;

            default:
                reading.interpretation = 'Oráculo desconhecido.';
        }

        console.log(`🃏 Leitura de ${oracleType.toUpperCase()} realizada:`, reading);
        return reading;
    }

    /**
     * Interpreta uma leitura de Tarô
     */
    interpretTarotReading(cards, userIntent) {
        const themes = cards.map(card => card.keywords.join(', ')).join('; ');
        return `A leitura do Tarô indica temas de ${themes} em relação à sua intenção "${userIntent}". A carta mais significativa é ${cards[0].name}: ${cards[0].meaning}.`;
    }

    /**
     * Interpreta uma leitura do I Ching
     */
    interpretIChingReading(hexagram, userIntent) {
        return `O I Ching responde à sua intenção "${userIntent}" com o hexagrama ${hexagram.number}: ${hexagram.name}. Sentença: ${hexagram.judgment}. Medite sobre esta sabedoria ancestral.`;
    }

    /**
     * Interpreta uma leitura de Runas
     */
    interpretRuneReading(runes, userIntent) {
        const meanings = runes.map(rune => rune.meaning).join('. ');
        return `As runas lançadas para "${userIntent}" revelam: ${meanings} A runa central, ${runes[1].symbol} ${runes[1].name}, oferece a chave para sua jornada.`;
    }
}

// Instância global
window.oracleSystem = new OracleSystem();