// Year update
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// Contact form
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert("Merci de remplir tous les champs !");
    return;
  }

  const subject = encodeURIComponent(`Message de ${name}`);
  const body = encodeURIComponent(`Nom : ${name}\nEmail : ${email}\n\n${message}`);
  window.location.href = `mailto:hosamhlawa9@gmail.com?subject=${subject}&body=${body}`;
}
