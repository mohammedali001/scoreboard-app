let homescore = document.getElementById("hscore")
let awayscore = document.getElementById("gscore")
let hme = 0
let awy = 0
function addOnehme(){
    hme +=1
    homescore.textContent = hme
   
}

function addTwohme(){
    hme +=2
    homescore.textContent = hme
}

function addThreehme(){
    hme += 3
    homescore.textContent = hme
}
function addOneawy(){
    awy += 1
    awayscore.textContent = awy
}

function addTwoawy(){
    awy += 2
    awayscore.textContent =awy
}

function addThreeawy(){
    awy += 3
    awayscore.textContent = awy
}