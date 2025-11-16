let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  menu.classList.toggle('bx-x');   
  navbar.classList.toggle('active'); 
};

window.onscroll = () => {
  menu.classList.remove('bx-x');
  navbar.classList.remove('active');
};

const typed = new Typed(".multiple-text", {
  strings: ["Entrena con Nosotros", "Mejora tu Salud", "Haz Tu Mejor Versión"],
  typeSpeed: 80,
  backSpeed: 80,
  backDelay: 1500,
  loop: true
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    let destino = document.querySelector(this.getAttribute("href"));
    if (destino) {
      destino.scrollIntoView({ behavior: "smooth" });
    }
  });
});


let header = document.querySelector("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("sticky", window.scrollY > 50);
});

AOS.init({
  offset: 200,
  duration: 1500,
  easing: "ease-in-out",
  once: true,
});

const images = document.querySelectorAll("img");

images.forEach(img => {
  img.style.opacity = "0";
  img.style.transition = "opacity 1.2s ease";

  img.onload = () => {
    img.style.opacity = "1";
  };
});


const planBoxes = document.querySelectorAll(".plans .box");

planBoxes.forEach(box => {
  box.addEventListener("mouseenter", () => {
    box.style.transform = "scale(1.05)";
    box.style.transition = "0.3s";
  });
  box.addEventListener("mouseleave", () => {
    box.style.transform = "scale(1)";
  });
});

window.addEventListener("scroll", () => {
    let scrollTop = document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let progress = (scrollTop / height) * 100;
    document.getElementById("scroll-bar").style.width = progress + "%";
});