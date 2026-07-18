// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.querySelector('.nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav--open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Enquiry form
// This is a static site (GitHub Pages has no backend), so the form
// doesn't send anywhere yet. To make it live, connect it to a form
// service such as Formspree, Getform, or Basin, and point the
// <form> tag's action/method at the endpoint they give you.
const form = document.getElementById('enquiryForm');
const note = document.getElementById('formNote');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.textContent = 'Thanks — this demo form isn\'t wired to a backend yet. See script.js for how to connect one.';
    form.reset();
  });
}
