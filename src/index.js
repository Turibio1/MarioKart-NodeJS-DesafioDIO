const characters = [
    {name: 'Mario', speed: 4, Maneuverability: 3, power: 3},
    {name: 'Luigi', speed: 3, Maneuverability: 4, power: 3},
    {name: 'Peach', speed: 3, Maneuverability: 3, power: 4},
    {name: 'Bowser', speed: 2, Maneuverability: 2, power: 5},
    {name: 'Yoshi', speed: 4, Maneuverability: 4, power: 2},
    {name: 'Toad', speed: 5, Maneuverability: 2, power: 3},
    {name: 'Donkey Kong', speed: 3, Maneuverability: 2, power: 5},
    {name: 'Wario', speed: 3, Maneuverability: 3, power: 4},
];

const readline = require('readline');

async function selectCharacter(playerName) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log(`\n🎮 ${playerName}, escolha seu personagem:`);

    characters.forEach((char, index) => {
        console.log(`${index + 1} - ${char.name}`);
    });

    return new Promise((resolve) => {
        rl.question('Digite o número do personagem: ', (answer) => {
            const index = parseInt(answer) - 1;

            if (characters[index]) {
                const selected = { ...characters[index], score: 0 };
                console.log(`✅ ${playerName} escolheu ${selected.name}!\n`);
                rl.close();
                resolve(selected);
            } else {
                console.log('❌ Opção inválida, tente novamente.');
                rl.close();
                resolve(selectCharacter(playerName));
            }
        });
    });
}

async function RollDice() {
   return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
    let random = Math.random();
    let result;
    
    switch(true) {
        case random < 0.33:
            result = 'RETA';
            break;
        case random < 0.66:
            result = 'CURVA';
            break;
        default:
            result = 'CONFRONTO';
    }

    return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`🎲 ${characterName} rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute} `);
}

async function declareWinner(character1, character2) {
    console.log('🏁 Fim da corrida! 🏁');
    console.log(`Pontuação final: ${character1.name} ${character1.score} x ${character2.score} ${character2.name}`);
    if (character1.score > character2.score) 
        console.log(`\n🎉 ${character1.name} é o vencedor! 🎉`);
     else if (character2.score > character1.score) 
        console.log(`🎉 ${character2.name} é o vencedor! 🎉`);
     else 
        console.log("🤝 A corrida terminou em empate! 🤝");
    
}

async function playRaceEngine(character1, character2) {
    for(let lap = 1; lap <= 5; lap++) {
        console.log(`Volta ${lap} 🏎️💨`);

    //random block
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    //roll dice
    let diceResult1 = await RollDice();
    let diceResult2 = await RollDice();

    //skill test
    let totalSkillTest1 = 0;
    let totalSkillTest2 = 0;

     let turboChance = Math.random();

    if (block == "RETA") {
        totalSkillTest1 = character1.speed + diceResult1;
        totalSkillTest2 = character2.speed + diceResult2;

    await logRollResult(character1.name, "velocidade", diceResult1, character1.speed);
    await logRollResult(character2.name, "velocidade", diceResult2, character2.speed);

    }
    if (block == "CURVA") {
        totalSkillTest1 = character1.Maneuverability + diceResult1;
        totalSkillTest2 = character2.Maneuverability + diceResult2;

        await logRollResult(character1.name, "manobrabilidade", diceResult1, character1.Maneuverability);
        await logRollResult(character2.name, "manobrabilidade", diceResult2, character2.Maneuverability);
    }
    if (block == "CONFRONTO") {
        let powerResult1 = character1.power + diceResult1;
        let powerResult2 = character2.power + diceResult2;
        let confrontationType = Math.random() < 0.5 ? 'CASCO' : 'BOMBA';
        console.log(`⚔️ Confronto entre ${character1.name} e ${character2.name}!`);
        console.log(`Tipo de confronto: ${confrontationType} ${confrontationType === 'CASCO' ? '🐢' : '💣'}`);

        await logRollResult(character1.name, "poder", diceResult1, character1.power);
        await logRollResult(character2.name, "poder", diceResult2, character2.power);

        if (powerResult1 > powerResult2 && character2.score > 0 && confrontationType === 'CASCO') {
                character2.score--;
                console.log(
            `${character1.name} venceu o confronto! ${character2.name} perdeu 1 ponto 🐢`
            );
            }
            if (powerResult1 > powerResult2 && character2.score > 0 && confrontationType === 'BOMBA') {
                character2.score = Math.max(0, character2.score - 2);
                console.log(
            `${character1.name} venceu o confronto! ${character2.name} perdeu 2 pontos 💣`
            );
        };

        
         if (powerResult2 > powerResult1 && character1.score > 0 && confrontationType === 'CASCO') {
                character1.score--;
                console.log(
            `${character2.name} venceu o confronto! ${character1.name} perdeu 1 ponto 🐢`
            );
            }
        
        if (powerResult2 > powerResult1 && character1.score > 0 && confrontationType === 'BOMBA') {
                character1.score = Math.max(0, character1.score - 2);
                console.log(
            `${character2.name} venceu o confronto! ${character1.name} perdeu 2 pontos 💣`
            );
        };
        console.log(
            powerResult2 === powerResult1
            ? "Empate no confronto! Ninguém perde pontos. 🤝"
            : ""
        );
    }
    
    if (totalSkillTest1 > totalSkillTest2) {
         if (turboChance > 0.2) {
            character1.score++;
        } else {
            console.log(`💨 ${character1.name} usou turbo!`);
            character1.score = character1.score + 2;
        }
        console.log(`🏆 ${character1.name} venceu a volta!`);
    }else if (totalSkillTest2 > totalSkillTest1) {
        if (turboChance > 0.2) {
            character2.score++;
        } else {
            console.log(`💨 ${character2.name} usou turbo!`);
            character2.score = character2.score + 2;
        }
        console.log(`🏆 ${character2.name} venceu a volta!`);
        
    }
     console.log("-------------------------------");
    }}


(async function main() {
    console.log('Welcome to the Mario Kart Game!');

     const player1 = await selectCharacter("Jogador 1");
    const player2 = await selectCharacter("Jogador 2");

    console.log(`🏁🚨 Corrida entre ${player1.name} e ${player2.name} começando!`);

    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2);

})();
