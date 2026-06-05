// Smooth scrolling when nav links are clicked
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});


// Typing animation on your name
const name = "Agu Emmanuel";
const h1 = document.querySelector('h1');
h1.textContent = '';

let i = 0;
function typeWriter() {
  if (i < name.length) {
    h1.textContent += name.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}

typeWriter();