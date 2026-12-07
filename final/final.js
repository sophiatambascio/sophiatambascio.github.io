// HTML Elements ----------------------------------------------------------

const leftButton = document.getElementById("left-button");
const rightButton = document.getElementById("right-button");
const dumpButton = document.getElementById("dump-button");

const basket = document.querySelector(".basket-wrap");
const game = document.querySelector(".game");
const digitBoxes = document.querySelectorAll(".digit");
const fallingDigit = document.querySelector(".falling-digit");

// Variables -------------------------------------------------------------

let basketPosition = 50;
let moveAmount = 5;
let currentDigit = 0;
let digitY = 0;
let baseFallSpeed = 2;
let fallSpeed = baseFallSpeed;
let speedIncrease = 0.3;

// Basket Mechanics ----------------------------------------------------------

function moveLeft() {
    basketPosition = basketPosition - moveAmount;

    if (basketPosition < 20) {
     basketPosition = 20;
    }

    basket.style.left = basketPosition + "%";
}

function moveRight() {
    basketPosition = basketPosition + moveAmount;

    if (basketPosition > 80) {
     basketPosition = 80;
    }

    basket.style.left = basketPosition + "%";
}

function keyboardControls(event) {

    if (event.key == "ArrowLeft") {
     event.preventDefault();
     moveLeft();
    }

    else if (event.key == "ArrowRight") {
     event.preventDefault();
     moveRight();
    }
}

// Phone Number Input --------------------------------------------------------

function catchDigit(number) {
    if (currentDigit < 10) {
     digitBoxes[currentDigit].textContent = number;
     digitBoxes[currentDigit].classList.remove("current");
     
     currentDigit = currentDigit + 1;
     increaseFallSpeed();

        if (currentDigit < 10) {
         digitBoxes[currentDigit].classList.add("current");
        }
    }
}

function dumpBasket () {
    for (let i = 0; i < 10; i++) {
        digitBoxes[i].textContent = "";
        digitBoxes[i].classList.remove("current");
    }

    currentDigit = 0;
    digitBoxes[0].classList.add("current");

    fallSpeed = baseFallSpeed;
}

// Falling Digits ------------------------------------------------------------

function getRandomDigit() {
    let randomNumber = Math.floor(Math.random() * 10);
    return randomNumber;
}

function moveDigit() {
    digitY = digitY + fallSpeed;

    if (digitY > game.clientHeight) {
     digitY = 0;
      resetDigit();
    }

    fallingDigit.style.top = digitY + "px";
    checkCollision();
}

function resetDigit() {
    digitY = 0;
    fallingDigit.textContent = getRandomDigit();
    let randomX = Math.floor(Math.random() *80 + 10);

    fallingDigit.style.left = randomX + "%";
    fallingDigit.style.top = digitY + "px";
}

function increaseFallSpeed() {
    fallSpeed = fallSpeed + speedIncrease;      
}

// Collision Detection --------------------------------------------------------

function checkCollision() {
    let digitLeft = fallingDigit.offsetLeft;
    let digitRight = digitLeft + fallingDigit.offsetWidth;
    let digitTop = fallingDigit.offsetTop;
    let digitBottom = digitTop + fallingDigit.offsetHeight;

    let basketLeft = basket.offsetLeft - basket.offsetWidth / 2;
    let basketRight = basketLeft + basket.offsetWidth;
    let basketTop = basket.offsetTop;
    let basketHeight = document.querySelector(".basket").offsetHeight;
    let basketBottom = basketTop + basketHeight;

    if (
     digitBottom >= basketTop &&
     digitTop <= basketBottom &&
     digitRight >= basketLeft &&
     digitLeft <= basketRight
    ) {
     
     catchDigit(fallingDigit.textContent);
     resetDigit();
    }
}

// Event Listeners ------------------------------------------------------------

leftButton.addEventListener("click", moveLeft);
rightButton.addEventListener("click", moveRight);
dumpButton.addEventListener("click", dumpBasket);
document.addEventListener("keydown", keyboardControls);

// Timer ----------------------------------------------------------------------

setInterval(moveDigit, 20);