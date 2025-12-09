// Backend de dados simulado - Em produção, isso viria de uma API
const starWarsData = {
    sabres: [
        {
            id: 1,
            name: "Lightsaber de Luke Skywalker",
            type: "Sabre de Luz Azul",
            description: "O icônico sabre de luz azul que pertenceu a Anakin Skywalker e foi passado para Luke por Obi-Wan Kenobi. Este sabre representa esperança e o legado Jedi.",
            image: "/img/Luke Sabre.jpg",
            owner: "Luke Skywalker",
            color: "Azul",
            crystal: "Cristal Kyber",
            origin: "Construído por Anakin Skywalker",
            addedBy: "system",
            addedAt: new Date().toISOString()
        },
        {
            id: 2,
            name: "Lightsaber de Darth Vader",
            type: "Sabre de Luz Vermelho",
            description: "O sinistro sabre vermelho empunhado por Darth Vader, símbolo do Lado Sombrio da Força e do poder do Império.",
            image: "/img/Darth Sabre.jpg",
            owner: "Darth Vader",
            color: "Vermelho",
            crystal: "Cristal Kyber Corrompido",
            origin: "Construído após a queda ao Lado Sombrio",
            addedBy: "system",
            addedAt: new Date().toISOString()
        },
        {
            id: 3,
            name: "Lightsaber de Mace Windu",
            type: "Sabre de Luz Roxo",
            description: "Único sabre de luz roxo conhecido, empunhado pelo poderoso Mestre Jedi Mace Windu.",
            image: "/img/Mace Sabre.jpg",
            owner: "Mace Windu",
            color: "Roxo",
            crystal: "Cristal Kyber Raro",
            origin: "Construído por Mace Windu",
            addedBy: "system",
            addedAt: new Date().toISOString()
        },
        {
            id: 4,
            name: "Lightsaber de Yoda",
            type: "Sabre de Luz Verde",
            description: "O pequeno mas poderoso sabre de luz do Grão-Mestre Yoda, perfeitamente proporcional ao seu tamanho.",
            image: "/img/Yoda Sabre.jpg",
            owner: "Yoda",
            color: "Verde",
            crystal: "Cristal Kyber",
            origin: "Construído por Yoda",
            addedBy: "system",
            addedAt: new Date().toISOString()
        },
        {
            id: 5,
            name: "Lightsaber de Obi-Wan Kenobi",
            type: "Sabre de Luz Azul",
            description: "O elegante sabre azul do Mestre Jedi Obi-Wan Kenobi, símbolo de sabedoria e habilidade em combate.",
            image: "/img/Memerson.png",
            owner: "Obi-Wan Kenobi",
            color: "Azul",
            crystal: "Cristal Kyber",
            origin: "Construído por Obi-Wan",
            addedBy: "system",
            addedAt: new Date().toISOString()
        },
        {
            id: 6,
            name: "Lightsaber de Rey",
            type: "Sabre de Luz Amarelo",
            description: "O único sabre amarelo da nova trilogia, construído por Rey após sua jornada Jedi.",
            image: "/img/Rey.png",
            owner: "Rey Skywalker",
            color: "Amarelo",
            crystal: "Cristal Kyber",
            origin: "Construído por Rey",
            addedBy: "system",
            addedAt: new Date().toISOString()
        },
        {
            id: 7,
            name: "Lightsaber de Kylo Ren",
            type: "Sabre de Luz Vermelho Instável",
            description: "Sabre vermelho com lâminas cruzadas, refletindo a natureza instável de seu cristal rachado.",
            image: "/img/Kylo.jpg",
            owner: "Kylo Ren",
            color: "Vermelho",
            crystal: "Cristal Kyber Rachado",
            origin: "Construído por Kylo Ren",
            addedBy: "system",
            addedAt: new Date().toISOString()
        },
        {
            id: 8,
            name: "Lightsaber de Ahsoka Tano",
            type: "Sabres de Luz Brancos Duplos",
            description: "Par único de sabres brancos empunhados por Ahsoka Tano, purificados do Lado Sombrio.",
            image: "/img/Ahsoka.png",
            owner: "Ahsoka Tano",
            color: "Branco",
            crystal: "Cristais Kyber Purificados",
            origin: "Construídos por Ahsoka",
            addedBy: "system",
            addedAt: new Date().toISOString()
        },
        {
            id: 9,
            name: "Lightsaber de Darth Maul",
            type: "Sabre de Luz Vermelho Duplo",
            description: "O icônico sabre de lâmina dupla do Sith Darth Maul, arma mortal e intimidadora.",
            image: "/img/Maul.jpg",
            owner: "Darth Maul",
            color: "Vermelho",
            crystal: "Cristais Kyber Sintéticos",
            origin: "Construído por Darth Maul",
            addedBy: "system",
            addedAt: new Date().toISOString()
        }
    ],
    
    personagens: [
        {
            id: 1,
            name: "Luke Skywalker",
            type: "Jedi",
            description: "O lendário Jedi que trouxe equilíbrio à Força e redimiu seu pai, Darth Vader. Luke é filho de Anakin Skywalker e Padmé Amidala.",
            image: "/img/Luke Icon.jpg",
            species: "Humano",
            homeworld: "Tatooine",
            affiliation: "Aliança Rebelde, Nova Ordem Jedi",
            weapon: "Lightsaber Verde"
        },
        {
            id: 2,
            name: "Darth Vader",
            type: "Sith Lord",
            description: "Anteriormente conhecido como Anakin Skywalker, Darth Vader é um dos Sith mais poderosos da galáxia. Mão direita do Imperador Palpatine.",
            image: "/img/Darth.jpg",
            species: "Humano (Ciborgue)",
            homeworld: "Tatooine",
            affiliation: "Império Galáctico, Ordem Sith",
            weapon: "Lightsaber Vermelho"
        },
        {
            id: 3,
            name: "Princesa Leia",
            type: "Líder Rebelde",
            description: "Senadora corajosa de Alderaan e líder da Aliança Rebelde. Irmã gêmea de Luke Skywalker e filha de Anakin e Padmé.",
            image: "/img/Princesa Leia.jpg",
            species: "Humano",
            homeworld: "Alderaan",
            affiliation: "Aliança Rebelde, Resistência",
            weapon: "Blaster"
        },
        {
            id: 4,
            name: "Han Solo",
            type: "Contrabandista",
            description: "Carismático contrabandista que se tornou um herói da Rebelião. Capitão da Millennium Falcon e melhor amigo de Chewbacca.",
            image: "/img/Han Solo.jpg",
            species: "Humano",
            homeworld: "Corellia",
            affiliation: "Aliança Rebelde",
            weapon: "DL-44 Blaster"
        },
        {
            id: 5,
            name: "Yoda",
            type: "Grão-Mestre Jedi",
            description: "O sábio e poderoso Grão-Mestre Jedi, com mais de 900 anos de idade e conhecimento profundo da Força.",
            image: "/img/Yoda.jpg",
            species: "Desconhecida",
            homeworld: "Desconhecido",
            affiliation: "Ordem Jedi",
            weapon: "Lightsaber Verde"
        },
        {
            id: 6,
            name: "Obi-Wan Kenobi",
            type: "Mestre Jedi",
            description: "Mestre Jedi lendário, mentor de Anakin e Luke Skywalker. Guardião da esperança durante os tempos sombrios.",
            image: "/img/Obi.jpg",
            species: "Humano",
            homeworld: "Stewjon",
            affiliation: "Ordem Jedi",
            weapon: "Lightsaber Azul"
        },
        {
            id: 7,
            name: "Rey",
            type: "Jedi",
            description: "Poderosa usuária da Força que se tornou a última Jedi. Neta do Imperador Palpatine que escolheu o lado da luz.",
            image: "/img/Rey Icon.png",
            species: "Humano",
            homeworld: "Jakku",
            affiliation: "Resistência, Ordem Jedi",
            weapon: "Lightsaber Amarelo"
        },
        {
            id: 8,
            name: "Kylo Ren",
            type: "Cavaleiro de Ren",
            description: "Ben Solo, filho de Han e Leia, seduzido pelo Lado Sombrio. Líder dos Cavaleiros de Ren antes de sua redenção.",
            image: "/img/Kylo R.png",
            species: "Humano",
            homeworld: "Chandrila",
            affiliation: "Primeira Ordem, Cavaleiros de Ren",
            weapon: "Lightsaber Vermelho Instável"
        },
        {
            id: 9,
            name: "Ahsoka Tano",
            type: "Ex-Jedi",
            description: "Padawan de Anakin Skywalker que deixou a Ordem Jedi. Guerreira habilidosa e sábia que luta pela justiça.",
            image: "/img/ahsoka icon.png",
            species: "Togruta",
            homeworld: "Shili",
            affiliation: "Aliança Rebelde",
            weapon: "Lightsabers Brancos Duplos"
        }
    ],
    
    filmes: [
        {
            id: 1,
            name: "Uma Nova Esperança",
            type: "Episódio IV",
            description: "O filme que iniciou tudo. Luke Skywalker embarca em uma jornada épica para resgatar a Princesa Leia e destruir a Estrela da Morte.",
            image: "/img/Uma Nova.jpg",
            director: "George Lucas",
            year: "1977",
            duration: "121 min",
            rating: "9.5/10"
        },
        {
            id: 2,
            name: "O Império Contra-Ataca",
            type: "Episódio V",
            description: "Considerado por muitos o melhor filme da saga. Luke treina com Yoda enquanto Han e Leia fogem do Império.",
            image: "/img/O imperio.jpg",
            director: "Irvin Kershner",
            year: "1980",
            duration: "124 min",
            rating: "9.7/10"
        },
        {
            id: 3,
            name: "O Retorno de Jedi",
            type: "Episódio VI",
            description: "A conclusão épica da trilogia original. Luke confronta Vader e o Imperador enquanto a Rebelião ataca a segunda Estrela da Morte.",
            image: "/img/O retorno.png",
            director: "Richard Marquand",
            year: "1983",
            duration: "131 min",
            rating: "9.3/10"
        },
        {
            id: 4,
            name: "A Ameaça Fantasma",
            type: "Episódio I",
            description: "O início da saga dos prequel. Qui-Gon Jinn e Obi-Wan Kenobi descobrem o jovem Anakin Skywalker em Tatooine.",
            image: "/img/A ameaça.png",
            director: "George Lucas",
            year: "1999",
            duration: "136 min",
            rating: "8.5/10"
        },
        {
            id: 5,
            name: "Ataque dos Clones",
            type: "Episódio II",
            description: "Anakin Skywalker cresce como Padawan enquanto a galáxia se aproxima da guerra. Início do romance com Padmé.",
            image: "/img/Clones.png",
            director: "George Lucas",
            year: "2002",
            duration: "142 min",
            rating: "8.3/10"
        },
        {
            id: 6,
            name: "A Vingança dos Sith",
            type: "Episódio III",
            description: "A transformação trágica de Anakin em Darth Vader e o fim da República. O filme mais sombrio da saga.",
            image: "/img/A vingança.png",
            director: "George Lucas",
            year: "2005",
            duration: "140 min",
            rating: "9.0/10"
        },
        {
            id: 7,
            name: "O Despertar da Força",
            type: "Episódio VII",
            description: "Uma nova geração de heróis emerge 30 anos após a queda do Império. Rey descobre seus poderes.",
            image: "/img/Despertar.png",
            director: "J.J. Abrams",
            year: "2015",
            duration: "138 min",
            rating: "8.8/10"
        },
        {
            id: 8,
            name: "Os Últimos Jedi",
            type: "Episódio VIII",
            description: "Rey busca treinamento com Luke Skywalker enquanto a Resistência luta contra a Primeira Ordem.",
            image: "/img/Ultimos.png",
            director: "Rian Johnson",
            year: "2017",
            duration: "152 min",
            rating: "8.5/10"
        },
        {
            id: 9,
            name: "A Ascensão Skywalker",
            type: "Episódio IX",
            description: "A conclusão épica da saga Skywalker. Rey enfrenta seu destino e o retorno do Imperador.",
            image: "/img/Ascensão.png",
            director: "J.J. Abrams",
            year: "2019",
            duration: "142 min",
            rating: "8.2/10"
        }
    ],
    
    naves: [
        {
            id: 1,
            name: "Millennium Falcon",
            type: "Cargueiro Leve YT-1300",
            description: "A lendária nave de Han Solo e Chewbacca. Conhecida por fazer a Corrida de Kessel em menos de 12 parsecs.",
            image: "/img/Falcon.jpg",
            class: "Cargueiro",
            length: "34.75 metros",
            crew: "2-6",
            speed: "1050 km/h"
        },
        {
            id: 2,
            name: "X-Wing Fighter",
            type: "Caça Estelar T-65",
            description: "O principal caça da Aliança Rebelde. Equilibra velocidade, manobrabilidade e poder de fogo.",
            image: "/img/X-Wing.png",
            class: "Caça Estelar",
            length: "12.5 metros",
            crew: "1 + 1 droide",
            speed: "1050 km/h"
        },
        {
            id: 3,
            name: "TIE Fighter",
            type: "Caça Estelar Imperial",
            description: "O icônico caça do Império Galáctico, conhecido por seu som característico e agilidade em combate.",
            image: "/img/TIE.jpg",
            class: "Caça Estelar",
            length: "7.2 metros",
            crew: "1",
            speed: "1200 km/h"
        },
        {
            id: 4,
            name: "Star Destroyer",
            type: "Destróier Estelar Imperial",
            description: "Massiva nave de guerra do Império, símbolo do poder imperial na galáxia.",
            image: "/img/Star.jpg",
            class: "Destróier Estelar",
            length: "1600 metros",
            crew: "37000",
            speed: "975 km/h"
        },
        {
            id: 5,
            name: "Slave I",
            type: "Patrulha de Ataque Firespray-31",
            description: "A nave pessoal de Boba Fett, conhecida por sua forma única e arsenal letal.",
            image: "/img/Slave.png",
            class: "Patrulha",
            length: "21.5 metros",
            crew: "1",
            speed: "1000 km/h"
        },
        {
            id: 6,
            name: "A-Wing Fighter",
            type: "Interceptador RZ-1",
            description: "O caça mais rápido da Aliança Rebelde, usado para missões de reconhecimento e interceptação.",
            image: "/img/A-W.png",
            class: "Interceptador",
            length: "9.6 metros",
            crew: "1",
            speed: "1300 km/h"
        },
        {
            id: 7,
            name: "B-Wing Fighter",
            type: "Bombardeiro A/SF-01",
            description: "Poderoso bombardeiro da Aliança, projetado para destruir grandes naves capitais.",
            image: "/img/B-W.jpeg",
            class: "Bombardeiro",
            length: "16.9 metros",
            crew: "1",
            speed: "950 km/h"
        },
        {
            id: 8,
            name: "Naboo Starfighter",
            type: "Caça Estelar N-1",
            description: "Elegante caça de Naboo, pilotado pelo jovem Anakin na Batalha de Naboo.",
            image: "/img/nabo.png",
            class: "Caça Estelar",
            length: "11 metros",
            crew: "1 + 1 droide",
            speed: "1100 km/h"
        },
        {
            id: 9,
            name: "Razor Crest",
            type: "Caçador de Recompensas",
            description: "A icônica nave do Mandaloriano, lar de Din Djarin e Grogu durante suas aventuras.",
            image: "/img/razor.jpg",
            class: "Gunship",
            length: "20 metros",
            crew: "1-2",
            speed: "900 km/h"
        }
    ],
    
    planetas: [
        {
            id: 1,
            name: "Tatooine",
            type: "Planeta Desértico",
            description: "Mundo desértico com dois sóis, lar da família Skywalker. Controlado pelos Hutts e conhecido por corridas de pods.",
            image: "/img/Tatoo.png",
            climate: "Árido",
            terrain: "Deserto",
            population: "200.000",
            system: "Sistema Tatoo"
        },
        {
            id: 2,
            name: "Coruscant",
            type: "Planeta Cidade",
            description: "Capital da República e depois do Império. Uma única cidade-planeta que é o centro político da galáxia.",
            image: "/img/Corus.jpeg",
            climate: "Temperado",
            terrain: "Cidade",
            population: "1 trilhão",
            system: "Sistema Coruscant"
        },
        {
            id: 3,
            name: "Hoth",
            type: "Planeta de Gelo",
            description: "Mundo gelado que serviu como base secreta da Aliança Rebelde após a destruição da primeira Estrela da Morte.",
            image: "/img/Hoth.png",
            climate: "Congelado",
            terrain: "Tundra de Gelo",
            population: "Desconhecido",
            system: "Sistema Hoth"
        },
        {
            id: 4,
            name: "Endor",
            type: "Lua Florestal",
            description: "Lua florestal habitada pelos Ewoks. Local da batalha final contra o Império na trilogia original.",
            image: "/img/Endor.png",
            climate: "Temperado",
            terrain: "Floresta",
            population: "30 milhões Ewoks",
            system: "Sistema Endor"
        },
        {
            id: 5,
            name: "Naboo",
            type: "Planeta Temperado",
            description: "Belo planeta natal da Rainha Amidala, conhecido por suas cidades elegantes e paisagens exuberantes.",
            image: "/img/Naboo.png",
            climate: "Temperado",
            terrain: "Planícies, Pântanos, Oceanos",
            population: "4.5 bilhões",
            system: "Sistema Naboo"
        },
        {
            id: 6,
            name: "Mustafar",
            type: "Planeta Vulcânico",
            description: "Mundo infernal de lava onde Anakin foi derrotado por Obi-Wan e transformou-se em Darth Vader.",
            image: "/img/Mustafar.png",
            climate: "Quente",
            terrain: "Vulcões, Rios de Lava",
            population: "20.000",
            system: "Sistema Mustafar"
        },
        {
            id: 7,
            name: "Dagobah",
            type: "Planeta Pantanoso",
            description: "Mundo pantanoso remoto onde Yoda viveu exilado e treinou Luke Skywalker.",
            image: "/img/Dago.png",
            climate: "Úmido",
            terrain: "Pântanos, Florestas",
            population: "Desconhecido",
            system: "Sistema Dagobah"
        },
        {
            id: 8,
            name: "Jakku",
            type: "Planeta Desértico",
            description: "Mundo desértico onde Rey cresceu como sucateira, repleto de destroços da guerra civil galáctica.",
            image: "/img/Jakku.png",
            climate: "Árido",
            terrain: "Deserto",
            population: "Desconhecido",
            system: "Sistema Jakku"
        },
        {
            id: 9,
            name: "Kamino",
            type: "Planeta Oceânico",
            description: "Mundo aquático lar dos Kaminoanos, onde o exército clone foi criado em segredo.",
            image: "/img/Kamino.png",
            climate: "Tempestuoso",
            terrain: "Oceano",
            population: "1 bilhão",
            system: "Sistema Kamino"
        }
    ]
};

// Função para buscar dados
function getData(category, id = null) {
    if (id) {
        return starWarsData[category].find(item => item.id === parseInt(id));
    }
    return starWarsData[category];
}

// Função de busca
function searchData(query) {
    const results = [];
    const lowerQuery = query.toLowerCase();
    
    Object.keys(starWarsData).forEach(category => {
        starWarsData[category].forEach(item => {
            if (item.name.toLowerCase().includes(lowerQuery) || 
                item.description.toLowerCase().includes(lowerQuery)) {
                results.push({...item, category});
            }
        });
    });
    
    return results;
}