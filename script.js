const playerHealth = document.querySelector("#playerHealth")
const enemyHealth = document.querySelector("#enemyHealth")
const attackBtn = document.querySelector("#attack")
const defendBtn = document.querySelector("#defend")
const itemBtn = document.querySelector("#items")
const spellBtn = document.querySelector("#spells")
const playerAlert = document.querySelector("#playerAlert")
const enemyAlert = document.querySelector("#enemyAlert")

let dead = false

let player = {
    name: "Adventurer",
    health: 100,
    strength: 20,
    heals: 5,
    healStrength: 20
}

let skeleman = {
    name: "Skeleman",
    health: 50,
    strength: 20,
    heals: 1,
    healStrength: 30
}

function checkDead(){
    if(player.health <= 0){
        alert("You are dead, refresh page to play again")
        dead = true
    }
}

function showHealth(player, enemy){
    playerHealth.innerHTML = player.name + ": " + player.health
    enemyHealth.innerHTML = enemy.name + ": " + enemy.health
}

function enemyTurn(enemy){
    if(enemy.health < enemy.health/2 && enemy.heals > 0){
        enemy.health += enemy.healStrength
        enemy.heals -= 1
        enemyAlert.innerHTML = enemy.name + " recovered " + enemy.healStrength + " health!\n"
    }
    else{
        player.health -= enemy.strength
        enemyAlert.innerHTML = enemy.name + " dealt " + enemy.strength + " damage to " + player.name + "!"
        console.log(enemy.name + " dealt " + enemy.strength + " damage to " + player.name + "!")
    }
}

attackBtn.addEventListener("click", () => {
    if(!dead){
        skeleman.health -= player.strength
        playerAlert.innerHTML = player.name + " dealt " + player.strength + " damage to " + skeleman.name +"!\n"
        enemyTurn(skeleman)

        showHealth(player, skeleman)
        checkDead()
        console.log(dead)
    }
})



function gameStart(){
    showHealth(player, skeleman)
}

gameStart()
