const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('What is your name? ', (name) => {
  rl.close();
  attack(20, name);
});

let hp = 100;


async function attack(damage, playerName) {
    console.log(`${playerName} HP: ${hp}`);
    hp -= damage;
    await wait(1000);
    rl.question('Do you want to heal? (yes/no) ', (answer) => {
        if (answer.toLowerCase() === 'yes') {
            heal(10);
        }
        rl.close();
        console.log(`After attack, ${playerName} HP: ${hp}`);
        
    });
    if (hp < 0) hp = 0;
    console.log(`${playerName} HP: ${hp}`);
    
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function heal(amount) {
    hp += amount;
    if (hp > 100) hp = 100;
    console.log(`Healed! Current HP: ${hp}`);
}
