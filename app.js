
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {

  document.body.classList.toggle("light");

});

/* NAVBAR SCROLL EFFECT */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    header.classList.add("sticky");

  }

  else{

    header.classList.remove("sticky");

  }

});



  var typed = new Typed('#element', {

    strings: [

      'Frontend Developer',
      'Web Designer',
      'Graphic Designer'

    ],

    typeSpeed: 70,

    backSpeed: 40,

    backDelay: 1500,

    loop: true

  });

