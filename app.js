// DARK LIGHT MODE

const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {

  document.body.classList.toggle("light");

});


// STICKY NAVBAR EFFECT

window.addEventListener("scroll", () => {

  const header = document.querySelector("header");

  header.classList.toggle("sticky", window.scrollY > 50);

});


// TYPING EFFECT

var typed = new Typed('#element', {

  strings: [

    'Frontend Web Developer',

    'JavaScript Developer',

    'React Learner',

    'Shopify Theme Developer'

  ],

  typeSpeed: 70,

  backSpeed: 50,

  backDelay: 1500,

  loop: true

});