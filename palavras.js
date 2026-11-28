/* Banco de palavras do Impostor — joguemos.com.br
   Regra de cada par: mesma categoria, coisas DIFERENTES de verdade (nada de sinônimos),
   com algo em comum para o impostor conseguir blefar, e conhecidas por qualquer brasileiro. */
'use strict';
var THEMES = [
{ id:'comidas', name:'Comidas', emoji:'🍔', pairs:[
  ["Pizza","Hambúrguer"],["Coxinha","Pastel"],["Pão de queijo","Pão francês"],["Feijoada","Churrasco"],
  ["Lasanha","Macarrão"],["Sushi","Yakisoba"],["Tapioca","Cuscuz"],["Cachorro-quente","Misto quente"],
  ["Omelete","Panqueca"],["Batata frita","Pipoca"],["Esfiha","Quibe"],["Salada","Sopa"],
  ["Bife","Frango assado"],["Peixe frito","Camarão"],["Farofa","Vinagrete"],["Arroz","Feijão"],
  ["Miojo","Lasanha congelada"],["Strogonoff","Galinhada"],["Escondidinho","Purê de batata"],["Ketchup","Maionese"],
  ["Queijo","Presunto"],["Bacon","Linguiça"],["Nuggets","Salsicha"],["Baião de dois","Feijão tropeiro"],
  ["Picanha","Costela"],["Mortadela","Salame"],["Requeijão","Manteiga"],["Acarajé","Empada"],
  ["Pamonha","Milho cozido"],["Torrada","Biscoito de polvilho"]
]},
{ id:'doces', name:'Doces', emoji:'🍫', pairs:[
  ["Brigadeiro","Beijinho"],["Pudim","Gelatina"],["Sorvete","Açaí"],["Bolo de chocolate","Torta de limão"],
  ["Paçoca","Pé de moleque"],["Chocolate","Chiclete"],["Pirulito","Algodão doce"],["Churros","Sonho"],
  ["Donut","Cupcake"],["Brownie","Cookie"],["Goiabada","Doce de leite"],["Cocada","Quindim"],
  ["Panetone","Ovo de Páscoa"],["Pipoca doce","Maçã do amor"],["Waffle","Crepe"],["Cheesecake","Pavê"],
  ["Nutella","Leite condensado"],["Mousse","Petit gâteau"],["Bala de goma","Jujuba"],["Chantilly","Granulado"]
]},
{ id:'bebidas', name:'Bebidas', emoji:'🥤', pairs:[
  ["Café","Chá"],["Cerveja","Vinho"],["Coca-Cola","Guaraná"],["Suco de laranja","Limonada"],
  ["Água de coco","Caldo de cana"],["Achocolatado","Iogurte"],["Caipirinha","Quentão"],["Energético","Isotônico"],
  ["Milk-shake","Vitamina de banana"],["Chimarrão","Chá gelado"],["Água com gás","Refrigerante"],["Espumante","Whisky"],
  ["Vodka","Cachaça"],["Cappuccino","Chocolate quente"]
]},
{ id:'frutas', name:'Frutas e Verduras', emoji:'🍓', pairs:[
  ["Banana","Maçã"],["Morango","Cereja"],["Melancia","Melão"],["Laranja","Limão"],
  ["Abacaxi","Manga"],["Uva","Jabuticaba"],["Coco","Abacate"],["Mamão","Goiaba"],
  ["Maracujá","Kiwi"],["Pera","Pêssego"],["Caju","Acerola"],["Cenoura","Beterraba"],
  ["Tomate","Pimentão"],["Alface","Couve"],["Batata","Mandioca"],["Cebola","Alho"],
  ["Milho","Ervilha"],["Abóbora","Chuchu"],["Pepino","Abobrinha"],["Brócolis","Couve-flor"],
  ["Pimenta","Gengibre"],["Jaca","Pitaya"]
]},
{ id:'animais', name:'Animais', emoji:'🦁', pairs:[
  ["Cachorro","Gato"],["Leão","Tigre"],["Elefante","Girafa"],["Cavalo","Zebra"],
  ["Vaca","Porco"],["Galinha","Pato"],["Tubarão","Golfinho"],["Baleia","Polvo"],
  ["Sapo","Tartaruga"],["Cobra","Jacaré"],["Macaco","Bicho-preguiça"],["Urso","Panda"],
  ["Coruja","Morcego"],["Papagaio","Tucano"],["Abelha","Borboleta"],["Formiga","Barata"],
  ["Aranha","Escorpião"],["Mosquito","Mosca"],["Coelho","Hamster"],["Ovelha","Cabra"],
  ["Capivara","Tamanduá"],["Onça","Lobo"],["Camelo","Canguru"],["Pinguim","Foca"],
  ["Minhoca","Lagarta"],["Galo","Peru"],["Rato","Esquilo"],["Caranguejo","Lagosta"],
  ["Águia","Urubu"],["Joaninha","Vaga-lume"]
]},
{ id:'profissoes', name:'Profissões', emoji:'💼', pairs:[
  ["Médico","Dentista"],["Bombeiro","Policial"],["Piloto de avião","Motorista de ônibus"],["Padeiro","Açougueiro"],
  ["Cabeleireiro","Manicure"],["Garçom","Cozinheiro"],["Jogador de futebol","Técnico"],["Pedreiro","Pintor de parede"],
  ["Eletricista","Encanador"],["Advogado","Juiz"],["Veterinário","Pediatra"],["Enfermeiro","Farmacêutico"],
  ["Ator","Cantor"],["Youtuber","Jornalista"],["Fotógrafo","Desenhista"],["Astronauta","Mergulhador"],
  ["Carteiro","Entregador de app"],["Mágico","Palhaço"],["Agricultor","Pescador"],["Arquiteto","Engenheiro"],
  ["Caixa de supermercado","Frentista"],["Detetive","Espião"],["Salva-vidas","Surfista"],["Programador","Designer"],
  ["Barbeiro","Tatuador"],["Professor","Bibliotecário"]
]},
{ id:'lugares', name:'Lugares', emoji:'📍', pairs:[
  ["Praia","Piscina"],["Cinema","Teatro"],["Escola","Biblioteca"],["Hospital","Farmácia"],
  ["Shopping","Feira"],["Supermercado","Padaria"],["Academia","Parque"],["Aeroporto","Rodoviária"],
  ["Zoológico","Fazenda"],["Restaurante","Bar"],["Banco","Correios"],["Hotel","Acampamento"],
  ["Estádio","Autódromo"],["Parque de diversões","Circo"],["Museu","Aquário"],["Delegacia","Tribunal"],
  ["Posto de gasolina","Lava-jato"],["Sorveteria","Pizzaria"],["Banheiro","Cozinha"],["Quarto","Sala"],
  ["Elevador","Escada rolante"],["Igreja","Salão de festas"]
]},
{ id:'mundo', name:'Cidades e Países', emoji:'🌍', pairs:[
  ["Brasil","Argentina"],["Portugal","Espanha"],["Estados Unidos","Canadá"],["Japão","China"],
  ["França","Itália"],["Alemanha","Inglaterra"],["México","Egito"],["Rio de Janeiro","São Paulo"],
  ["Salvador","Recife"],["Paris","Londres"],["Nova York","Las Vegas"],["Cristo Redentor","Estátua da Liberdade"],
  ["Torre Eiffel","Big Ben"],["Pirâmides do Egito","Muralha da China"],["Amazônia","Pantanal"],["Fernando de Noronha","Gramado"],
  ["Foz do Iguaçu","Lençóis Maranhenses"],["Polo Norte","Deserto do Saara"],["Havaí","Alasca"],["Disney","Hollywood"]
]},
{ id:'esportes', name:'Esportes', emoji:'⚽', pairs:[
  ["Futebol","Vôlei"],["Basquete","Handebol"],["Natação","Surfe"],["Tênis","Pingue-pongue"],
  ["Boxe","Judô"],["Corrida","Ciclismo"],["Skate","Patins"],["Golfe","Sinuca"],
  ["Fórmula 1","Motocross"],["Yoga","Musculação"],["Paraquedismo","Bungee jump"],["Pescaria","Acampar"],
  ["Goleiro","Juiz de futebol"],["Pênalti","Escanteio"],["Copa do Mundo","Olimpíadas"],["Capoeira","Jiu-jitsu"],
  ["Ginástica","Balé"],["Boliche","Dardos"],["Mergulho","Rafting"],["Medalha","Troféu"]
]},
{ id:'casa', name:'Objetos da Casa', emoji:'🏠', pairs:[
  ["Geladeira","Micro-ondas"],["Sofá","Cama"],["Televisão","Projetor"],["Ventilador","Ar-condicionado"],
  ["Panela de pressão","Liquidificador"],["Garfo","Faca"],["Copo","Garrafa"],["Vassoura","Aspirador de pó"],
  ["Toalha","Lençol"],["Travesseiro","Cobertor"],["Escova de dentes","Pente"],["Espelho","Janela"],
  ["Chave","Controle remoto"],["Lâmpada","Vela"],["Relógio de parede","Calendário"],["Guarda-chuva","Leque"],
  ["Tesoura","Grampeador"],["Caneta","Lápis"],["Mesa","Cadeira"],["Banheira","Chuveiro"],
  ["Máquina de lavar","Ferro de passar"],["Cortina","Tapete"],["Abajur","Lanterna"],["Sabonete","Shampoo"],
  ["Papel higiênico","Guardanapo"],["Fogão","Churrasqueira"],["Despertador","Campainha"]
]},
{ id:'roupas', name:'Roupas e Acessórios', emoji:'👕', pairs:[
  ["Sapato social","Chinelo"],["Camiseta","Camisa social"],["Calça jeans","Bermuda"],["Vestido","Saia"],
  ["Boné","Touca"],["Óculos de sol","Protetor solar"],["Biquíni","Sunga"],["Pijama","Roupão"],
  ["Gravata","Cachecol"],["Bota","Sandália"],["Meia","Luva"],["Brinco","Colar"],
  ["Anel","Pulseira"],["Cinto","Suspensório"],["Jaqueta de couro","Capa de chuva"],["Uniforme escolar","Terno"],
  ["Fantasia de carnaval","Roupa de festa junina"],["Perfume","Desodorante"],["Batom","Rímel"],["Bolsa","Carteira"],
  ["Mochila","Mala de viagem"],["Relógio","Óculos de grau"]
]},
{ id:'tech', name:'Tecnologia e Apps', emoji:'📱', pairs:[
  ["WhatsApp","Instagram"],["TikTok","YouTube"],["Netflix","Spotify"],["Celular","Notebook"],
  ["PlayStation","Nintendo"],["Uber","iFood"],["Google","ChatGPT"],["Fone de ouvido","Caixa de som"],
  ["Mouse","Teclado"],["Wi-Fi","Bluetooth"],["Carregador","Pen drive"],["Selfie","Print"],
  ["Emoji","Figurinha"],["Pix","Cartão de crédito"],["Minecraft","Free Fire"],["Fortnite","FIFA"],
  ["Drone","Câmera"],["Mercado Livre","Shopee"],["Stories","Live"],["Robô","Inteligência artificial"],
  ["Senha","Impressão digital"],["Mario","Sonic"]
]},
{ id:'telas', name:'Filmes e Desenhos', emoji:'🎬', pairs:[
  ["Harry Potter","Senhor dos Anéis"],["Star Wars","Avatar"],["Homem-Aranha","Batman"],["Superman","Mulher-Maravilha"],
  ["Frozen","Moana"],["Toy Story","Carros"],["Shrek","Madagascar"],["Bob Esponja","Pica-Pau"],
  ["Chaves","Turma da Mônica"],["Pokémon","Dragon Ball"],["Naruto","One Piece"],["Simpsons","Scooby-Doo"],
  ["Titanic","Rei Leão"],["Stranger Things","Round 6"],["La Casa de Papel","Breaking Bad"],["BBB","A Fazenda"],
  ["Minions","Smurfs"],["Vingadores","Liga da Justiça"],["Tom e Jerry","Pernalonga"],["Branca de Neve","Cinderela"],
  ["Novela","Desenho animado"]
]},
{ id:'musica', name:'Música', emoji:'🎵', pairs:[
  ["Funk","Sertanejo"],["Rock","Rap"],["Forró","Axé"],["Reggae","Música eletrônica"],
  ["K-pop","Pagode"],["Violão","Guitarra"],["Piano","Violino"],["Bateria","Pandeiro"],
  ["Flauta","Saxofone"],["Sanfona","Berimbau"],["Karaokê","Festival de música"],["DJ","Maestro"],
  ["Microfone","Megafone"],["Banda","Orquestra"],["Hino Nacional","Parabéns pra você"],["Gospel","MPB"],
  ["Rádio","Disco de vinil"]
]},
{ id:'transportes', name:'Transportes', emoji:'🚗', pairs:[
  ["Avião","Helicóptero"],["Navio","Submarino"],["Carro","Moto"],["Ônibus","Metrô"],
  ["Bicicleta","Patinete"],["Trem","Caminhão"],["Ambulância","Viatura de polícia"],["Foguete","Balão"],
  ["Jet ski","Lancha"],["Trator","Escavadeira"],["Canoa","Prancha de surfe"],["Teleférico","Montanha-russa"],
  ["Carroça","Carrinho de supermercado"],["Caminhão de bombeiro","Caminhão de lixo"],["Táxi","Mototáxi"],["Disco voador","Paraquedas"]
]},
{ id:'natureza', name:'Natureza e Clima', emoji:'🌿', pairs:[
  ["Sol","Lua"],["Chuva","Neve"],["Mar","Rio"],["Montanha","Vulcão"],
  ["Floresta","Deserto"],["Cachoeira","Lago"],["Trovão","Arco-íris"],["Estrela","Planeta"],
  ["Verão","Inverno"],["Tornado","Terremoto"],["Caverna","Ilha"],["Rosa","Girassol"],
  ["Cacto","Coqueiro"],["Eclipse","Cometa"],["Areia","Lama"],["Fogo","Gelo"],
  ["Vento","Raio"],["Dia","Noite"],["Folha","Flor"]
]},
{ id:'festas', name:'Festas e Brincadeiras', emoji:'🎉', pairs:[
  ["Natal","Páscoa"],["Carnaval","Festa Junina"],["Aniversário","Casamento"],["Ano Novo","Halloween"],
  ["Esconde-esconde","Pega-pega"],["Amarelinha","Pular corda"],["Pipa","Pião"],["Bola de gude","Ioiô"],
  ["Uno","Dominó"],["Xadrez","Banco Imobiliário"],["Truco","Pôquer"],["Bingo","Rifa"],
  ["Dança das cadeiras","Batata quente"],["Fogueira","Fogos de artifício"],["Papai Noel","Coelhinho da Páscoa"],["Chá de bebê","Formatura"],
  ["Quadrilha","Bloco de carnaval"],["Confete","Balão de festa"],["Amigo secreto","Caça ao tesouro"],["Baralho","Dados"],
  ["Mímica","Stop"],["Árvore de Natal","Presépio"]
]}
];
