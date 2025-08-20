document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav.menu');
  const navLinks = nav.querySelectorAll('a');

  menuToggle.addEventListener('click', function () {
    nav.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      nav.classList.remove('active');
    });
  });

}); document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const faq = button.parentElement;
    faq.classList.toggle("open");
  });
});