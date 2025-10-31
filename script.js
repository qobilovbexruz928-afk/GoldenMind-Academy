document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // sahifani yangilamaslik uchun

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name && email && message) {
      alert(`Xabaringiz muvaffaqiyatli yuborildi, ${name}! 😊`);
      form.reset();
    } else {
      alert("Iltimos, barcha maydonlarni to‘ldiring!");
    }
  });
});

