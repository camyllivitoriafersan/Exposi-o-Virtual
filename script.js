const words = {
    "Acarajé": "Bolinho de feijão-fradinho frito no azeite de dendê, típico da culinária baiana.",
    "Angu": "Prato feito de fubá de milho cozido, semelhante à polenta.",
    "Bobó": "Prato típico da culinária baiana, feito com camarão e purê de mandioca.",
    "Cural": "Doce de milho verde cozido com leite e açúcar.",
    "Dendê": "Óleo extraído do fruto da palmeira, muito usado na culinária baiana.",
    "Farofa": "Prato feito com farinha de mandioca ou de milho, geralmente misturada com outros ingredientes.",
    "Fubá": "Farinha fina de milho usada em diversas receitas.",
    "Jabá": "Carne-seca ou carne de sol, muito usada na culinária nordestina.",
    "Moqueca": "Prato de peixe ou frutos do mar cozidos com temperos e leite de coco.",
    "Quiabo": "Vegetal usado em diversos pratos, como o famoso frango com quiabo.",
    "Quitute": "Petisco ou iguaria saborosa.",
    "Vatapá": "Prato típico da culinária baiana, feito com pão, camarão, leite de coco e dendê.",
    "Xerém": "Prato feito com milho triturado e cozido.",
    "Axé": "Palavra de origem iorubá que significa 'energia, poder'.",
    "Bagunça": "Desordem, confusão.",
    "Bamba": "Pessoa habilidosa, mestre em algo.",
    "Banzé": "Confusão, tumulto.",
    "Banguela": "Pessoa sem dentes.",
    "Cachimbo": "Objeto usado para fumar tabaco.",
    "Cafuné": "Carinho feito na cabeça de alguém.",
    "Caçula": "O filho mais novo de uma família.",
    "Cafofo": "Casa pequena e simples.",
    "Cochilar": "Dormir por um curto período, tirar um cochilo.",
    "Curinga": "Carta de baralho que pode substituir qualquer outra, algo versátil.",
    "Dengo": "Carinho, mimo.",
    "Fuzuê": "Confusão, barulho.",
    "Macumba": "Ritual religioso de origem africana.",
    "Moleque": "Criança, garoto.",
    "Muamba": "Mercadoria contrabandeada.",
    "Muvuca": "Aglomeração de pessoas, confusão.",
    "Pagode": "Gênero musical brasileiro, derivado do samba.",
    "Pindaíba": "Situação de dificuldade financeira.",
    "Senzala": "Alojamento de escravos nas fazendas coloniais.",
    "Tangolomango": "Brincadeira ou confusão.",
    "Xingar": "Ofender com palavras.",
    "Xodó": "Algo ou alguém de que se gosta muito.",
    "Zarolho": "Pessoa que tem um olho torto ou vesgo.",
    "Zoeira": "Barulho, confusão.",
    "Batuque": "Ritmo musical e dança de origem africana.",
    "Berimbau": "Instrumento musical de corda, usado na capoeira.",
    "Calombo": "Inchaço, protuberância.",
    "Capoeira": "Arte marcial afro-brasileira que combina luta, dança e música.",
    "Cochicho": "Falar em voz baixa, sussurrar.",
    "Dengo": "Carinho, mimo.",
    "Marimbondo": "Inseto semelhante à vespa.",
    "Maxixe": "Fruto comestível e também um tipo de dança brasileira.",
    "Nhenhenhém": "Conversação prolongada e sem importância, reclamação.",
    "Quilombo": "Comunidade formada por escravos fugitivos no Brasil.",
    "Samba": "Gênero musical de raízes africanas, símbolo da cultura brasileira.",
    "Zumbi": "Líder do Quilombo dos Palmares, símbolo da resistência negra."
};

const wordCloudContainer = document.getElementById('word-cloud');
const definitionContainer = document.getElementById('definition');

// Função para criar a nuvem de palavras
function createWordCloud(words) {
    for (let word in words) {
        let span = document.createElement('span');
        span.className = 'word';
        span.textContent = word;
        span.onclick = () => showDefinition(word);
        wordCloudContainer.appendChild(span);
    }
}

// Função para mostrar o significado da palavra
function showDefinition(word) {
    definitionContainer.textContent = words[word];
}

// Inicializa a nuvem de palavras
createWordCloud(words);
