// markers valews
let num1 = 00
let num2 = 00

// set de valews to html
let homePoints = document.getElementById('home-points')
homePoints.textContent = num1
let guestPoints = document.getElementById('guest-points')
guestPoints.textContent = num2

// make the functions plus1, plus2 and plus3 for home

function plus1home() {
        homePoints.textContent = num1 += 1
}
function plus2home() {
        homePoints.textContent = num1 += 2
}
function plus3home() {
        homePoints.textContent = num1 += 3
}

// make the functions plus1, plus2 and plus3 for guest

function plus1guest() {
        guestPoints.textContent = num2 += 1
}
function plus2guest() {
        guestPoints.textContent = num2 += 2
}
function plus3guest() {
        guestPoints.textContent = num2 += 3
}
// reset function

function reset() {
    guestPoints.textContent = num1 = 0
    homePoints.textContent = num2 = 0
}