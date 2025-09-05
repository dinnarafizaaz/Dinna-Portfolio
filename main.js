//memanggil icon dan anavbar

let menuIcon = document.querySelector ('#menu-icon');
let navbar= document.querySelector ('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// Animasi typing
const textArray = [
  "💻 Web Design Enthusiast",
  "🍳 Love Cooking",
  "🏊 Swimming Hobby",
  "📚 Lifelong Learner"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let typingElement = document.querySelector(".typing-text");

function type() {
  if (charIndex < textArray[index].length) {
    currentText += textArray[index].charAt(charIndex);
    typingElement.textContent = currentText;
    charIndex++;
    setTimeout(type, 90);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if (charIndex > 0) {
    currentText = currentText.slice(0, -1);
    typingElement.textContent = currentText;
    charIndex--;
    setTimeout(erase, 50);
  } else {
    index = (index + 1) % textArray.length;
    setTimeout(type, 200);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  type();
});
 
//MENUICON
const menuIcon = document.querySelector('#menu-icon');
const nav  = document.querySelector('nav');

menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
});