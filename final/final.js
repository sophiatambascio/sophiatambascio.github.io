// HTML Elements ----------------------------------------------------------

const leftButton = document.getElementById("left-button");
const rightButton = document.getElementById("right-button");
const dumpButton = document.getElementById("dump-button");
const submitButton = document.getElementById("submit-button");
const inputPage = document.getElementById("input-page");
const successPage = document.getElementById("success-page");
const submittedNumber = document.getElementById("submitted-number");
const restartButton = document.getElementById("restart-button");

const basket = document.querySelector(".basket-wrap");
const game = document.querySelector(".game");
const instructions = document.querySelector(".intro p");
const digitBoxes = document.querySelectorAll(".digit");
const fallingDigits = document.querySelectorAll(".falling-digit");

// Variables -------------------------------------------------------------

let basketPosition = 50;
let moveAmount = 5;
let currentDigit = 0;
let baseFallSpeed = 2;
let speedIncrease = 0.3;

let fallSpeed = baseFallSpeed;
let numberComplete = false;

let digitY = [];
let digitSpeed = [];

// Basket Mechanics ----------------------------------------------------------

function updateBasketPosition() {
    if (game.clientWidth == 0) {
        return;
    }

    let halfBasketWidth = (basket.offsetWidth / 2) / game.clientWidth * 100;

    let minPosition = halfBasketWidth;
    let maxPosition = 100 - halfBasketWidth;

    if (basketPosition < minPosition) {
        basketPosition = minPosition;
    }

    if (basketPosition > maxPosition) {
        basketPosition = maxPosition;
    }

    basket.style.left = basketPosition + "%";
}

function moveLeft() {

    if (numberComplete == true) {
        return;
    }

    basketPosition = basketPosition - moveAmount;
    updateBasketPosition();
}

function moveRight() {

    if (numberComplete == true) {
        return;
    }

    basketPosition = basketPosition + moveAmount;
    updateBasketPosition();
}

function keyboardControls(event) {

    if (numberComplete == true) {
        return;
    }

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

        else {
            numberComplete = true;
            instructions.textContent = "Phone number complete!";
            submitButton.disabled = false;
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

    numberComplete = false;

    instructions.textContent = "Use the arrows to catch each digit in the right order";
    submitButton.disabled = true;
}

function restartProgram() {
    successPage.hidden = true;
    inputPage.hidden = false;
    dumpBasket();

    submittedNumber.textContent = "";
    basketPosition = 50;
    updateBasketPosition();

    setupDigits();
    leftButton.focus();
}

function getPhoneNumber() {
    
    let phoneNumber = "";

    for (let i = 0; i < digitBoxes.length; i++) {
        if (i == 3 || i == 6) {
            phoneNumber = phoneNumber + "-";
        }

     phoneNumber = phoneNumber + digitBoxes[i].textContent;

    }

    return phoneNumber;    
}

function submitNumber() {
    if (numberComplete == true) {
        submittedNumber.textContent = getPhoneNumber();
        
        inputPage.hidden = true;
        successPage.hidden = false;

        restartButton.focus();
    }
}

// Falling Digits ------------------------------------------------------------

function getRandomDigit() {
    let randomNumber = Math.floor(Math.random() * 10);
    return randomNumber;
}

function moveDigits() {
    if (numberComplete == true) {
      return;  
    }

   for (let i = 0; i < fallingDigits.length; i++) {

    if (numberComplete == true) {
        return;
    }
   
    digitY[i] = digitY[i] + fallSpeed + digitSpeed[i];

    if (digitY[i] > game.clientHeight) {
      resetDigit(i);
    }

    fallingDigits[i].style.top = digitY[i] + "px";
    checkCollision(i);
  }
}

function resetDigit(index) {
    digitY[index] = 0;
    fallingDigits[index].textContent = getRandomDigit();
    let randomX = Math.floor(Math.random() * 80) + 5;
    digitSpeed[index] = Math.random() * 0.8;

    fallingDigits[index].style.left = randomX + "%";
    fallingDigits[index].style.top = digitY[index] + "px";
}

function setupDigits() {
    for (let i = 0; i < fallingDigits.length; i++) {
        resetDigit(i);

        digitY[i] = i * -80;
        fallingDigits[i].style.top = digitY[i] + "px";
    }
}

function increaseFallSpeed() {
    fallSpeed = fallSpeed + speedIncrease;      
}

// Collision Detection --------------------------------------------------------

function checkCollision(index) {
    let digitLeft = fallingDigits[index].offsetLeft;
    let digitRight = digitLeft + fallingDigits[index].offsetWidth;
    let digitTop = fallingDigits[index].offsetTop;
    let digitBottom = digitTop + fallingDigits[index].offsetHeight;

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
     
     catchDigit(fallingDigits[index].textContent);
     resetDigit(index);
    }
}

// Event Listeners ------------------------------------------------------------

leftButton.addEventListener("click", moveLeft);
rightButton.addEventListener("click", moveRight);
dumpButton.addEventListener("click", dumpBasket);
document.addEventListener("keydown", keyboardControls);
window.addEventListener("resize", updateBasketPosition);
submitButton.addEventListener("click", submitNumber);
restartButton.addEventListener("click", restartProgram);

// Setup & Timer --------------------------------------------------------------

setupDigits();
setInterval(moveDigits, 20);