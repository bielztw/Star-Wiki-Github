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
            origin: "Construído por Anakin Skywalker"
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
            origin: "Construído após a queda ao Lado Sombrio"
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
            origin: "Construído por Mace Windu"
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
            origin: "Construído por Yoda"
        }
    ],
    
    personagens: [
        {
            id: 1,
            name: "Luke Skywalker",
            type: "Jedi",
            description: "O lendário Jedi que trouxe equilíbrio à Força e redimiu seu pai, Darth Vader. Luke é filho de Anakin Skywalker e Padmé Amidala.",
            image: "/img/Luke Sabre.jpg",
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
            name: "A vingança dos Sith",
            type: "Episódio III",
            description: "É o filme em que o Jedi Anakin é enganado pelo vilão Palpatine, se volta contra os Jedi, vira Darth Vader e marca o começo do Império que domina a galáxia.",
            image: "/img/A vingança.png",
            director: "George Lucas",
            year: "2005",
            duration: "140 min",
            rating: "7.6/10"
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