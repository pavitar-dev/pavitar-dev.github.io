// Highlight the menu link for the section currently on screen
const links = document.querySelectorAll('.links a');

function highlight() {
  let current = null;
  links.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section && section.getBoundingClientRect().top < window.innerHeight / 2) current = link;
  });
  links.forEach(link => link.classList.toggle('active', link === current));
}

window.addEventListener('scroll', highlight, { passive: true });
highlight();
