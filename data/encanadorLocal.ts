/**
 * Dados das páginas de encanador por localidade (gerado por script, 20/12/2026).
 * Bairros: origem do nome e curiosidades parafraseadas das fontes citadas em `fonte`;
 * regional e população da regional: Prefeitura de Curitiba (Censo 2022); centro aproximado do bairro
 * pelo contorno oficial em baixa resolução; km = linha reta até o centro da CIC (base da ADP).
 * Cidades: IBGE (Biblioteca/Cidades) e AEN; km = linha reta da sede do município ao centro da CIC.
 */

export interface BairroInfo { name: string; slug: string; lat: number; lon: number; kmCic: number; regional: string; regionalPop: number; regionalUrl: string; vizinhos: { name: string; slug: string; km: number }[]; origem: string; curiosidades: string[]; lugares: string[]; fonte: { url: string; label: string }; fonte2: string; }
export interface CidadeInfo { name: string; slug: string; kmCic: number; pop: number; popFonte: string; emancipacao: string; gentilico: string; origem: string; fonteOrigem: string; curiosidades: { texto: string; fonte: string }[]; }

export const CURITIBA_BAIRROS: BairroInfo[] = [
 {
  "name": "Abranches",
  "slug": "abranches",
  "lat": -25.36165,
  "lon": -49.26212,
  "kmCic": 14.2,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Cachoeira",
    "slug": "cachoeira",
    "km": 1.9
   },
   {
    "name": "Boa Vista",
    "slug": "boa-vista",
    "km": 2.1
   },
   {
    "name": "Barreirinha",
    "slug": "barreirinha",
    "km": 2.6
   },
   {
    "name": "São Lourenço",
    "slug": "sao-lourenco",
    "km": 2.6
   },
   {
    "name": "Taboão",
    "slug": "taboao",
    "km": 2.7
   }
  ],
  "origem": "O nome homenageia Frederico José Cardoso de Araújo Abranches, que presidia a Província do Paraná e autorizou imigrantes poloneses vindos da Prússia Ocidental a se instalarem na região.",
  "curiosidades": [
   "O corpo do artigo dá como fundação do bairro o dia 10 de novembro de 1873 (o resumo da própria matéria fala em 10 de outubro de 1873).",
   "A Colônia Abranches teve a capelaria para imigrantes mais antiga do estado.",
   "Em 1936 essa capelaria passou a ser a sede da Paróquia do Abranches."
  ],
  "lugares": [
   "Colônia Abranches",
   "Paróquia do Abranches",
   "Prússia Ocidental"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-abranches/amp/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Água Verde",
  "slug": "agua-verde",
  "lat": -25.46286,
  "lon": -49.28514,
  "kmCic": 5.3,
  "regional": "Fazendinha/Portão",
  "regionalPop": 203702,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/fazendinhaportao/1175",
  "vizinhos": [
   {
    "name": "Vila Izabel",
    "slug": "vila-izabel",
    "km": 1.2
   },
   {
    "name": "Parolin",
    "slug": "parolin",
    "km": 1.8
   },
   {
    "name": "Batel",
    "slug": "batel",
    "km": 1.8
   },
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 1.9
   },
   {
    "name": "Fanny",
    "slug": "fanny",
    "km": 2.0
   }
  ],
  "origem": "O bairro herdou o nome de um rio cujas águas ficavam esverdeadas por causa de massas de algas. Os antigos donos de fazendas e chácaras da região passaram a chamar esse rio de Água Verde, e o nome se estendeu ao bairro.",
  "curiosidades": [
   "A cor verde da água era causada pelas algas que se acumulavam no rio.",
   "Hoje o Rio Água Verde está canalizado e corre em grande parte por baixo da terra.",
   "O rio nasce e atravessa todo o bairro antes de desaguar no Rio Belém, na altura do Prado Velho."
  ],
  "lugares": [
   "Rio Água Verde",
   "Rio Belém",
   "Prado Velho"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-agua-verde/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Ahú",
  "slug": "ahu",
  "lat": -25.40233,
  "lon": -49.25451,
  "kmCic": 11.2,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Cabral",
    "slug": "cabral",
    "km": 1.1
   },
   {
    "name": "Juvevê",
    "slug": "juveve",
    "km": 1.5
   },
   {
    "name": "Bacacheri",
    "slug": "bacacheri",
    "km": 2.0
   },
   {
    "name": "Alto da Glória",
    "slug": "alto-da-gloria",
    "km": 2.2
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 2.3
   }
  ],
  "origem": "Ahú é uma palavra de origem tupi, ligada aos povos indígenas que viviam em Curitiba, e quer dizer fonte. O nome remete a uma fonte natural de água que ainda existe dentro do Colégio Bom Jesus Divina Providência.",
  "curiosidades": [
   "Em 1854 o antigo Ahú já figurava entre os 27 Quarteirões de Curitiba, ocupando uma área muito maior que a de hoje.",
   "Por ser tão extenso, o antigo Ahú aparece em registros de terras de áreas que depois viraram bairros vizinhos.",
   "A região recebeu imigrantes italianos e alemães a partir da segunda metade do século XIX, e a Avenida Anita Garibaldi homenageia uma heroína italiana."
  ],
  "lugares": [
   "Colégio Bom Jesus Divina Providência",
   "Avenida Anita Garibaldi"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-ahu/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Alto Boqueirão",
  "slug": "alto-boqueirao",
  "lat": -25.52942,
  "lon": -49.24776,
  "kmCic": 11.1,
  "regional": "Boqueirão",
  "regionalPop": 186766,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boqueirao/1171",
  "vizinhos": [
   {
    "name": "Boqueirão",
    "slug": "boqueirao",
    "km": 2.7
   },
   {
    "name": "Sítio Cercado",
    "slug": "sitio-cercado",
    "km": 2.7
   },
   {
    "name": "Xaxim",
    "slug": "xaxim",
    "km": 3.9
   },
   {
    "name": "Ganchinho",
    "slug": "ganchinho",
    "km": 4.6
   },
   {
    "name": "Pinheirinho",
    "slug": "pinheirinho",
    "km": 5.4
   }
  ],
  "origem": "O nome viria da posição da área residencial, na parte mais alta do Boqueirão. Uma explicação do IPPUC acrescenta que, no fim do século XIX, a região era conhecida pela paisagem de várzeas do Rio Iguaçu e campos nas partes altas, e por isso ganhou o nome de Alto Boqueirão.",
  "curiosidades": [
   "A linha da Rede Ferroviária divide o bairro em duas áreas bem diferentes.",
   "A parte mais alta já abrigou chácaras de hortifrutigranjeiros e criação de gado.",
   "O nome do bairro foi oficializado em 1975."
  ],
  "lugares": [
   "Rede Ferroviária",
   "Parque Iguaçu",
   "Parque Zoológico",
   "Rio Iguaçu",
   "Boqueirão",
   "Xaxim"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-alto-boqueirao/amp/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Alto da Glória",
  "slug": "alto-da-gloria",
  "lat": -25.42152,
  "lon": -49.25882,
  "kmCic": 9.6,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Juvevê",
    "slug": "juveve",
    "km": 0.9
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 1.0
   },
   {
    "name": "Cabral",
    "slug": "cabral",
    "km": 1.1
   },
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 1.7
   },
   {
    "name": "Alto da XV",
    "slug": "alto-da-xv",
    "km": 1.7
   }
  ],
  "origem": "O nome vem da Capelinha de Nossa Senhora da Glória, erguida pelos primeiros moradores, da família Leão. O historiador Francisco Negrão aponta também a Chácara da Glória, do Dr. José Maria Pinheiro Lima, como possível inspiração, e o terreno mais alto que o centro reforçou o Alto no nome.",
  "curiosidades": [
   "Muita gente acha que o nome tem a ver com o Coritiba e o estádio Couto Pereira, mas o artigo diz que essa ideia é equivocada.",
   "Os padres redentoristas receberam o santuário da família Leão e trocaram a imagem de Nossa Senhora da Glória pela de Nossa Senhora do Perpétuo Socorro.",
   "O bairro teria sido fundado pelo Barão de Holleben por volta de 1856."
  ],
  "lugares": [
   "Capelinha de Nossa Senhora da Glória",
   "Estádio Couto Pereira",
   "Chácara Nhá Laura",
   "Chácara da Glória",
   "Passeio Público",
   "Colégio Estadual do Paraná"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-alto-da-gloria/amp/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Alto da XV",
  "slug": "alto-da-xv",
  "lat": -25.43164,
  "lon": -49.24637,
  "kmCic": 10.1,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 0.3
   },
   {
    "name": "Cristo Rei",
    "slug": "cristo-rei",
    "km": 0.5
   },
   {
    "name": "Jardim Social",
    "slug": "jardim-social",
    "km": 1.3
   },
   {
    "name": "Alto da Glória",
    "slug": "alto-da-gloria",
    "km": 1.7
   },
   {
    "name": "Jardim das Américas",
    "slug": "jardim-das-americas",
    "km": 1.7
   }
  ],
  "origem": "O nome vem da Rua XV de Novembro: seguindo a rua a partir do centro de Curitiba, chegava-se a uma parte mais elevada do terreno, daí o nome Alto da XV.",
  "curiosidades": [
   "Até o século XIX a área era formada por campos e ficava isolada do centro da cidade.",
   "Em 1928 foi inaugurado ali um hospital que mais tarde recebeu o nome de Hospital Oswaldo Cruz, quando o lugar ainda era tido como longe da cidade.",
   "A Praça das Nações funciona como mirante e oferece uma das vistas mais bonitas de Curitiba."
  ],
  "lugares": [
   "Rua XV de Novembro",
   "Praça das Nações",
   "Hospital Oswaldo Cruz"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-alto-da-xv/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Atuba",
  "slug": "atuba",
  "lat": -25.38447,
  "lon": -49.20774,
  "kmCic": 16.1,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Tingui",
    "slug": "tingui",
    "km": 2.1
   },
   {
    "name": "Bairro Alto",
    "slug": "bairro-alto",
    "km": 2.4
   },
   {
    "name": "Bacacheri",
    "slug": "bacacheri",
    "km": 3.3
   },
   {
    "name": "Santa Cândida",
    "slug": "santa-candida",
    "km": 3.7
   },
   {
    "name": "Boa Vista",
    "slug": "boa-vista",
    "km": 3.9
   }
  ],
  "origem": "O bairro leva o nome do Rio Atuba, palavra que teria raiz tupi-guarani, mas cujo significado não é consenso. Há quem diga que documentos antigos registram Ubatuba, que virou Vatuba e depois Atuba; outra versão traduz como chácara de árvores carregadas de frutas; e um dicionário tupi-guarani associa o termo à nuca ou à parte alta da cabeça.",
  "curiosidades": [
   "Segundo o historiador Ermelino de Leão, o nome passou por três formas ao longo do tempo: Ubatuba, Vatuba e, por fim, Atuba.",
   "Para Júlio Moreira, Atuba significaria uma chácara com árvores cheias de frutas.",
   "O Dicionário Tupi Guarani de Orlando Bordoni liga a palavra à nuca, a parte elevada da cabeça."
  ],
  "lugares": [
   "Rio Atuba"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-atuba/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Augusta",
  "slug": "augusta",
  "lat": -25.47869,
  "lon": -49.35865,
  "kmCic": 2.3,
  "regional": "CIC",
  "regionalPop": 187040,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cic/1174",
  "vizinhos": [
   {
    "name": "Riviera",
    "slug": "riviera",
    "km": 0.4
   },
   {
    "name": "São Miguel",
    "slug": "sao-miguel",
    "km": 2.3
   },
   {
    "name": "CIC",
    "slug": "cic",
    "km": 2.3
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 4.4
   },
   {
    "name": "Santa Quitéria",
    "slug": "santa-quiteria",
    "km": 4.6
   }
  ],
  "origem": "Em 1876 foi criada na área uma colônia que homenageava o Príncipe D. Augusto, neto do imperador D. Pedro II. Esse primeiro nome acabou esquecido, e a região passou a ser chamada de Augusta por causa de uma moradora que era dona de muitas terras por ali.",
  "curiosidades": [
   "A Colônia Dom Augusto foi fundada pelo presidente da Província, Dr. Adolpho Lamenha Lins.",
   "A colônia se espalhava por terras de Curitiba e de Campo Largo.",
   "Os primeiros ocupantes foram poloneses e brasileiros."
  ],
  "lugares": [
   "Colônia Dom Augusto",
   "Campo Largo"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-augusta/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Bacacheri",
  "slug": "bacacheri",
  "lat": -25.39024,
  "lon": -49.2401,
  "kmCic": 13.2,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Tingui",
    "slug": "tingui",
    "km": 1.6
   },
   {
    "name": "Ahú",
    "slug": "ahu",
    "km": 2.0
   },
   {
    "name": "Boa Vista",
    "slug": "boa-vista",
    "km": 2.2
   },
   {
    "name": "São Lourenço",
    "slug": "sao-lourenco",
    "km": 2.9
   },
   {
    "name": "Cabral",
    "slug": "cabral",
    "km": 3.0
   }
  ],
  "origem": "Uma explicação liga o nome ao Rio Bacacheri, que na língua dos indígenas da região significaria rio pequeno. A versão mais popular entre os curitibanos fala de um imigrante francês que procurava sua vaca, chamada Chèrie, gritando 'Baca chérie!', misturando português e francês.",
  "curiosidades": [
   "A história da vaca Chèrie é a versão preferida pelos moradores, segundo o artigo.",
   "A origem do bairro está ligada à Colônia Argelina, fundada em 1869 perto da Estrada da Graciosa.",
   "A colônia reunia principalmente colonos franceses vindos da Argélia."
  ],
  "lugares": [
   "Rio Bacacheri",
   "Colônia Argelina",
   "Estrada da Graciosa"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-bacacheri/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Bairro Alto",
  "slug": "bairro-alto",
  "lat": -25.40587,
  "lon": -49.20945,
  "kmCic": 14.7,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Tingui",
    "slug": "tingui",
    "km": 2.0
   },
   {
    "name": "Cajuru",
    "slug": "cajuru",
    "km": 2.2
   },
   {
    "name": "Atuba",
    "slug": "atuba",
    "km": 2.4
   },
   {
    "name": "Tarumã",
    "slug": "taruma",
    "km": 2.5
   },
   {
    "name": "Capão da Imbuia",
    "slug": "capao-da-imbuia",
    "km": 2.8
   }
  ],
  "origem": "O nome se explicaria pela posição do bairro, numa das áreas mais altas de Curitiba.",
  "curiosidades": [
   "No século XVII, desbravadores percorreram a região perto do Rio Atuba procurando ouro e pedras preciosas.",
   "No século XIX existia ali a Fazenda Bairro Alto, de Guilherme Weiss, com cerca de 300 alqueires.",
   "A fazenda foi depois dividida em lotes e virou a Planta Vila Bairro Alto."
  ],
  "lugares": [
   "Rio Atuba",
   "Fazenda Bairro Alto",
   "Planta Vila Bairro Alto"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-alto/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Barreirinha",
  "slug": "barreirinha",
  "lat": -25.33909,
  "lon": -49.2575,
  "kmCic": 16.6,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Taboão",
    "slug": "taboao",
    "km": 1.7
   },
   {
    "name": "Abranches",
    "slug": "abranches",
    "km": 2.6
   },
   {
    "name": "Santa Cândida",
    "slug": "santa-candida",
    "km": 3.4
   },
   {
    "name": "Cachoeira",
    "slug": "cachoeira",
    "km": 3.6
   },
   {
    "name": "Boa Vista",
    "slug": "boa-vista",
    "km": 3.8
   }
  ],
  "origem": "Uma versão diz que o terreno era tão úmido e barrento que as carroças viviam atolando, o que teria dado origem ao nome. Outra versão aponta para uma barreira, um posto onde se cobrava imposto das mercadorias que passavam pela região.",
  "curiosidades": [
   "A colônia polonesa marcou fortemente o bairro, que ficou conhecido pelo pão de centeio e pelo plantio de centeio, milho e batata.",
   "A Barreirinha foi um polo de fabricação de carroças, que levavam erva-mate até Paranaguá pela Estrada da Graciosa.",
   "Até pouco tempo atrás, carroças dividiam as ruas com os carros e havia plantações perto das vias."
  ],
  "lugares": [
   "Estrada da Graciosa",
   "Paranaguá"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-barreirinha/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Batel",
  "slug": "batel",
  "lat": -25.44722,
  "lon": -49.2883,
  "kmCic": 5.5,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Água Verde",
    "slug": "agua-verde",
    "km": 1.8
   },
   {
    "name": "Seminário",
    "slug": "seminario",
    "km": 2.2
   },
   {
    "name": "Centro",
    "slug": "centro",
    "km": 2.3
   },
   {
    "name": "Rebouças",
    "slug": "reboucas",
    "km": 2.6
   },
   {
    "name": "Bigorrilho",
    "slug": "bigorrilho",
    "km": 2.6
   }
  ],
  "origem": "Há duas explicações. A tradição popular diz que o nome vem de uma família conhecida como Batel que morava no lugar. A outra liga o nome às festas religiosas chamadas cheganças, em que um batel, uma pequena embarcação vinda de São José dos Pinhais, teria naufragado ali.",
  "curiosidades": [
   "Por volta da metade da década de 1850, as atas da Câmara já registravam uma carta de foro para um terreno no lugar chamado Batel.",
   "Batel é o nome de um pequeno barco, e uma das versões fala de um naufrágio simbólico durante as festas das cheganças."
  ],
  "lugares": [
   "São José dos Pinhais"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-batel/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Bigorrilho",
  "slug": "bigorrilho",
  "lat": -25.43222,
  "lon": -49.30831,
  "kmCic": 5.1,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Campina do Siqueira",
    "slug": "campina-do-siqueira",
    "km": 1.4
   },
   {
    "name": "Mossunguê",
    "slug": "mossungue",
    "km": 2.3
   },
   {
    "name": "Batel",
    "slug": "batel",
    "km": 2.6
   },
   {
    "name": "Mercês",
    "slug": "merces",
    "km": 2.8
   },
   {
    "name": "Santa Quitéria",
    "slug": "santa-quiteria",
    "km": 2.8
   }
  ],
  "origem": "O artigo reúne várias versões: uma homenagem a uma benzedeira cigana; outra a Bigorrilha, dona de um bordel com seu nome, cujo apelido teria sido masculinizado pelos moradores; e, segundo Evaristo Biscaia, a uma pessoa de origem rutena chamada Bigorela, já que antes o lugar era o Bairro dos Italianos. Atas da Câmara dos anos 1860 também citam terras no Bigurrilho, nome de um ribeirão local.",
  "curiosidades": [
   "Antes de ter o nome atual, a área teria sido conhecida como Bairro dos Italianos.",
   "Na década de 1860 houve um pedido de 50 braças quadradas de terreno no Bigurrilho, registrado nas atas da Câmara.",
   "A versão da Bigorrilha descreve a dona do bordel como uma mulher muito valente."
  ],
  "lugares": [
   "Ribeirão Bigurrilho"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-bigorrilho/amp/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Boa Vista",
  "slug": "boa-vista",
  "lat": -25.37093,
  "lon": -49.24394,
  "kmCic": 14.5,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Santa Cândida",
    "slug": "santa-candida",
    "km": 1.7
   },
   {
    "name": "Abranches",
    "slug": "abranches",
    "km": 2.1
   },
   {
    "name": "Bacacheri",
    "slug": "bacacheri",
    "km": 2.2
   },
   {
    "name": "São Lourenço",
    "slug": "sao-lourenco",
    "km": 2.9
   },
   {
    "name": "Tingui",
    "slug": "tingui",
    "km": 3.3
   }
  ],
  "origem": "O nome vem da posição do bairro, numa das partes mais altas de Curitiba, que até pouco tempo atrás oferecia uma vista ampla de boa parte da cidade. Os primeiros registros de terras já falavam de um sítio chamado Boa Vista no Quarteirão do Ahú.",
  "curiosidades": [
   "Antigos registros de terras descreviam a área como um sítio chamado Boa Vista dentro do Quarteirão do Ahú.",
   "Até a década de 1950, a região era basicamente um grande campo usado para criar gado."
  ],
  "lugares": [
   "Quarteirão do Ahú"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-boa-vista/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Bom Retiro",
  "slug": "bom-retiro",
  "lat": -25.40433,
  "lon": -49.28341,
  "kmCic": 9.1,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Mercês",
    "slug": "merces",
    "km": 1.2
   },
   {
    "name": "São Francisco",
    "slug": "sao-francisco",
    "km": 1.7
   },
   {
    "name": "Vista Alegre",
    "slug": "vista-alegre",
    "km": 1.9
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 2.2
   },
   {
    "name": "Juvevê",
    "slug": "juveve",
    "km": 2.4
   }
  ],
  "origem": "A área fazia parte do antigo Pilarzinho e aparecia em ilustrações antigas como Sítio do Matto. O nome atual surgiu nos anos 1940, por causa do Sanatório Bom Retiro, que virou ponto de referência da região.",
  "curiosidades": [
   "Antes de ganhar o nome atual, o lugar era identificado como Sítio do Matto e pertencia ao Pilarzinho.",
   "O Sanatório Bom Retiro, que deu nome ao bairro, foi inaugurado em 1946."
  ],
  "lugares": [
   "Pilarzinho",
   "Sítio do Matto",
   "Sanatório Bom Retiro",
   "Fundação Espírita do Paraná",
   "Instituto Lins de Vasconcelos"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-bom-retiro/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Boqueirão",
  "slug": "boqueirao",
  "lat": -25.50766,
  "lon": -49.23662,
  "kmCic": 10.9,
  "regional": "Boqueirão",
  "regionalPop": 186766,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boqueirao/1171",
  "vizinhos": [
   {
    "name": "Alto Boqueirão",
    "slug": "alto-boqueirao",
    "km": 2.7
   },
   {
    "name": "Xaxim",
    "slug": "xaxim",
    "km": 3.7
   },
   {
    "name": "Hauer",
    "slug": "hauer",
    "km": 4.3
   },
   {
    "name": "Uberaba",
    "slug": "uberaba",
    "km": 4.9
   },
   {
    "name": "Sítio Cercado",
    "slug": "sitio-cercado",
    "km": 5.0
   }
  ],
  "origem": "O nome vem de uma cova grande e funda que existia nos campos da região e que os moradores chamavam de boqueirão.",
  "curiosidades": [
   "No início a área era uma fazenda de cerca de 1.000 alqueires, com terreno úmido e grandes banhados, usada para tirar madeira e criar gado.",
   "Menonitas russos vindos de Santa Catarina fundaram ali, em 1933, a Colônia Boqueirão, dedicada ao gado leiteiro.",
   "A colônia ficava a cerca de 12 km do centro de Curitiba."
  ],
  "lugares": [
   "Colônia Boqueirão"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-boqueirao/amp/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Butiatuvinha",
  "slug": "butiatuvinha",
  "lat": -25.40986,
  "lon": -49.38995,
  "kmCic": 8.5,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Orleans",
    "slug": "orleans",
    "km": 0.5
   },
   {
    "name": "São Braz",
    "slug": "sao-braz",
    "km": 4.3
   },
   {
    "name": "Santo Inácio",
    "slug": "santo-inacio",
    "km": 5.3
   },
   {
    "name": "Mossunguê",
    "slug": "mossungue",
    "km": 6.3
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 6.4
   }
  ],
  "origem": "De acordo com registros históricos, o nome tem raiz tupi-guarani e remete a Butiatuba, um lugar com muitos butiás, frutos de uma espécie de palmeira.",
  "curiosidades": [
   "Em 1782 as atas da Câmara já citavam o Bairro de Boteatuba, ao tratar da construção de uma ponte para facilitar a passagem de viajantes.",
   "Em 1831 os vereadores fizeram a marcação do Butiatubinha."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-butiatuvinha/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Cabral",
  "slug": "cabral",
  "lat": -25.41204,
  "lon": -49.2571,
  "kmCic": 10.3,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Juvevê",
    "slug": "juveve",
    "km": 0.6
   },
   {
    "name": "Alto da Glória",
    "slug": "alto-da-gloria",
    "km": 1.1
   },
   {
    "name": "Ahú",
    "slug": "ahu",
    "km": 1.1
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 1.4
   },
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 2.3
   }
  ],
  "origem": "De acordo com o historiador Ermelino de Leão, o nome vem da família Cabral, influente e moradora da região, que doou o terreno da pequena capela do Bom Jesus. A denominação surgiu no século XIX.",
  "curiosidades": [
   "A capela doada pela família virou a conhecida Igreja do Cabral, cujo nome oficial é Igreja Senhor Bom Jesus do Cabral."
  ],
  "lugares": [
   "Igreja Senhor Bom Jesus do Cabral",
   "Igreja do Cabral"
  ],
  "fonte": {
   "url": "https://bemparana.com.br/noticia/a-historia-do-bairro-cabral",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Cachoeira",
  "slug": "cachoeira",
  "lat": -25.3634,
  "lon": -49.28087,
  "kmCic": 13.2,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Pilarzinho",
    "slug": "pilarzinho",
    "km": 1.9
   },
   {
    "name": "Abranches",
    "slug": "abranches",
    "km": 1.9
   },
   {
    "name": "São Lourenço",
    "slug": "sao-lourenco",
    "km": 2.7
   },
   {
    "name": "Taboão",
    "slug": "taboao",
    "km": 2.7
   },
   {
    "name": "Barreirinha",
    "slug": "barreirinha",
    "km": 3.6
   }
  ],
  "origem": "A origem não é certa. Uma explicação é que, sem água encanada, os moradores andavam quilômetros para lavar roupa em rios e numa cachoeira perto das nascentes do Rio Belém, que acabou dando nome ao bairro.",
  "curiosidades": [
   "As primeiras referências ao lugar são de 1733, quando o Capitão Antonio Rodrigues Seixas e a esposa, Maria Soares Paes, abriram o primeiro sítio da região.",
   "Depois vieram os sítios das famílias Carrasco dos Reis, Siqueira e Veloso.",
   "Sem água encanada, lavar roupa exigia longas caminhadas até os rios."
  ],
  "lugares": [
   "Rio Belém",
   "nascentes do Rio Belém"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-cachoeira/amp/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Cajuru",
  "slug": "cajuru",
  "lat": -25.42243,
  "lon": -49.22123,
  "kmCic": 12.8,
  "regional": "Cajuru",
  "regionalPop": 214172,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cajuru/1172",
  "vizinhos": [
   {
    "name": "Tarumã",
    "slug": "taruma",
    "km": 0.7
   },
   {
    "name": "Capão da Imbuia",
    "slug": "capao-da-imbuia",
    "km": 0.8
   },
   {
    "name": "Jardim Social",
    "slug": "jardim-social",
    "km": 1.5
   },
   {
    "name": "Jardim das Américas",
    "slug": "jardim-das-americas",
    "km": 1.6
   },
   {
    "name": "Bairro Alto",
    "slug": "bairro-alto",
    "km": 2.2
   }
  ],
  "origem": "O nome tem origem indígena: Ka'ájuru quer dizer algo como boca da mata ou entrada da mata.",
  "curiosidades": [
   "As primeiras menções ao lugar datam de 1681, num pedido de terras no caminho de Yuberaba, hoje caminho de Itupava, no sítio chamado Cahajurú.",
   "Nos anos 1840 há registros de muitas compras e transferências de terrenos na chamada Restinga do Cajuru."
  ],
  "lugares": [
   "Caminho de Itupava",
   "Caminho de Yuberaba",
   "Sítio Cahajurú",
   "Restinga do Cajuru"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-cajuru/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Campina do Siqueira",
  "slug": "campina-do-siqueira",
  "lat": -25.43846,
  "lon": -49.32004,
  "kmCic": 3.9,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Bigorrilho",
    "slug": "bigorrilho",
    "km": 1.4
   },
   {
    "name": "Mossunguê",
    "slug": "mossungue",
    "km": 1.4
   },
   {
    "name": "Santa Quitéria",
    "slug": "santa-quiteria",
    "km": 1.8
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 1.9
   },
   {
    "name": "Santo Inácio",
    "slug": "santo-inacio",
    "km": 2.5
   }
  ],
  "origem": "O nome junta duas coisas: campina descreve a paisagem original, uma planície de vegetação rasteira, e Siqueira vem de Antônio Sebastião Siqueira, imigrante português que chegou no começo do século XIX.",
  "curiosidades": [
   "Antônio Sebastião Siqueira era dono de uma grande extensão de terras na região.",
   "Ele dividiu a área em pequenos sítios vendidos a várias famílias, o que deu origem ao bairro.",
   "Antes da ocupação, o lugar era uma planície coberta por vegetação baixa."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-campina-do-siqueira/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Campo Comprido",
  "slug": "campo-comprido",
  "lat": -25.44358,
  "lon": -49.33817,
  "kmCic": 3.0,
  "regional": "Fazendinha/Portão (parte sul) e Santa Felicidade (parte norte)",
  "regionalPop": 0,
  "regionalUrl": "",
  "vizinhos": [
   {
    "name": "Mossunguê",
    "slug": "mossungue",
    "km": 1.7
   },
   {
    "name": "Campina do Siqueira",
    "slug": "campina-do-siqueira",
    "km": 1.9
   },
   {
    "name": "Santa Quitéria",
    "slug": "santa-quiteria",
    "km": 2.1
   },
   {
    "name": "Santo Inácio",
    "slug": "santo-inacio",
    "km": 2.2
   },
   {
    "name": "CIC",
    "slug": "cic",
    "km": 3.0
   }
  ],
  "origem": "O nome tem a ver com a grande extensão do território e com o papel da área, ao longo da história, como caminho de passagem para as cidades dos Campos Gerais.",
  "curiosidades": [
   "As terras do bairro faziam parte da antiga sesmaria de Baltazar Carrasco dos Reis, apontado como um dos fundadores de Curitiba.",
   "A região servia de rota para quem seguia rumo aos Campos Gerais."
  ],
  "lugares": [
   "Campos Gerais",
   "Sesmaria de Baltazar Carrasco dos Reis"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-campo-comprido/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Campo de Santana",
  "slug": "campo-de-santana",
  "lat": -25.58639,
  "lon": -49.31883,
  "kmCic": 13.0,
  "regional": "Tatuquara",
  "regionalPop": 103975,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/tatuquara/1179",
  "vizinhos": [
   {
    "name": "Tatuquara",
    "slug": "tatuquara",
    "km": 3.5
   },
   {
    "name": "Umbará",
    "slug": "umbara",
    "km": 3.6
   },
   {
    "name": "Caximba",
    "slug": "caximba",
    "km": 4.9
   },
   {
    "name": "Ganchinho",
    "slug": "ganchinho",
    "km": 5.0
   },
   {
    "name": "Sítio Cercado",
    "slug": "sitio-cercado",
    "km": 7.0
   }
  ],
  "origem": "O lugar passou a ser chamado de Campos dos Santana por causa da família Santana, dona de grandes fazendas na região.",
  "curiosidades": [
   "A família Santana estava instalada na área por volta da segunda metade do século XIX.",
   "Cerca de 70 anos antes da publicação do artigo, a região tinha poucas famílias e era tomada por campos, gado, chácaras e um local de adestramento de cavalos."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-campo-do-santana/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Capão da Imbuia",
  "slug": "capao-da-imbuia",
  "lat": -25.4227,
  "lon": -49.22954,
  "kmCic": 12.0,
  "regional": "Cajuru",
  "regionalPop": 214172,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cajuru/1172",
  "vizinhos": [
   {
    "name": "Tarumã",
    "slug": "taruma",
    "km": 0.3
   },
   {
    "name": "Jardim Social",
    "slug": "jardim-social",
    "km": 0.7
   },
   {
    "name": "Cajuru",
    "slug": "cajuru",
    "km": 0.8
   },
   {
    "name": "Jardim das Américas",
    "slug": "jardim-das-americas",
    "km": 1.3
   },
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 1.7
   }
  ],
  "origem": "Os moradores chamavam a área de Capão da Imbuia porque havia um capão, um grupo isolado de árvores, formado por imbuias no meio de um campo aberto.",
  "curiosidades": [
   "O bairro foi criado em 1975 a partir de uma área que pertencia ao Cajuru.",
   "A imbuia, madeira muito usada na fabricação de móveis, quase desapareceu da flora do Paraná."
  ],
  "lugares": [
   "Cajuru"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-capao-da-imbuia/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Capão Raso",
  "slug": "capao-raso",
  "lat": -25.49644,
  "lon": -49.30767,
  "kmCic": 4.2,
  "regional": "Pinheirinho",
  "regionalPop": 153098,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/pinheirinho/1177",
  "vizinhos": [
   {
    "name": "Fazendinha",
    "slug": "fazendinha",
    "km": 1.0
   },
   {
    "name": "Novo Mundo",
    "slug": "novo-mundo",
    "km": 1.0
   },
   {
    "name": "Portão",
    "slug": "portao",
    "km": 1.6
   },
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 2.5
   },
   {
    "name": "Pinheirinho",
    "slug": "pinheirinho",
    "km": 2.8
   }
  ],
  "origem": "Documentos do século XIX já falavam em Campos de Capão Raso. O nome descreve a paisagem natural: pequenas matas baixas agrupadas no meio de áreas de campo.",
  "curiosidades": [
   "No século XIX a região já aparecia nos registros com o nome de Campos de Capão Raso."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-capao-raso/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Cascatinha",
  "slug": "cascatinha",
  "lat": -25.40385,
  "lon": -49.32118,
  "kmCic": 7.6,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "São João",
    "slug": "sao-joao",
    "km": 1.8
   },
   {
    "name": "Vista Alegre",
    "slug": "vista-alegre",
    "km": 2.0
   },
   {
    "name": "Santo Inácio",
    "slug": "santo-inacio",
    "km": 2.9
   },
   {
    "name": "Mossunguê",
    "slug": "mossungue",
    "km": 3.1
   },
   {
    "name": "Mercês",
    "slug": "merces",
    "km": 3.3
   }
  ],
  "origem": "O nome vem de uma pequena cascata formada num dos afluentes do Rio Barigui.",
  "curiosidades": [
   "A cascata era um passeio procurado pelos moradores da região.",
   "O restaurante Cascatinha se instalou no local em 1949, segundo o corpo do artigo (o resumo da matéria cita 1952)."
  ],
  "lugares": [
   "Rio Barigui",
   "Restaurante Cascatinha"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-cascatinha/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Caximba",
  "slug": "caximba",
  "lat": -25.61655,
  "lon": -49.35418,
  "kmCic": 16.4,
  "regional": "Tatuquara",
  "regionalPop": 103975,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/tatuquara/1179",
  "vizinhos": [
   {
    "name": "Campo de Santana",
    "slug": "campo-de-santana",
    "km": 4.9
   },
   {
    "name": "Tatuquara",
    "slug": "tatuquara",
    "km": 8.2
   },
   {
    "name": "Umbará",
    "slug": "umbara",
    "km": 8.4
   },
   {
    "name": "Ganchinho",
    "slug": "ganchinho",
    "km": 9.9
   },
   {
    "name": "Sítio Cercado",
    "slug": "sitio-cercado",
    "km": 11.9
   }
  ],
  "origem": "Segundo o artigo, o nome teria origem tupi e quer dizer algo como 'mato que gruda'. O texto também levanta a hipótese de vir de 'cacimba', termo de línguas bantas para um poço escavado até alcançar o lençol freático.",
  "curiosidades": [
   "Se a hipótese banta estiver certa, a Caximba pode ser o único bairro de Curitiba com nome de origem africana, segundo a matéria."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-caximba/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Centro",
  "slug": "centro",
  "lat": -25.43016,
  "lon": -49.27513,
  "kmCic": 7.7,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Rebouças",
    "slug": "reboucas",
    "km": 1.1
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 1.4
   },
   {
    "name": "São Francisco",
    "slug": "sao-francisco",
    "km": 1.5
   },
   {
    "name": "Alto da Glória",
    "slug": "alto-da-gloria",
    "km": 1.9
   },
   {
    "name": "Juvevê",
    "slug": "juveve",
    "km": 2.2
   }
  ],
  "origem": "O nome faz referência ao núcleo a partir do qual Curitiba começou a crescer, no século XVII.",
  "curiosidades": [
   "Num mapa de 1950, boa parte da área do bairro aparece com o nome 'Liberdade'.",
   "Em outros mapas antigos, o local surge apenas como 'Curitiba', como se a cidade se resumisse àquele ponto, cercado de chácaras, fazendas e campos pouco habitados."
  ],
  "lugares": [
   "Liberdade"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-centro-em-curitiba/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Centro Cívico",
  "slug": "centro-civico",
  "lat": -25.41862,
  "lon": -49.26873,
  "kmCic": 9.0,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Juvevê",
    "slug": "juveve",
    "km": 0.8
   },
   {
    "name": "Alto da Glória",
    "slug": "alto-da-gloria",
    "km": 1.0
   },
   {
    "name": "Cabral",
    "slug": "cabral",
    "km": 1.4
   },
   {
    "name": "Centro",
    "slug": "centro",
    "km": 1.4
   },
   {
    "name": "São Francisco",
    "slug": "sao-francisco",
    "km": 1.5
   }
  ],
  "origem": "O nome surgiu nos anos 1940, quando o urbanista francês Alfred Agache incluiu no novo Plano Urbano de Curitiba a criação de um Centro Cívico. A matéria explica que a expressão quer dizer 'Centro do Cidadão', o lugar onde se tratam os assuntos de interesse do cidadão.",
  "curiosidades": [
   "O projeto do bairro foi assinado pelo arquiteto Xavier Azambuja.",
   "A inauguração aconteceu em 1953, ano em que o Paraná festejava o centenário de sua emancipação política."
  ],
  "lugares": [
   "Plano Urbano de Curitiba"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-centro-civico/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "CIC",
  "slug": "cic",
  "lat": -25.47024,
  "lon": -49.33734,
  "kmCic": 0,
  "regional": "CIC",
  "regionalPop": 187040,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cic/1174",
  "vizinhos": [
   {
    "name": "Augusta",
    "slug": "augusta",
    "km": 2.3
   },
   {
    "name": "Santa Quitéria",
    "slug": "santa-quiteria",
    "km": 2.4
   },
   {
    "name": "Riviera",
    "slug": "riviera",
    "km": 2.6
   },
   {
    "name": "São Miguel",
    "slug": "sao-miguel",
    "km": 2.9
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 3.0
   }
  ],
  "origem": "CIC é a sigla de Cidade Industrial de Curitiba, área planejada para concentrar a indústria da capital e que em 2023 completou 50 anos.",
  "curiosidades": [
   "A matéria descreve a CIC como o maior bairro de Curitiba e o distrito industrial da cidade.",
   "Na comemoração dos 50 anos, em 2023, a Prefeitura falou em cerca de 20 mil empresas e 80 mil empregos no bairro."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-cic/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": "https://www.curitiba.pr.gov.br/noticias/cidade-industrial-de-curitiba-completa-50-anos-com-inovacao-20-mil-empresas-e-80-mil-empregos/68490"
 },
 {
  "name": "Cristo Rei",
  "slug": "cristo-rei",
  "lat": -25.43614,
  "lon": -49.24825,
  "kmCic": 9.7,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Alto da XV",
    "slug": "alto-da-xv",
    "km": 0.5
   },
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 0.8
   },
   {
    "name": "Jardim Botânico",
    "slug": "jardim-botanico",
    "km": 1.5
   },
   {
    "name": "Guabirotuba",
    "slug": "guabirotuba",
    "km": 1.5
   },
   {
    "name": "Jardim Social",
    "slug": "jardim-social",
    "km": 1.7
   }
  ],
  "origem": "O território já se chamou Vila Morgenau e Capanema e pertencia ao Cajuru. O nome atual pegou por causa da Igreja do Cristo Rei e da linha de ônibus que ligava o centro ao bairro, que viraram referência para os moradores dizerem onde moravam. A oficialização veio com o Decreto 774/75, que criou a divisão administrativa atual de Curitiba.",
  "curiosidades": [
   "Antes de ser Cristo Rei, a área teve os nomes Vila Morgenau e Capanema.",
   "O território já fez parte do bairro Cajuru.",
   "Uma linha de ônibus que ia do centro até o bairro ajudou a fixar o nome."
  ],
  "lugares": [
   "Igreja do Cristo Rei",
   "Vila Morgenau",
   "Capanema",
   "Cajuru"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-cristo-rei/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Fanny",
  "slug": "fanny",
  "lat": -25.4792,
  "lon": -49.27771,
  "kmCic": 6.1,
  "regional": "Pinheirinho",
  "regionalPop": 153098,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/pinheirinho/1177",
  "vizinhos": [
   {
    "name": "Lindóia",
    "slug": "lindoia",
    "km": 0.1
   },
   {
    "name": "Parolin",
    "slug": "parolin",
    "km": 1.5
   },
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 1.5
   },
   {
    "name": "Vila Izabel",
    "slug": "vila-izabel",
    "km": 1.7
   },
   {
    "name": "Água Verde",
    "slug": "agua-verde",
    "km": 2.0
   }
  ],
  "origem": "O nome homenageia a esposa de Roberto Hauer, dono de uma área de cerca de 500 alqueires. Depois da morte dele, os herdeiros dividiram e lotearam as terras: uma parte virou Hauer e a outra, Vila Fanny.",
  "curiosidades": [
   "A propriedade original de Roberto Hauer ia do Rio Belém até perto do atual bairro Novo Mundo.",
   "Os bairros Fanny e Hauer nasceram da mesma herança, repartida entre os herdeiros."
  ],
  "lugares": [
   "Rio Belém",
   "Novo Mundo",
   "Hauer",
   "Vila Fanny"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-fanny/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Fazendinha",
  "slug": "fazendinha",
  "lat": -25.4888,
  "lon": -49.31348,
  "kmCic": 3.2,
  "regional": "Fazendinha/Portão",
  "regionalPop": 203702,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/fazendinhaportao/1175",
  "vizinhos": [
   {
    "name": "Capão Raso",
    "slug": "capao-raso",
    "km": 1.0
   },
   {
    "name": "Portão",
    "slug": "portao",
    "km": 1.4
   },
   {
    "name": "Novo Mundo",
    "slug": "novo-mundo",
    "km": 2.1
   },
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 2.4
   },
   {
    "name": "Vila Izabel",
    "slug": "vila-izabel",
    "km": 2.9
   }
  ],
  "origem": "A matéria conta que, séculos atrás, uma trilha muito usada ligava a estrada de São José à estrada dos Campos Gerais e era conhecida como 'Atalho da Fazendinha' ou 'do Rodeio'. O texto apresenta esse nome histórico sem dizer explicitamente que o bairro herdou o nome da trilha.",
  "curiosidades": [
   "A trilha facilitava a passagem do gado e das tropas que desciam dos Campos Gerais rumo ao litoral.",
   "O atalho ligava o Campo Comprido ao Portão e poupava algumas léguas de viagem.",
   "Chegando a Curitiba, as tropas seguiam pelo caminho de São José do Arraial."
  ],
  "lugares": [
   "Estrada de São José",
   "Campos Gerais",
   "Atalho da Fazendinha",
   "Rodeio",
   "São José do Arraial",
   "Campo Comprido"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-fazendinha/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Ganchinho",
  "slug": "ganchinho",
  "lat": -25.55967,
  "lon": -49.27885,
  "kmCic": 11.5,
  "regional": "Bairro Novo",
  "regionalPop": 143307,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/bairro-novo/1169",
  "vizinhos": [
   {
    "name": "Umbará",
    "slug": "umbara",
    "km": 2.3
   },
   {
    "name": "Sítio Cercado",
    "slug": "sitio-cercado",
    "km": 2.4
   },
   {
    "name": "Tatuquara",
    "slug": "tatuquara",
    "km": 2.6
   },
   {
    "name": "Alto Boqueirão",
    "slug": "alto-boqueirao",
    "km": 4.6
   },
   {
    "name": "Pinheirinho",
    "slug": "pinheirinho",
    "km": 4.8
   }
  ],
  "origem": "Segundo a reportagem, o nome vem de um 'ganchinho de arame' que os viajantes usavam para pendurar os arreios; o formato desse gancho lembraria um trecho do Ribeirão das Padilhas.",
  "curiosidades": [
   "A Estrada do Ganchinho é a via principal e mais antiga do bairro.",
   "Essa estrada já era caminho de tropeiros desde o século XVIII."
  ],
  "lugares": [
   "Estrada do Ganchinho",
   "Ribeirão das Padilhas"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-ganchinho/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Guabirotuba",
  "slug": "guabirotuba",
  "lat": -25.44944,
  "lon": -49.24586,
  "kmCic": 9.5,
  "regional": "Cajuru",
  "regionalPop": 214172,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cajuru/1172",
  "vizinhos": [
   {
    "name": "Jardim Botânico",
    "slug": "jardim-botanico",
    "km": 0.7
   },
   {
    "name": "Cristo Rei",
    "slug": "cristo-rei",
    "km": 1.5
   },
   {
    "name": "Prado Velho",
    "slug": "prado-velho",
    "km": 1.8
   },
   {
    "name": "Alto da XV",
    "slug": "alto-da-xv",
    "km": 2.0
   },
   {
    "name": "Uberaba",
    "slug": "uberaba",
    "km": 2.2
   }
  ],
  "origem": "O nome tem origem na língua dos índios tinguis e vem de 'uba-irob', que quer dizer 'muita guabiroba'. A guabiroba é uma fruta comum em campos e cerrados, também chamada de gabiroba, guavira ou guariba, da mesma família da jabuticaba, do jambo e da pitanga.",
  "curiosidades": [
   "A área já foi propriedade particular do vigário D. Ignácio Lopes.",
   "A região começou a crescer a partir de 1899, depois que o Matadouro Municipal foi construído ali."
  ],
  "lugares": [
   "Matadouro Municipal"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-guabirotuba/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Guaíra",
  "slug": "guaira",
  "lat": -25.47858,
  "lon": -49.29293,
  "kmCic": 4.6,
  "regional": "Fazendinha/Portão",
  "regionalPop": 203702,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/fazendinhaportao/1175",
  "vizinhos": [
   {
    "name": "Vila Izabel",
    "slug": "vila-izabel",
    "km": 0.8
   },
   {
    "name": "Portão",
    "slug": "portao",
    "km": 1.0
   },
   {
    "name": "Fanny",
    "slug": "fanny",
    "km": 1.5
   },
   {
    "name": "Lindóia",
    "slug": "lindoia",
    "km": 1.6
   },
   {
    "name": "Água Verde",
    "slug": "agua-verde",
    "km": 1.9
   }
  ],
  "origem": "O nome vem do Rio Vila Guaíra, que corta a região. 'Guaíra' deriva do guarani 'Kway ra', que o artigo traduz como algo intransponível, por onde não se consegue passar.",
  "curiosidades": [
   "Muita gente ainda diz 'Vila Guaíra', mas desde 1975 a palavra 'vila' saiu do nome oficial do bairro."
  ],
  "lugares": [
   "Rio Vila Guaíra"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-guaira/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Hauer",
  "slug": "hauer",
  "lat": -25.47227,
  "lon": -49.25418,
  "kmCic": 8.4,
  "regional": "Boqueirão",
  "regionalPop": 186766,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boqueirao/1171",
  "vizinhos": [
   {
    "name": "Parolin",
    "slug": "parolin",
    "km": 1.5
   },
   {
    "name": "Prado Velho",
    "slug": "prado-velho",
    "km": 1.6
   },
   {
    "name": "Lindóia",
    "slug": "lindoia",
    "km": 2.4
   },
   {
    "name": "Fanny",
    "slug": "fanny",
    "km": 2.5
   },
   {
    "name": "Uberaba",
    "slug": "uberaba",
    "km": 2.5
   }
  ],
  "origem": "O bairro nasceu de uma propriedade de cerca de 500 alqueires do imigrante alemão Roberto Hauer. Depois que ele morreu, os herdeiros lotearam a área, e um dos filhos deu ao loteamento o sobrenome da família.",
  "curiosidades": [
   "A área original ia do Rio Belém quase até o Novo Mundo.",
   "Da mesma herança saíram outros loteamentos: um homenageou Fanny, esposa de Roberto, e outro, a Vila Guilhermina, levou o nome da mãe dele."
  ],
  "lugares": [
   "Rio Belém",
   "Novo Mundo",
   "Vila Guilhermina",
   "Vila Fanny"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-hauer/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Hugo Lange",
  "slug": "hugo-lange",
  "lat": -25.4293,
  "lon": -49.24471,
  "kmCic": 10.4,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Alto da XV",
    "slug": "alto-da-xv",
    "km": 0.3
   },
   {
    "name": "Cristo Rei",
    "slug": "cristo-rei",
    "km": 0.8
   },
   {
    "name": "Jardim Social",
    "slug": "jardim-social",
    "km": 1.0
   },
   {
    "name": "Jardim das Américas",
    "slug": "jardim-das-americas",
    "km": 1.6
   },
   {
    "name": "Alto da Glória",
    "slug": "alto-da-gloria",
    "km": 1.7
   }
  ],
  "origem": "Homenageia Hugo Lange, dono de cerca de um terço da área do bairro, que loteou a região para atrair armazéns.",
  "curiosidades": [
   "Apesar da grafia, o nome costuma ser pronunciado \"Langue\".",
   "O bairro cresceu entre Bacacheri, Cabral e Juvevê, ligado ao caminho da Estrada da Graciosa, rumo ao litoral.",
   "A Prefeitura fez obras contra cheias do Rio Juvevê, com galerias-reservatório na Rua Camões."
  ],
  "lugares": [
   "Rua Camões",
   "Rio Juvevê",
   "Estrada da Graciosa"
  ],
  "fonte": {
   "url": "https://www.bandab.com.br/curitiba/feira-noturna-e-cidade-vista-de-cima-conheca-as-historias-de-hugo-lange-e-alto-da-xv/amp/",
   "label": "Banda B, 11/04/2023 (historiador Felippy Strapasson)"
  },
  "fonte2": ""
 },
 {
  "name": "Jardim Botânico",
  "slug": "jardim-botanico",
  "lat": -25.44691,
  "lon": -49.23932,
  "kmCic": 10.2,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Guabirotuba",
    "slug": "guabirotuba",
    "km": 0.7
   },
   {
    "name": "Cristo Rei",
    "slug": "cristo-rei",
    "km": 1.5
   },
   {
    "name": "Jardim das Américas",
    "slug": "jardim-das-americas",
    "km": 1.7
   },
   {
    "name": "Alto da XV",
    "slug": "alto-da-xv",
    "km": 1.8
   },
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 2.0
   }
  ],
  "origem": "Até 1992 o bairro se chamava Capanema, nome de origem tupi ligado a 'mato ruim' e também ao Barão de Capanema, dono de boa parte das terras no século XIX. A troca para Jardim Botânico foi decidida em plebiscito e homenageia o parque, uma das paisagens mais bonitas da cidade.",
  "curiosidades": [
   "O bairro mudou de nome por plebiscito popular, em 1992.",
   "O Barão de Capanema era proprietário de grande parte das terras da região no século XIX."
  ],
  "lugares": [
   "Jardim Botânico Francisca Maria Garfunkel Rischbieter",
   "Capanema"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-jardim-botanico/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Jardim das Américas",
  "slug": "jardim-das-americas",
  "lat": -25.43456,
  "lon": -49.22987,
  "kmCic": 11.5,
  "regional": "Cajuru",
  "regionalPop": 214172,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cajuru/1172",
  "vizinhos": [
   {
    "name": "Jardim Social",
    "slug": "jardim-social",
    "km": 1.0
   },
   {
    "name": "Capão da Imbuia",
    "slug": "capao-da-imbuia",
    "km": 1.3
   },
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 1.6
   },
   {
    "name": "Tarumã",
    "slug": "taruma",
    "km": 1.6
   },
   {
    "name": "Cajuru",
    "slug": "cajuru",
    "km": 1.6
   }
  ],
  "origem": "Segundo o artigo, o nome foi escolhido pelos vereadores para homenagear as três partes do continente americano: América do Norte, Central e do Sul.",
  "curiosidades": [],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-jardim-das-americas/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Jardim Social",
  "slug": "jardim-social",
  "lat": -25.42659,
  "lon": -49.2351,
  "kmCic": 11.4,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Capão da Imbuia",
    "slug": "capao-da-imbuia",
    "km": 0.7
   },
   {
    "name": "Tarumã",
    "slug": "taruma",
    "km": 1.0
   },
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 1.0
   },
   {
    "name": "Jardim das Américas",
    "slug": "jardim-das-americas",
    "km": 1.0
   },
   {
    "name": "Alto da XV",
    "slug": "alto-da-xv",
    "km": 1.3
   }
  ],
  "origem": "Nas primeiras décadas do século XIX, a área era chamada popularmente de 'Morro do Querozene' e pertencia aos Altos do Itupava e à Colônia Argelina. Com a elitização da região, o apelido antigo foi esquecido, e o nome atual foi definido em 1975.",
  "curiosidades": [
   "O antigo apelido do bairro era 'Morro do Querozene'.",
   "Desde o século passado a região é estritamente residencial e hoje é apontada como um dos bairros mais nobres de Curitiba."
  ],
  "lugares": [
   "Altos do Itupava",
   "Colônia Argelina"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-jardim-social/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Juvevê",
  "slug": "juveve",
  "lat": -25.414,
  "lon": -49.26217,
  "kmCic": 9.8,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Cabral",
    "slug": "cabral",
    "km": 0.6
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 0.8
   },
   {
    "name": "Alto da Glória",
    "slug": "alto-da-gloria",
    "km": 0.9
   },
   {
    "name": "Ahú",
    "slug": "ahu",
    "km": 1.5
   },
   {
    "name": "Centro",
    "slug": "centro",
    "km": 2.2
   }
  ],
  "origem": "Juvevê seria uma adaptação de \"Yubebã\", palavra tupi traduzida como \"espinho chato\" ou \"rio do fruto espinhoso\", segundo o historiador Ermelino de Leão.",
  "curiosidades": [
   "Em 1693, a ata de medição do rocio da vila já citava as nascentes do Rio Juvevê como limite a nordeste.",
   "Moradores antigos contam que o rio era cercado de juvevês, uma árvore com espinhos."
  ],
  "lugares": [
   "Rio Juvevê"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-juveve/amp/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Lamenha Pequena",
  "slug": "lamenha-pequena",
  "lat": -25.35267,
  "lon": -49.35044,
  "kmCic": 13.1,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Santa Felicidade",
    "slug": "santa-felicidade",
    "km": 1.4
   },
   {
    "name": "São João",
    "slug": "sao-joao",
    "km": 6.2
   },
   {
    "name": "Cascatinha",
    "slug": "cascatinha",
    "km": 6.4
   },
   {
    "name": "Orleans",
    "slug": "orleans",
    "km": 7.1
   },
   {
    "name": "Cachoeira",
    "slug": "cachoeira",
    "km": 7.1
   }
  ],
  "origem": "O bairro tem origem na Colônia Lamenha, criada em 1876 e batizada em homenagem a Adolpho Lamenha Lins, que presidia a Província na época.",
  "curiosidades": [
   "A colônia foi dividida em 139 lotes, ocupados por 643 colonos poloneses.",
   "Ela ficava à beira da Estrada do Acunguy e se estendia por terras de Curitiba e Almirante Tamandaré.",
   "A colônia tinha duas seções: Lamenha Grande e Lamenha Pequena."
  ],
  "lugares": [
   "Colônia Lamenha",
   "Estrada do Acunguy",
   "Almirante Tamandaré",
   "Lamenha Grande"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-lamenha-pequena/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Lindóia",
  "slug": "lindoia",
  "lat": -25.47994,
  "lon": -49.27688,
  "kmCic": 6.2,
  "regional": "Pinheirinho",
  "regionalPop": 153098,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/pinheirinho/1177",
  "vizinhos": [
   {
    "name": "Fanny",
    "slug": "fanny",
    "km": 0.1
   },
   {
    "name": "Parolin",
    "slug": "parolin",
    "km": 1.5
   },
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 1.6
   },
   {
    "name": "Vila Izabel",
    "slug": "vila-izabel",
    "km": 1.8
   },
   {
    "name": "Água Verde",
    "slug": "agua-verde",
    "km": 2.1
   }
  ],
  "origem": "Segundo o artigo, 'Lindóia' significa 'rio que não se extravasa' em tupi-guarani.",
  "curiosidades": [
   "Antes de ser bairro, Lindóia já foi uma vila.",
   "A área fez parte das propriedades da família Hauer, mais precisamente de Ewaldo Hauer."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-lindoia/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Mercês",
  "slug": "merces",
  "lat": -25.41354,
  "lon": -49.28967,
  "kmCic": 7.9,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "São Francisco",
    "slug": "sao-francisco",
    "km": 0.9
   },
   {
    "name": "Bom Retiro",
    "slug": "bom-retiro",
    "km": 1.2
   },
   {
    "name": "Vista Alegre",
    "slug": "vista-alegre",
    "km": 1.5
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 2.2
   },
   {
    "name": "Centro",
    "slug": "centro",
    "km": 2.4
   }
  ],
  "origem": "O nome vem do latim 'merce', que quer dizer graça, benefício ou proteção. A escolha tem a ver com a fé dos moradores, que por mais de um século fizeram procissões em devoção a Nossa Senhora das Mercês.",
  "curiosidades": [
   "As procissões dedicadas a Nossa Senhora das Mercês foram mantidas pelos moradores por mais de cem anos."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-merces/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Mossunguê",
  "slug": "mossungue",
  "lat": -25.43021,
  "lon": -49.33092,
  "kmCic": 4.5,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Santo Inácio",
    "slug": "santo-inacio",
    "km": 1.1
   },
   {
    "name": "Campina do Siqueira",
    "slug": "campina-do-siqueira",
    "km": 1.4
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 1.7
   },
   {
    "name": "Bigorrilho",
    "slug": "bigorrilho",
    "km": 2.3
   },
   {
    "name": "Santa Quitéria",
    "slug": "santa-quiteria",
    "km": 2.9
   }
  ],
  "origem": "Mossunguê é um termo tupi-guarani; uma das leituras possíveis é 'lugar agitado', talvez porque os indígenas notavam ventanias frequentes na região.",
  "curiosidades": [
   "Muita gente insiste em chamar o bairro de Ecoville, embora o nome oficial seja Mossunguê."
  ],
  "lugares": [
   "Ecoville"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-mossungue/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Novo Mundo",
  "slug": "novo-mundo",
  "lat": -25.50407,
  "lon": -49.30162,
  "kmCic": 5.2,
  "regional": "Pinheirinho",
  "regionalPop": 153098,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/pinheirinho/1177",
  "vizinhos": [
   {
    "name": "Capão Raso",
    "slug": "capao-raso",
    "km": 1.0
   },
   {
    "name": "Pinheirinho",
    "slug": "pinheirinho",
    "km": 1.8
   },
   {
    "name": "Fazendinha",
    "slug": "fazendinha",
    "km": 2.1
   },
   {
    "name": "Portão",
    "slug": "portao",
    "km": 2.3
   },
   {
    "name": "Xaxim",
    "slug": "xaxim",
    "km": 2.8
   }
  ],
  "origem": "O imigrante Alberto Stenzoski abriu um armazém ao sul de Curitiba e o batizou de 'Novo Mundo'; com o tempo, o nome do comércio passou a identificar todo o bairro.",
  "curiosidades": [
   "Alberto Stenzoski chegou ao Brasil aos 14 anos e morou em Contenda e em Tomáz Coelho antes de se fixar ao sul de Curitiba.",
   "O armazém também servia de pousada, onde tropeiros acampavam com erva-mate, bois e porcos para vender na cidade.",
   "Do armazém e da pousada do tempo das carroças quase nada restou, a não ser o nome do bairro."
  ],
  "lugares": [
   "Contenda",
   "Tomáz Coelho",
   "Armazém Novo Mundo"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-novo-mundo/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Orleans",
  "slug": "orleans",
  "lat": -25.40795,
  "lon": -49.38494,
  "kmCic": 8.4,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Butiatuvinha",
    "slug": "butiatuvinha",
    "km": 0.5
   },
   {
    "name": "São Braz",
    "slug": "sao-braz",
    "km": 4.8
   },
   {
    "name": "Santo Inácio",
    "slug": "santo-inacio",
    "km": 4.9
   },
   {
    "name": "Mossunguê",
    "slug": "mossungue",
    "km": 6.0
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 6.1
   }
  ],
  "origem": "O nome homenageia o príncipe Luis Felipe de Orleans, o Conde D'Eu, marido da Princesa Isabel.",
  "curiosidades": [
   "A Colônia Orleans foi criada em dezembro de 1875, com 65 lotes.",
   "A colônia se formou ao longo da antiga Estrada do Mato Grosso, que hoje é a BR-277.",
   "Em 1880, o imperador Dom Pedro II visitou a colônia."
  ],
  "lugares": [
   "Colônia Orleans",
   "Estrada do Mato Grosso",
   "BR-277"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-orleans/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Parolin",
  "slug": "parolin",
  "lat": -25.46855,
  "lon": -49.26881,
  "kmCic": 6.9,
  "regional": "Fazendinha/Portão",
  "regionalPop": 203702,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/fazendinhaportao/1175",
  "vizinhos": [
   {
    "name": "Prado Velho",
    "slug": "prado-velho",
    "km": 1.3
   },
   {
    "name": "Fanny",
    "slug": "fanny",
    "km": 1.5
   },
   {
    "name": "Lindóia",
    "slug": "lindoia",
    "km": 1.5
   },
   {
    "name": "Hauer",
    "slug": "hauer",
    "km": 1.5
   },
   {
    "name": "Água Verde",
    "slug": "agua-verde",
    "km": 1.8
   }
  ],
  "origem": "O bairro carrega o sobrenome da família Parolin, que se estabeleceu na região. A história começa com o imigrante italiano Antônio Parolin, viúvo, que chegou ao Porto de Paranaguá em 1880 com sete filhos pequenos.",
  "curiosidades": [
   "Depois de alguns anos trabalhando como carpinteiros, os Parolin compraram terrenos na região.",
   "A família fundou uma firma de construção e uma serraria.",
   "Os Parolin ergueram uma casa em estilo europeu que, segundo a matéria, ainda existe no bairro."
  ],
  "lugares": [
   "Porto de Paranaguá"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-parolin/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Pilarzinho",
  "slug": "pilarzinho",
  "lat": -25.37962,
  "lon": -49.28608,
  "kmCic": 11.3,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "São Lourenço",
    "slug": "sao-lourenco",
    "km": 1.8
   },
   {
    "name": "Cachoeira",
    "slug": "cachoeira",
    "km": 1.9
   },
   {
    "name": "São João",
    "slug": "sao-joao",
    "km": 2.7
   },
   {
    "name": "Bom Retiro",
    "slug": "bom-retiro",
    "km": 2.8
   },
   {
    "name": "Abranches",
    "slug": "abranches",
    "km": 3.1
   }
  ],
  "origem": "Segundo o artigo, o bairro começou a se formar em 1792, com a construção da capelinha de Pilar; o texto liga o nome a essa capela, sem detalhar a etimologia.",
  "curiosidades": [
   "A capelinha de Pilar foi demolida em 1932, quando se construiu a capela atual.",
   "A Cruz do Pilarzinho vem dos primeiros colonizadores do Paraná, que a usavam como sinal de conquista e posse da terra.",
   "Feita de madeira, a cruz era sempre renovada pelos moradores e virou símbolo de fé e documento histórico."
  ],
  "lugares": [
   "Capelinha de Pilar",
   "Cruz do Pilarzinho"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-pilarzinho/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Pinheirinho",
  "slug": "pinheirinho",
  "lat": -25.52059,
  "lon": -49.30029,
  "kmCic": 6.7,
  "regional": "Pinheirinho",
  "regionalPop": 153098,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/pinheirinho/1177",
  "vizinhos": [
   {
    "name": "Novo Mundo",
    "slug": "novo-mundo",
    "km": 1.8
   },
   {
    "name": "Capão Raso",
    "slug": "capao-raso",
    "km": 2.8
   },
   {
    "name": "Xaxim",
    "slug": "xaxim",
    "km": 3.3
   },
   {
    "name": "Sítio Cercado",
    "slug": "sitio-cercado",
    "km": 3.4
   },
   {
    "name": "Fazendinha",
    "slug": "fazendinha",
    "km": 3.8
   }
  ],
  "origem": "O bairro se formou a partir da Fazenda Pinheirinho, que reuniu terras dos pioneiros da região. O nome vem dos muitos pinheiros do local, agrupados na entrada da fazenda e enfileirados nas divisas.",
  "curiosidades": [
   "O bairro já foi chamado de 'Capão do Alto' e de 'Capão dos Porcos'.",
   "Os pinheiros enfileirados serviam de marco para dividir os terrenos."
  ],
  "lugares": [
   "Fazenda Pinheirinho",
   "Capão do Alto",
   "Capão dos Porcos"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-pinheirinho/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Portão",
  "slug": "portao",
  "lat": -25.4834,
  "lon": -49.30079,
  "kmCic": 4.0,
  "regional": "Fazendinha/Portão",
  "regionalPop": 203702,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/fazendinhaportao/1175",
  "vizinhos": [
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 1.0
   },
   {
    "name": "Fazendinha",
    "slug": "fazendinha",
    "km": 1.4
   },
   {
    "name": "Vila Izabel",
    "slug": "vila-izabel",
    "km": 1.5
   },
   {
    "name": "Capão Raso",
    "slug": "capao-raso",
    "km": 1.6
   },
   {
    "name": "Novo Mundo",
    "slug": "novo-mundo",
    "km": 2.3
   }
  ],
  "origem": "Disputas entre lavradores e tropeiros pelos campos de criação de gado levaram à abertura de caminhos e à construção de cercas e portões na região. Com o vaivém e o comércio de animais vindos de Curitiba e dos Campos Gerais, instalou-se ali um posto de fiscalização, que acabou batizando o bairro de Portão.",
  "curiosidades": [
   "As cercas e portões da região nasceram de conflitos entre lavradores e tropeiros por áreas de pasto.",
   "O bairro era rota de passagem e venda de gado que vinha de Curitiba e dos Campos Gerais.",
   "Um posto de fiscalização do trânsito de animais funcionava na área e deu nome ao lugar."
  ],
  "lugares": [
   "Curitiba",
   "Campos Gerais"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-portao/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Prado Velho",
  "slug": "prado-velho",
  "lat": -25.45925,
  "lon": -49.26054,
  "kmCic": 7.8,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Parolin",
    "slug": "parolin",
    "km": 1.3
   },
   {
    "name": "Hauer",
    "slug": "hauer",
    "km": 1.6
   },
   {
    "name": "Guabirotuba",
    "slug": "guabirotuba",
    "km": 1.8
   },
   {
    "name": "Água Verde",
    "slug": "agua-verde",
    "km": 2.5
   },
   {
    "name": "Jardim Botânico",
    "slug": "jardim-botanico",
    "km": 2.5
   }
  ],
  "origem": "Prado quer dizer lugar plano, campina ou planície. A área era chamada de Prado e recebia as corridas de cavalo do antigo hipódromo da cidade; quando as corridas foram para o Hipódromo do Tarumã, inaugurado em 1955, o Prado Novo passou a ser lá e a região antiga virou Prado Velho.",
  "curiosidades": [
   "O antigo hipódromo de Curitiba funcionava na região, que era conhecida como Prado.",
   "Com a inauguração do Hipódromo do Tarumã em 1955, as corridas mudaram de endereço e o bairro ganhou o apelido de Prado Velho.",
   "É no Prado Velho que o rio Água Verde deságua no Rio Belém."
  ],
  "lugares": [
   "Hipódromo do Tarumã",
   "rio Água Verde",
   "Rio Belém"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/conheca-a-historia-do-nome-dos-bairros-de-curitiba/amp/",
   "label": "Bem Paraná, 21/04/2019"
  },
  "fonte2": ""
 },
 {
  "name": "Rebouças",
  "slug": "reboucas",
  "lat": -25.43581,
  "lon": -49.26575,
  "kmCic": 8.1,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Centro",
    "slug": "centro",
    "km": 1.1
   },
   {
    "name": "Alto da Glória",
    "slug": "alto-da-gloria",
    "km": 1.7
   },
   {
    "name": "Cristo Rei",
    "slug": "cristo-rei",
    "km": 1.8
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 1.9
   },
   {
    "name": "Alto da XV",
    "slug": "alto-da-xv",
    "km": 2.0
   }
  ],
  "origem": "O nome homenageia os irmãos engenheiros Antônio e André Rebouças, que chegaram ao Paraná no fim do século XIX para construir a ferrovia entre Curitiba e Paranaguá.",
  "curiosidades": [
   "Os engenheiros Antônio e André Rebouças vieram ao Paraná no final do século XIX para erguer a Estrada de Ferro Curitiba-Paranaguá.",
   "Por homenagear os dois irmãos, a rua do bairro se chama Engenheiros Rebouças, no plural, e não Engenheiro Rebouças, como muita gente fala."
  ],
  "lugares": [
   "Rua Engenheiros Rebouças",
   "Estrada de Ferro Curitiba-Paranaguá"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-reboucas/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Riviera",
  "slug": "riviera",
  "lat": -25.47669,
  "lon": -49.36174,
  "kmCic": 2.6,
  "regional": "CIC",
  "regionalPop": 187040,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cic/1174",
  "vizinhos": [
   {
    "name": "Augusta",
    "slug": "augusta",
    "km": 0.4
   },
   {
    "name": "CIC",
    "slug": "cic",
    "km": 2.6
   },
   {
    "name": "São Miguel",
    "slug": "sao-miguel",
    "km": 2.7
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 4.4
   },
   {
    "name": "Santa Quitéria",
    "slug": "santa-quiteria",
    "km": 4.7
   }
  ],
  "origem": "O bairro vem da antiga Colônia Riviérre, fundada em 1878 no Distrito da Nova Polônia, junto à Estrada de Mato Grosso. O presidente da Província, Lamenha Lins, escolheu o nome para reconhecer o trabalho do engenheiro Henrique Riviérre na colonização.",
  "curiosidades": [
   "A Colônia Riviérre foi criada em 1878, à beira da antiga Estrada de Mato Grosso, hoje BR-376.",
   "O engenheiro Henrique Riviérre comandou a comissão que mediu os lotes e assentou imigrantes no município de Curitiba.",
   "Quem batizou a colônia foi o presidente da Província, Lamenha Lins."
  ],
  "lugares": [
   "Colônia Riviérre",
   "Distrito da Nova Polônia",
   "Estrada de Mato Grosso",
   "BR-376"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-riviera/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Santa Cândida",
  "slug": "santa-candida",
  "lat": -25.35951,
  "lon": -49.23224,
  "kmCic": 16.2,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Boa Vista",
    "slug": "boa-vista",
    "km": 1.7
   },
   {
    "name": "Abranches",
    "slug": "abranches",
    "km": 3.0
   },
   {
    "name": "Barreirinha",
    "slug": "barreirinha",
    "km": 3.4
   },
   {
    "name": "Bacacheri",
    "slug": "bacacheri",
    "km": 3.5
   },
   {
    "name": "Atuba",
    "slug": "atuba",
    "km": 3.7
   }
  ],
  "origem": "O bairro nasceu de uma colônia fundada em 1875 pelo governo provincial, dentro de um plano de núcleos coloniais em volta de Curitiba. O nome lembra Cândida de Oliveira, esposa do presidente da província na época.",
  "curiosidades": [
   "A colônia que originou o bairro foi fundada em 1875 pelo governo da Província do Paraná.",
   "O homenageado de fato é Cândida de Oliveira, mulher do presidente da província, e não a santa.",
   "A Santa Cândida do calendário católico viveu em Nápoles, foi convertida pelo apóstolo Pedro e condenada à morte pelo Império Romano por não renunciar à fé."
  ],
  "lugares": [
   "Curitiba",
   "Nápoles"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-santa-candida/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Santa Felicidade",
  "slug": "santa-felicidade",
  "lat": -25.36375,
  "lon": -49.34408,
  "kmCic": 11.9,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Lamenha Pequena",
    "slug": "lamenha-pequena",
    "km": 1.4
   },
   {
    "name": "São João",
    "slug": "sao-joao",
    "km": 4.9
   },
   {
    "name": "Cascatinha",
    "slug": "cascatinha",
    "km": 5.0
   },
   {
    "name": "Pilarzinho",
    "slug": "pilarzinho",
    "km": 6.1
   },
   {
    "name": "Cachoeira",
    "slug": "cachoeira",
    "km": 6.4
   }
  ],
  "origem": "A colônia foi batizada de Santa Felicidade a pedido dos antigos donos das terras, como homenagem a Felicidade Borges.",
  "curiosidades": [
   "A ocupação mais forte da região começou em 1878, com a chegada de imigrantes italianos.",
   "Os italianos compraram terras no Taquaral, área que então pertencia ao Butiatuvinha.",
   "A área original da colônia foi repartida em 15 lotes."
  ],
  "lugares": [
   "Taquaral",
   "Butiatuvinha"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-santa-felicidade/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Santa Quitéria",
  "slug": "santa-quiteria",
  "lat": -25.45464,
  "lon": -49.32152,
  "kmCic": 2.4,
  "regional": "Fazendinha/Portão",
  "regionalPop": 203702,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/fazendinhaportao/1175",
  "vizinhos": [
   {
    "name": "Seminário",
    "slug": "seminario",
    "km": 1.7
   },
   {
    "name": "Campina do Siqueira",
    "slug": "campina-do-siqueira",
    "km": 1.8
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 2.1
   },
   {
    "name": "CIC",
    "slug": "cic",
    "km": 2.4
   },
   {
    "name": "Bigorrilho",
    "slug": "bigorrilho",
    "km": 2.8
   }
  ],
  "origem": "O nome Santa Quitéria aparece pela primeira vez em 1786, no levantamento feito para a Lista Nominativa da Vila, uma espécie de censo do período colonial. O texto não detalha por que o nome foi adotado.",
  "curiosidades": [
   "O primeiro registro do nome Santa Quitéria é de 1786, num censo da fase colonial.",
   "Santa Quitéria foi uma virgem e mártir do século II que vivia na Lusitânia.",
   "A devoção popular atribuiu a ela vários milagres."
  ],
  "lugares": [
   "Lusitânia"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-santa-quiteria/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Santo Inácio",
  "slug": "santo-inacio",
  "lat": -25.42363,
  "lon": -49.33926,
  "kmCic": 5.2,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Mossunguê",
    "slug": "mossungue",
    "km": 1.1
   },
   {
    "name": "Campo Comprido",
    "slug": "campo-comprido",
    "km": 2.2
   },
   {
    "name": "Campina do Siqueira",
    "slug": "campina-do-siqueira",
    "km": 2.5
   },
   {
    "name": "Cascatinha",
    "slug": "cascatinha",
    "km": 2.9
   },
   {
    "name": "Bigorrilho",
    "slug": "bigorrilho",
    "km": 3.3
   }
  ],
  "origem": "O bairro herdou o nome da Colônia Santo Inácio, criada em 1876 durante o governo do presidente da Província Adolpho Lamenha Lins. O santo homenageado é Inácio de Antioquia.",
  "curiosidades": [
   "A Colônia Santo Inácio surgiu em 1876, na gestão de Adolpho Lamenha Lins.",
   "Inácio de Antioquia foi bispo na Síria e discípulo do apóstolo João.",
   "Ele é apontado como o primeiro a escrever a expressão Igreja Católica."
  ],
  "lugares": [
   "Colônia Santo Inácio"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-santo-inacio/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "São Braz",
  "slug": "sao-braz",
  "lat": -25.42323,
  "lon": -49.42986,
  "kmCic": 10.7,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Butiatuvinha",
    "slug": "butiatuvinha",
    "km": 4.3
   },
   {
    "name": "Orleans",
    "slug": "orleans",
    "km": 4.8
   },
   {
    "name": "Riviera",
    "slug": "riviera",
    "km": 9.1
   },
   {
    "name": "Santo Inácio",
    "slug": "santo-inacio",
    "km": 9.1
   },
   {
    "name": "Augusta",
    "slug": "augusta",
    "km": 9.4
   }
  ],
  "origem": "O bairro ganhou esse nome por causa da forte devoção dos moradores ao santo.",
  "curiosidades": [
   "O santo homenageado nasceu na Armênia no fim do século III.",
   "Ele foi médico, sacerdote e bispo.",
   "É lembrado como protetor contra doenças da garganta e dos animais."
  ],
  "lugares": [
   "Armênia"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-sao-braz/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "São Francisco",
  "slug": "sao-francisco",
  "lat": -25.4192,
  "lon": -49.28359,
  "kmCic": 7.8,
  "regional": "Matriz",
  "regionalPop": 203704,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/matriz/1176",
  "vizinhos": [
   {
    "name": "Mercês",
    "slug": "merces",
    "km": 0.9
   },
   {
    "name": "Centro",
    "slug": "centro",
    "km": 1.5
   },
   {
    "name": "Centro Cívico",
    "slug": "centro-civico",
    "km": 1.5
   },
   {
    "name": "Bom Retiro",
    "slug": "bom-retiro",
    "km": 1.7
   },
   {
    "name": "Juvevê",
    "slug": "juveve",
    "km": 2.2
   }
  ],
  "origem": "O nome e a história do bairro estão diretamente ligados à Igreja da Ordem Terceira de São Francisco das Chagas.",
  "curiosidades": [
   "Foi nessa região que se fixaram os primeiros moradores de Curitiba.",
   "A Igreja da Ordem, como é conhecida, é o templo católico mais antigo da capital paranaense."
  ],
  "lugares": [
   "Igreja da Ordem Terceira de São Francisco das Chagas",
   "Igreja da Ordem"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-sao-francisco/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "São João",
  "slug": "sao-joao",
  "lat": -25.39321,
  "lon": -49.30833,
  "kmCic": 9.0,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Vista Alegre",
    "slug": "vista-alegre",
    "km": 1.6
   },
   {
    "name": "Cascatinha",
    "slug": "cascatinha",
    "km": 1.8
   },
   {
    "name": "Pilarzinho",
    "slug": "pilarzinho",
    "km": 2.7
   },
   {
    "name": "Bom Retiro",
    "slug": "bom-retiro",
    "km": 2.8
   },
   {
    "name": "Mercês",
    "slug": "merces",
    "km": 2.9
   }
  ],
  "origem": "Assim como Cascatinha e Butiatuvinha, o bairro surgiu da ocupação das terras da Colônia Santa Felicidade. O artigo apresenta João Evangelista como o santo associado ao nome, sem detalhar a escolha.",
  "curiosidades": [
   "Imigrantes italianos vindos de Gênova ocuparam as terras da Colônia Santa Felicidade em 1877.",
   "Segundo o artigo, a primeira capela do São João foi erguida em 1972.",
   "João Evangelista é apresentado como apóstolo e autor do Evangelho de João, de três epístolas e, pela tradição, do Apocalipse."
  ],
  "lugares": [
   "Cascatinha",
   "Butiatuvinha",
   "Colônia Santa Felicidade",
   "Gênova"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-sao-joao/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "São Lourenço",
  "slug": "sao-lourenco",
  "lat": -25.38469,
  "lon": -49.26876,
  "kmCic": 11.7,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Pilarzinho",
    "slug": "pilarzinho",
    "km": 1.8
   },
   {
    "name": "Ahú",
    "slug": "ahu",
    "km": 2.4
   },
   {
    "name": "Bom Retiro",
    "slug": "bom-retiro",
    "km": 2.6
   },
   {
    "name": "Abranches",
    "slug": "abranches",
    "km": 2.6
   },
   {
    "name": "Cachoeira",
    "slug": "cachoeira",
    "km": 2.7
   }
  ],
  "origem": "O bairro começou como um pequeno povoado à beira da Estrada do Assungüi. O artigo cita São Lourenço de Huesca, diácono de Roma e um dos mártires mais famosos da cidade, como o santo ligado ao nome.",
  "curiosidades": [
   "O povoado original ficava às margens da Estrada do Assungüi, hoje Rua Mateus Leme.",
   "A Fábrica Estearina Paranaense e o Curtume São Lourenço foram negócios importantes da região.",
   "O Curtume São Lourenço está entre os mais antigos de Curitiba."
  ],
  "lugares": [
   "Estrada do Assungüi",
   "Rua Mateus Leme",
   "Fábrica Estearina Paranaense",
   "Curtume São Lourenço"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-sao-lourenco/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "São Miguel",
  "slug": "sao-miguel",
  "lat": -25.49536,
  "lon": -49.34525,
  "kmCic": 2.9,
  "regional": "CIC",
  "regionalPop": 187040,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cic/1174",
  "vizinhos": [
   {
    "name": "Augusta",
    "slug": "augusta",
    "km": 2.3
   },
   {
    "name": "Riviera",
    "slug": "riviera",
    "km": 2.7
   },
   {
    "name": "CIC",
    "slug": "cic",
    "km": 2.9
   },
   {
    "name": "Fazendinha",
    "slug": "fazendinha",
    "km": 3.3
   },
   {
    "name": "Capão Raso",
    "slug": "capao-raso",
    "km": 3.8
   }
  ],
  "origem": "O nome do bairro faz referência ao arcanjo Miguel, apresentado como um dos anjos mais poderosos e o mais conhecido dos guerreiros de Deus contra o mal.",
  "curiosidades": [
   "O homenageado é o arcanjo Miguel, tido como o mais famoso combatente de Deus contra o mal."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-sao-miguel/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Seminário",
  "slug": "seminario",
  "lat": -25.45875,
  "lon": -49.3056,
  "kmCic": 3.4,
  "regional": "Fazendinha/Portão",
  "regionalPop": 203702,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/fazendinhaportao/1175",
  "vizinhos": [
   {
    "name": "Santa Quitéria",
    "slug": "santa-quiteria",
    "km": 1.7
   },
   {
    "name": "Vila Izabel",
    "slug": "vila-izabel",
    "km": 2.0
   },
   {
    "name": "Água Verde",
    "slug": "agua-verde",
    "km": 2.1
   },
   {
    "name": "Batel",
    "slug": "batel",
    "km": 2.2
   },
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 2.5
   }
  ],
  "origem": "O nome vem do antigo Colégio Internato Seminário, que funcionava na área.",
  "curiosidades": [
   "A pedra fundamental do Colégio Internato Seminário foi lançada em 1877.",
   "A cerimônia teve a presença do bispo Dom José de Camargo Barros.",
   "A instituição que deu nome ao bairro hoje se chama Colégio Paranaense."
  ],
  "lugares": [
   "Colégio Internato Seminário",
   "Colégio Paranaense"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-seminario/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Sítio Cercado",
  "slug": "sitio-cercado",
  "lat": -25.53885,
  "lon": -49.27295,
  "kmCic": 10.0,
  "regional": "Bairro Novo",
  "regionalPop": 143307,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/bairro-novo/1169",
  "vizinhos": [
   {
    "name": "Ganchinho",
    "slug": "ganchinho",
    "km": 2.4
   },
   {
    "name": "Alto Boqueirão",
    "slug": "alto-boqueirao",
    "km": 2.7
   },
   {
    "name": "Pinheirinho",
    "slug": "pinheirinho",
    "km": 3.4
   },
   {
    "name": "Umbará",
    "slug": "umbara",
    "km": 3.6
   },
   {
    "name": "Tatuquara",
    "slug": "tatuquara",
    "km": 3.8
   }
  ],
  "origem": "As terras de Laurindo Ferreira de Andrade eram, em boa parte, rodeadas por água, e daí surgiu o nome Sítio Cercado.",
  "curiosidades": [
   "Laurindo Ferreira de Andrade tinha 180 alqueires de terra ao sul de Curitiba.",
   "Nos anos 1940, os filhos dele venderam metade da área a leiteiros alemães do Boqueirão, e o restante foi vendido em 1952.",
   "A família ainda mantém alguns lotes onde ficava a casa original do sítio."
  ],
  "lugares": [
   "Curitiba",
   "Boqueirão"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-sitio-cercado/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Taboão",
  "slug": "taboao",
  "lat": -25.3398,
  "lon": -49.27432,
  "kmCic": 15.8,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Barreirinha",
    "slug": "barreirinha",
    "km": 1.7
   },
   {
    "name": "Cachoeira",
    "slug": "cachoeira",
    "km": 2.7
   },
   {
    "name": "Abranches",
    "slug": "abranches",
    "km": 2.7
   },
   {
    "name": "Pilarzinho",
    "slug": "pilarzinho",
    "km": 4.6
   },
   {
    "name": "Boa Vista",
    "slug": "boa-vista",
    "km": 4.6
   }
  ],
  "origem": "Nem os moradores mais antigos sabem ao certo de onde vem o nome. Há duas hipóteses sem confirmação: uma tromba d'água que teria caído no local ou uma tábua grossa.",
  "curiosidades": [
   "A origem do nome Taboão é um mistério até para os moradores mais antigos.",
   "Uma das versões fala de uma tromba d'água; a outra, de uma tábua grossa."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-taboao/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Tarumã",
  "slug": "taruma",
  "lat": -25.42024,
  "lon": -49.22807,
  "kmCic": 12.3,
  "regional": "Cajuru",
  "regionalPop": 214172,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cajuru/1172",
  "vizinhos": [
   {
    "name": "Capão da Imbuia",
    "slug": "capao-da-imbuia",
    "km": 0.3
   },
   {
    "name": "Cajuru",
    "slug": "cajuru",
    "km": 0.7
   },
   {
    "name": "Jardim Social",
    "slug": "jardim-social",
    "km": 1.0
   },
   {
    "name": "Jardim das Américas",
    "slug": "jardim-das-americas",
    "km": 1.6
   },
   {
    "name": "Hugo Lange",
    "slug": "hugo-lange",
    "km": 2.0
   }
  ],
  "origem": "O bairro foi batizado por causa da grande quantidade de árvores chamadas tarumã que existiam na região.",
  "curiosidades": [
   "Em 1950, a área ainda era formada por extensos campos e banhados.",
   "O desenvolvimento do bairro começou com a chegada do Jockey Club do Paraná."
  ],
  "lugares": [
   "Jockey Club do Paraná"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-taruma/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Tatuquara",
  "slug": "tatuquara",
  "lat": -25.55728,
  "lon": -49.30504,
  "kmCic": 10.2,
  "regional": "Tatuquara",
  "regionalPop": 103975,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/tatuquara/1179",
  "vizinhos": [
   {
    "name": "Umbará",
    "slug": "umbara",
    "km": 0.4
   },
   {
    "name": "Ganchinho",
    "slug": "ganchinho",
    "km": 2.6
   },
   {
    "name": "Campo de Santana",
    "slug": "campo-de-santana",
    "km": 3.5
   },
   {
    "name": "Sítio Cercado",
    "slug": "sitio-cercado",
    "km": 3.8
   },
   {
    "name": "Pinheirinho",
    "slug": "pinheirinho",
    "km": 4.1
   }
  ],
  "origem": "Tatuquara é uma palavra de origem tupi que quer dizer toca de tatu, formada pela junção de tatu com kûara, que significa toca.",
  "curiosidades": [
   "O nome indígena significa toca de tatu.",
   "Registros históricos descrevem uma paisagem sertaneja, com tatus, cotias, nhambus, gralhas-azuis e sítios."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-tatuquara/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Tingui",
  "slug": "tingui",
  "lat": -25.39515,
  "lon": -49.2255,
  "kmCic": 14.0,
  "regional": "Boa Vista",
  "regionalPop": 249853,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boa-vista/1170",
  "vizinhos": [
   {
    "name": "Bacacheri",
    "slug": "bacacheri",
    "km": 1.6
   },
   {
    "name": "Bairro Alto",
    "slug": "bairro-alto",
    "km": 2.0
   },
   {
    "name": "Atuba",
    "slug": "atuba",
    "km": 2.1
   },
   {
    "name": "Tarumã",
    "slug": "taruma",
    "km": 2.8
   },
   {
    "name": "Ahú",
    "slug": "ahu",
    "km": 3.0
   }
  ],
  "origem": "O bairro começou como Vila Tingui, nome tirado dos índios Tinguis, que habitavam boa parte da Região Metropolitana. Eram um povo pacífico e próximo da natureza.",
  "curiosidades": [
   "Os Tinguis não hostilizaram os exploradores brancos que buscavam ouro.",
   "Eles trabalharam na mineração e na criação de gado, entre outras tarefas.",
   "Deixaram uma grande descendência mestiça na região."
  ],
  "lugares": [
   "Vila Tingui",
   "Região Metropolitana"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-tingui/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Uberaba",
  "slug": "uberaba",
  "lat": -25.46383,
  "lon": -49.23092,
  "kmCic": 10.7,
  "regional": "Cajuru",
  "regionalPop": 214172,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/cajuru/1172",
  "vizinhos": [
   {
    "name": "Jardim Botânico",
    "slug": "jardim-botanico",
    "km": 2.1
   },
   {
    "name": "Guabirotuba",
    "slug": "guabirotuba",
    "km": 2.2
   },
   {
    "name": "Hauer",
    "slug": "hauer",
    "km": 2.5
   },
   {
    "name": "Prado Velho",
    "slug": "prado-velho",
    "km": 3.0
   },
   {
    "name": "Jardim das Américas",
    "slug": "jardim-das-americas",
    "km": 3.3
   }
  ],
  "origem": "O nome é de origem indígena e significa rio de águas claras e cristalinas, ou simplesmente rio claro.",
  "curiosidades": [
   "Em 1945, a área entre a BR-116 e São José dos Pinhais era mata virgem, bem diferente do bairro atual.",
   "Uma única estrada cortava a mata rumo a São José dos Pinhais e Santa Catarina, e ela é hoje a Avenida Salgado Filho.",
   "A Avenida Salgado Filho divide o bairro em duas partes, o Uberaba de cima e o de baixo."
  ],
  "lugares": [
   "BR-116",
   "São José dos Pinhais",
   "Santa Catarina",
   "Avenida Salgado Filho"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-uberaba/amp/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Umbará",
  "slug": "umbara",
  "lat": -25.55798,
  "lon": -49.3016,
  "kmCic": 10.4,
  "regional": "Bairro Novo",
  "regionalPop": 143307,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/bairro-novo/1169",
  "vizinhos": [
   {
    "name": "Tatuquara",
    "slug": "tatuquara",
    "km": 0.4
   },
   {
    "name": "Ganchinho",
    "slug": "ganchinho",
    "km": 2.3
   },
   {
    "name": "Sítio Cercado",
    "slug": "sitio-cercado",
    "km": 3.6
   },
   {
    "name": "Campo de Santana",
    "slug": "campo-de-santana",
    "km": 3.6
   },
   {
    "name": "Pinheirinho",
    "slug": "pinheirinho",
    "km": 4.2
   }
  ],
  "origem": "Pela tradição oral, o nome vem do solo argiloso da região: na chuva, os caminhos viravam puro barro, e a expressão um bará, ou seja, um barro só, acabou dando nome ao bairro.",
  "curiosidades": [
   "O nome Umbará nasceu, segundo a tradição oral, dos caminhos enlameados em dias de chuva."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-umbara/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Vila Izabel",
  "slug": "vila-izabel",
  "lat": -25.47182,
  "lon": -49.29221,
  "kmCic": 4.5,
  "regional": "Fazendinha/Portão",
  "regionalPop": 203702,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/fazendinhaportao/1175",
  "vizinhos": [
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 0.8
   },
   {
    "name": "Água Verde",
    "slug": "agua-verde",
    "km": 1.2
   },
   {
    "name": "Portão",
    "slug": "portao",
    "km": 1.5
   },
   {
    "name": "Fanny",
    "slug": "fanny",
    "km": 1.7
   },
   {
    "name": "Lindóia",
    "slug": "lindoia",
    "km": 1.8
   }
  ],
  "origem": "O nome homenageia Isabel de Aragão, rainha de Portugal, com a grafia antiga Izabel. A origem do bairro também se liga a Raimundo Vasconcelos, que batizou sua leiteria de Vacaria Vila Isabel em homenagem à mãe.",
  "curiosidades": [
   "Isabel de Aragão foi declarada santa em 1625 pelo Papa Urbano VIII.",
   "O cearense Raimundo Vasconcelos chegou a Curitiba em 1890, comprou uma propriedade e montou uma leiteria.",
   "A leiteria se chamava Vacaria Vila Isabel."
  ],
  "lugares": [
   "Vacaria Vila Isabel"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-vila-izabel/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Vista Alegre",
  "slug": "vista-alegre",
  "lat": -25.40645,
  "lon": -49.30188,
  "kmCic": 7.9,
  "regional": "Santa Felicidade",
  "regionalPop": 128101,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/santa-felicidade/1178",
  "vizinhos": [
   {
    "name": "Mercês",
    "slug": "merces",
    "km": 1.5
   },
   {
    "name": "São João",
    "slug": "sao-joao",
    "km": 1.6
   },
   {
    "name": "Bom Retiro",
    "slug": "bom-retiro",
    "km": 1.9
   },
   {
    "name": "Cascatinha",
    "slug": "cascatinha",
    "km": 2.0
   },
   {
    "name": "São Francisco",
    "slug": "sao-francisco",
    "km": 2.3
   }
  ],
  "origem": "O bairro fica no alto de uma colina. Um pioneiro construiu ali sua casa e escreveu Vista Alegre na fachada, que era o nome de sua conhecida propriedade rural, e o nome se espalhou para todo o bairro.",
  "curiosidades": [
   "O bairro está no topo de uma colina.",
   "O nome veio da inscrição Vista Alegre na fachada da casa de um pioneiro.",
   "A propriedade rural desse pioneiro era muito conhecida na região."
  ],
  "lugares": [],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-vista-alegre/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 },
 {
  "name": "Xaxim",
  "slug": "xaxim",
  "lat": -25.50332,
  "lon": -49.27326,
  "kmCic": 7.4,
  "regional": "Boqueirão",
  "regionalPop": 186766,
  "regionalUrl": "https://regionais.curitiba.pr.gov.br/conteudo/boqueirao/1171",
  "vizinhos": [
   {
    "name": "Lindóia",
    "slug": "lindoia",
    "km": 2.6
   },
   {
    "name": "Fanny",
    "slug": "fanny",
    "km": 2.7
   },
   {
    "name": "Novo Mundo",
    "slug": "novo-mundo",
    "km": 2.8
   },
   {
    "name": "Pinheirinho",
    "slug": "pinheirinho",
    "km": 3.3
   },
   {
    "name": "Guaíra",
    "slug": "guaira",
    "km": 3.4
   }
  ],
  "origem": "O nome vem de uma porteira cujo batedor era feito de xaxim, na divisa entre o povoado e a fazenda Boqueirão. As terras também eram marcadas por valas plantadas com xaxim, o que firmou o nome.",
  "curiosidades": [
   "O antigo povoado ficava onde hoje passa a Rua Francisco Derosso.",
   "Ao lado do povoado existia a fazenda Boqueirão.",
   "Os limites das terras eram marcados com valas plantadas de xaxim."
  ],
  "lugares": [
   "Rua Francisco Derosso",
   "Fazenda Boqueirão"
  ],
  "fonte": {
   "url": "https://www.bemparana.com.br/noticias/parana/a-historia-do-nome-do-bairro-xaxim/",
   "label": "Bem Paraná, 27/03/2022"
  },
  "fonte2": ""
 }
];

export const RMC_CIDADES: CidadeInfo[] = [
 {
  "name": "São José dos Pinhais",
  "slug": "sao-jose-dos-pinhais",
  "kmCic": 15.1,
  "pop": 329222,
  "popFonte": "https://www.parana.pr.gov.br/aen/Noticia/Censo-2022-confira-principais-novidades-e-mudancas-populacionais-do-Parana",
  "emancipacao": "Elevada a vila pela Lei Provincial nº 10, de 16/07/1852 (desmembrada de Curitiba); instalação em 08/01/1853; virou cidade e recebeu o nome atual pela Lei Estadual nº 259, de 27/12/1897",
  "gentilico": "são-joseense",
  "origem": "",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/visualizacao/dtb/parana/saojosedospinhais.pdf",
  "curiosidades": [
   {
    "texto": "Mineradores paulistas chegaram às jazidas do rio São João em 1642, e esse núcleo, chamado em documentos antigos de 'Arraial Grande', é tido como o primeiro povoado do planalto curitibano.",
    "fonte": "https://biblioteca.ibge.gov.br/visualizacao/dtb/parana/saojosedospinhais.pdf"
   },
   {
    "texto": "O arraial começou com uma doação de terras feita por Antônio Taques e a esposa a uma imagem do Bom Jesus dos Perdões, que deu o primeiro nome ao lugar.",
    "fonte": "https://biblioteca.ibge.gov.br/visualizacao/dtb/parana/saojosedospinhais.pdf"
   },
   {
    "texto": "Até 1897 a vila se chamava São Paulo; só então passou a se chamar São José dos Pinhais, e mais tarde Tijucas do Sul (1951) e Mandirituba (1960) saíram do seu território.",
    "fonte": "https://biblioteca.ibge.gov.br/visualizacao/dtb/parana/saojosedospinhais.pdf"
   }
  ]
 },
 {
  "name": "Araucária",
  "slug": "araucaria",
  "kmCic": 14.5,
  "pop": 151666,
  "popFonte": "https://www.parana.pr.gov.br/aen/Noticia/Censo-2022-confira-principais-novidades-e-mudancas-populacionais-do-Parana",
  "emancipacao": "Elevada a vila pelo Decreto Estadual nº 40, de 11/02/1890; instalação em 01/03/1890",
  "gentilico": "araucariano",
  "origem": "A região era chamada Tindiqüera, nome de uma grande aldeia indígena; a freguesia nasceu como Nossa Senhora dos Remédios do Yguassú e o município passou a se chamar Araucária em 1890.",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?view=detalhes&id=34002",
  "curiosidades": [
   {
    "texto": "Antes de ganhar o nome atual, a área era conhecida como Tindiqüera, por causa de uma grande aldeia indígena.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?view=detalhes&id=34002"
   },
   {
    "texto": "A imigração começou em 1876 com poloneses, seguidos por alemães, italianos e ucranianos; os japoneses chegaram a partir dos anos 1950.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?view=detalhes&id=34002"
   },
   {
    "texto": "O município nasceu de um abaixo-assinado levado ao governador pelo Major Sezino Pereira de Souza e redigido pelo médico Victor do Amaral.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?view=detalhes&id=34002"
   }
  ]
 },
 {
  "name": "Colombo",
  "slug": "colombo",
  "kmCic": 22.7,
  "pop": 232056,
  "popFonte": "https://www.parana.pr.gov.br/aen/Noticia/Censo-2022-confira-principais-novidades-e-mudancas-populacionais-do-Parana",
  "emancipacao": "Elevada a vila pelo Decreto nº 11, de 08/01/1890 (desmembrada de Curitiba); recriada como município pelo Decreto Estadual nº 199, de 30/10/1943",
  "gentilico": "colombense",
  "origem": "A localidade era a Colônia Alfredo Chaves; em 1890 um decreto republicano trocou o nome para Colombo, em homenagem a Cristóvão Colombo.",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34058&view=detalhes",
  "curiosidades": [
   {
    "texto": "A cidade foi fundada por 162 imigrantes italianos liderados pelo padre Angelo Cavalli, que primeiro ficaram em Morretes e depois subiram a Serra do Mar.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34058&view=detalhes"
   },
   {
    "texto": "Colombo já se chamou Capivari (1932), voltou ao nome original em 1933, foi extinto e anexado a Curitiba em 1938 e só reapareceu como município em 1943.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34058&view=detalhes"
   }
  ]
 },
 {
  "name": "Campo Largo",
  "slug": "campo-largo",
  "kmCic": 19.3,
  "pop": 136327,
  "popFonte": "https://www.parana.pr.gov.br/aen/Noticia/Censo-2022-confira-principais-novidades-e-mudancas-populacionais-do-Parana",
  "emancipacao": "Elevada a vila pela Lei Provincial nº 219, de 02/04/1870 (desmembrada de Curitiba); instalação em 23/02/1871; cidade pela Lei Provincial nº 685, de 06/11/1882",
  "gentilico": "campo-larguense",
  "origem": "",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo?id=34039&view=detalhes",
  "curiosidades": [
   {
    "texto": "Em 1819 o capitão Antônio da Costa doou parte da sua propriedade para formar o povoado que deu origem à cidade.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo?id=34039&view=detalhes"
   },
   {
    "texto": "A formação de Campo Largo veio do ciclo do ouro, da pecuária e dos pousos de tropeiros a caminho de São Paulo, com forte presença de poloneses e italianos.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo?id=34039&view=detalhes"
   },
   {
    "texto": "O antigo distrito de João Eugênio virou Balsa Nova em 1954 e, em 1961, separou-se de Campo Largo junto com São Luiz do Purunã.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo?id=34039&view=detalhes"
   }
  ]
 },
 {
  "name": "Fazenda Rio Grande",
  "slug": "fazenda-rio-grande",
  "kmCic": 21.6,
  "pop": 148873,
  "popFonte": "https://www.parana.pr.gov.br/aen/Noticia/Censo-2022-confira-principais-novidades-e-mudancas-populacionais-do-Parana",
  "emancipacao": "Elevada a município pela Lei Estadual nº 9.213, de 26/01/1990 (desmembrada de Mandirituba); instalação em 01/01/1993",
  "gentilico": "fazendense",
  "origem": "O nome vem de duas fazendas da região, a Capocu e a Rio Grande (ou Grande Rio), que cresceu às margens do Rio Iguaçu; os dois povoados passaram a ser chamados de Fazenda Rio Grande.",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?id=34088&view=detalhes",
  "curiosidades": [
   {
    "texto": "Antes das fazendas, a área era território indígena, onde ficava a aldeia Capocu, que acabou dando nome a uma das fazendas.",
    "fonte": "https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?id=34088&view=detalhes"
   },
   {
    "texto": "O território já pertenceu a São José dos Pinhais e depois a Mandirituba, até virar município em 1990.",
    "fonte": "https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?id=34088&view=detalhes"
   }
  ]
 },
 {
  "name": "Piraquara",
  "slug": "piraquara",
  "kmCic": 27.8,
  "pop": 118730,
  "popFonte": "https://www.parana.pr.gov.br/aen/Noticia/Censo-2022-confira-principais-novidades-e-mudancas-populacionais-do-Parana",
  "emancipacao": "Elevada a vila com o nome de Deodoro pelo Decreto Estadual nº 17, de 10/01/1890; instalação em 29/01/1890; passou a se chamar Piraquara pela Lei Estadual nº 2.645, de 10/04/1929",
  "gentilico": "piraquarense",
  "origem": "",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?view=detalhes&id=34239",
  "curiosidades": [
   {
    "texto": "Até 1929 a cidade se chamava Deodoro; só então adotou o nome Piraquara.",
    "fonte": "https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?view=detalhes&id=34239"
   },
   {
    "texto": "Em 1878 foi fundada a Colônia Santa Maria do Novo Tirol, com 351 imigrantes italianos vindos da região de Trento.",
    "fonte": "https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?view=detalhes&id=34239"
   },
   {
    "texto": "A estação da Estrada de Ferro Paranaguá–Curitiba, aberta em 1880, foi decisiva para o crescimento da cidade.",
    "fonte": "https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?view=detalhes&id=34239"
   }
  ]
 },
 {
  "name": "Pinhais",
  "slug": "pinhais",
  "kmCic": 14.8,
  "pop": 127019,
  "popFonte": "https://www.ibge.gov.br/cidades-e-estados/pr/pinhais.html",
  "emancipacao": "Elevada a município pela Lei Estadual nº 9.906, de 18/03/1992 (desmembrada de Piraquara); instalação em 01/01/1993",
  "gentilico": "pinhaiense",
  "origem": "",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34234&view=detalhes",
  "curiosidades": [
   {
    "texto": "A estação ferroviária e a cerâmica da família Torres, aberta em 1898, formaram o primeiro núcleo da cidade, e a região da estação é considerada o 'Marco Zero' de Pinhais.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34234&view=detalhes"
   },
   {
    "texto": "Em 1674 o capitão-povoador Antonio Martins Leme pediu uma sesmaria entre os rios Palmital e Atuba, um dos registros mais antigos da área.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34234&view=detalhes"
   },
   {
    "texto": "Imigrantes italianos fundaram ali a Colônia Novo Tirol; Pinhais foi distrito de Piraquara até se emancipar em 1992.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34234&view=detalhes"
   }
  ]
 },
 {
  "name": "Quatro Barras",
  "slug": "quatro-barras",
  "kmCic": 28.6,
  "pop": 24191,
  "popFonte": "https://www.ibge.gov.br/cidades-e-estados/pr/quatro-barras.html",
  "emancipacao": "Criada pela Lei Estadual nº 4.338, de 25/01/1961 (desmembrada de Campina Grande do Sul e Piraquara); instalação em 09/11/1961",
  "gentilico": "quatro-barrense",
  "origem": "",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34361&view=detalhes",
  "curiosidades": [
   {
    "texto": "A Estrada da Graciosa, que pode ter seguido uma antiga trilha indígena até o litoral, virou em 1873 a primeira estrada para carroças da Província do Paraná.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34361&view=detalhes"
   },
   {
    "texto": "Dois sítios arqueológicos mostram que povos indígenas Jê e Tupi-Guarani viviam na região antes dos colonizadores.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34361&view=detalhes"
   },
   {
    "texto": "Em 1887 a Colônia Maria José recebeu imigrantes italianos, e depois vieram também austríacos, poloneses e alemães.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34361&view=detalhes"
   }
  ]
 },
 {
  "name": "Campo Magro",
  "slug": "campo-magro",
  "kmCic": 16.0,
  "pop": 30160,
  "popFonte": "https://www.ibge.gov.br/cidades-e-estados/pr/campo-magro.html",
  "emancipacao": "Elevada a município pela Lei Estadual nº 11.221, de 11/12/1995 (desmembrada de Almirante Tamandaré); instalação em 01/01/1997",
  "gentilico": "campomagrense",
  "origem": "",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34040&view=detalhes",
  "curiosidades": [
   {
    "texto": "O município abriga o observatório astronômico do Paraná, escolhido para lá pela grande área verde e pelo céu com pouca poluição.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34040&view=detalhes"
   },
   {
    "texto": "Mais de 90% do território é área de mananciais, e os repasses pela preservação são a principal fonte de receita da prefeitura.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34040&view=detalhes"
   },
   {
    "texto": "A região da Conceição, o 'Descoberto da Conceição', teve lavras de ouro, com mina descoberta por volta de 1680 pelo capitão Salvador Jorge Velho.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34040&view=detalhes"
   }
  ]
 },
 {
  "name": "Mandirituba",
  "slug": "mandirituba",
  "kmCic": 34.1,
  "pop": 27439,
  "popFonte": "https://www.ibge.gov.br/cidades-e-estados/pr/mandirituba.html",
  "emancipacao": "Elevada a município pela Lei Estadual nº 4.245, de 25/07/1960 (desmembrada de São José dos Pinhais); instalação em 15/11/1961",
  "gentilico": "mandiritubense",
  "origem": "Quando virou distrito, em 1909, o lugarejo chamado Estrada de Mandirituba teve o nome encurtado para Mandirituba.",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo?id=34173&view=detalhes",
  "curiosidades": [
   {
    "texto": "A antiga Estrada da Mata, que ligava os Campos Gerais aos Campos de Lages, fez surgir muitas propriedades rurais na região.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo?id=34173&view=detalhes"
   },
   {
    "texto": "Em 1900 a empresa Irmãos Bettega abriu uma serraria na Fazenda Rio Grande e construiu ali as primeiras casas de comércio e uma escola.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo?id=34173&view=detalhes"
   },
   {
    "texto": "Fazenda Rio Grande foi distrito de Mandirituba de 1981 até se emancipar em 1990.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo?id=34173&view=detalhes"
   }
  ]
 },
 {
  "name": "Almirante Tamandaré",
  "slug": "almirante-tamandare",
  "kmCic": 17.2,
  "pop": 119825,
  "popFonte": "https://www.ibge.gov.br/cidades-e-estados/pr/almirante-tamandare.html",
  "emancipacao": "Elevada a vila como Conceição do Cercado pela Lei Provincial nº 957, de 28/10/1889; extinta em 1938 e recriada pela Lei Estadual nº 2, de 10/10/1947 (reinstalada em 06/11/1947)",
  "gentilico": "tamandareense",
  "origem": "Em 1890 a vila de Conceição do Cercado passou a se chamar Tamandaré, em homenagem ao Almirante Marquês de Tamandaré, patrono da Marinha; o nome atual, Almirante Tamandaré, veio em 1956.",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=33988&view=detalhes",
  "curiosidades": [
   {
    "texto": "A cidade já teve cinco nomes: Santana de Pacatuba, Conceição do Cercado, Tamandaré, Timoneira e, desde 1956, Almirante Tamandaré.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=33988&view=detalhes"
   },
   {
    "texto": "Segundo o IBGE, foi o último município criado no Paraná ainda no tempo do Império.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=33988&view=detalhes"
   },
   {
    "texto": "Em 1938 o município foi extinto e anexado a Curitiba, voltando a existir só em 1947.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=33988&view=detalhes"
   }
  ]
 },
 {
  "name": "Campina Grande do Sul",
  "slug": "campina-grande-do-sul",
  "kmCic": 33.8,
  "pop": 47825,
  "popFonte": "https://www.ibge.gov.br/cidades-e-estados/pr/campina-grande-do-sul.html",
  "emancipacao": "Elevada a vila pela Lei Provincial nº 762, de 26/11/1883 (instalação em 22/03/1884); recriada como município (Timbu) pela Lei Estadual nº 790, de 14/11/1951; nome atual pela Lei Estadual nº 2.593, de 07/02/1956",
  "gentilico": "campinense-do-sul",
  "origem": "O nome vem da paisagem de campinas da região; o 'do Sul' foi acrescentado para diferenciar da Campina Grande da Paraíba.",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?view=detalhes&id=34036",
  "curiosidades": [
   {
    "texto": "A cidade já se chamou Glicério (1890), Campina Grande (1891) e Timbu (1943) antes de voltar a ser Campina Grande do Sul em 1956.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?view=detalhes&id=34036"
   },
   {
    "texto": "Em 1883 os fundadores do povoado doaram o terreno para a igreja de São João Batista, padroeiro da cidade.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?view=detalhes&id=34036"
   },
   {
    "texto": "Em 1938 o município foi extinto e anexado a Piraquara, voltando a ter prefeitura própria só em 1951.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?view=detalhes&id=34036"
   }
  ]
 },
 {
  "name": "Balsa Nova",
  "slug": "balsa-nova",
  "kmCic": 31.7,
  "pop": 0,
  "popFonte": "",
  "emancipacao": "Elevada a município pela Lei Estadual nº 4.338, de 25/01/1961 (desmembrada de Campo Largo); instalação em 04/11/1961",
  "gentilico": "balsa-novense",
  "origem": "A região se chamava Rodeio, pelos rodeios dos criadores de gado; com a nova balsa de travessia do Rio Iguaçu virando ponto de referência, o lugar passou a ser chamado Balsa Nova (nome oficial do distrito desde 1954).",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34007&view=detalhes",
  "curiosidades": [
   {
    "texto": "A primeira balsa sobre o Rio Iguaçu, montada por Galdino Chaves em 1886 com quatro canoas e uma corrente, foi levada por uma grande enchente.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34007&view=detalhes"
   },
   {
    "texto": "Em 1891, durante as obras da ferrovia, foi construída uma balsa moderna com cabo de aço, que acabou dando nome à cidade.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34007&view=detalhes"
   },
   {
    "texto": "Uma capela do início do século XVIII é a construção mais antiga do município e é tombada como patrimônio histórico.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34007&view=detalhes"
   }
  ]
 },
 {
  "name": "Rio Branco do Sul",
  "slug": "rio-branco-do-sul",
  "kmCic": 31.4,
  "pop": 0,
  "popFonte": "",
  "emancipacao": "Elevada a vila pela Lei Provincial nº 262, de 03/04/1871; extinta em 1938 e recriada como município pela Lei Estadual nº 2, de 10/10/1947",
  "gentilico": "rio-branquense",
  "origem": "O povoado nasceu por volta de 1790 como Nossa Senhora do Amparo de Vutuverava; o nome atual homenageia o Barão do Rio Branco, e o 'do Sul' o diferencia da capital do Acre.",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/visualizacao/dtb/parana/riobrancodosul.pdf",
  "curiosidades": [
   {
    "texto": "A cidade já foi Votuverava, virou Rio Branco em 1908, voltou a ser Votuverava em 1943 e só ganhou o nome Rio Branco do Sul em 1947.",
    "fonte": "https://biblioteca.ibge.gov.br/visualizacao/dtb/parana/riobrancodosul.pdf"
   },
   {
    "texto": "Entre 1938 e 1947 o município deixou de existir e seu território ficou anexado a Cerro Azul.",
    "fonte": "https://biblioteca.ibge.gov.br/visualizacao/dtb/parana/riobrancodosul.pdf"
   },
   {
    "texto": "A fábrica de cimento da Votorantim na cidade completou 66 anos em 2016, ou seja, funciona desde por volta de 1950, e emprega sobretudo gente da própria região (texto de divulgação da empresa).",
    "fonte": "https://www.bemparana.com.br/publicacao/peoplesa/unidade-da-votorantim-cimentos-em-rio-branco-do-sul-completa-66-anos/"
   }
  ]
 },
 {
  "name": "Itaperuçu",
  "slug": "itaperucu",
  "kmCic": 27.9,
  "pop": 0,
  "popFonte": "",
  "emancipacao": "Elevada a município pela Lei Estadual nº 9.437, de 09/11/1990 (desmembrada de Rio Branco do Sul); instalação em 01/01/1993",
  "gentilico": "itaperuçuense",
  "origem": "",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/visualizacao/dtb/parana/itaperucu.pdf",
  "curiosidades": []
 },
 {
  "name": "Tijucas do Sul",
  "slug": "tijucas-do-sul",
  "kmCic": 53.2,
  "pop": 17621,
  "popFonte": "https://www.citypopulation.de/en/brazil/parana/4127601__tijucas_do_sul",
  "emancipacao": "Elevada a município pela Lei Estadual nº 790, de 14/11/1951; instalação em 14/12/1952",
  "gentilico": "tijuquense ou tijucano",
  "origem": "O nome vem das áreas de barro preto que os indígenas chamavam de 'tijuca'; o 'do Sul' foi acrescentado porque Santa Catarina já tinha uma cidade chamada Tijucas.",
  "fonteOrigem": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34341&view=detalhes",
  "curiosidades": [
   {
    "texto": "Na Revolução Federalista de 1893, a região teve combates que duraram oito dias seguidos.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34341&view=detalhes"
   },
   {
    "texto": "O Caminho dos Ambrósios, que cruzava o território, era a trilha usada para levar mercadorias entre Curitiba e São Francisco do Sul.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34341&view=detalhes"
   },
   {
    "texto": "O antigo distrito de Ambrósio virou Tijucas em 1938, Aruatã em 1943 e, por fim, Tijucas do Sul em 1951.",
    "fonte": "https://biblioteca.ibge.gov.br/biblioteca-catalogo.html?id=34341&view=detalhes"
   }
  ]
 }
];
