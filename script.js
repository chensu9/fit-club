const form = document.querySelector(".lead-form");
const message = document.querySelector(".form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const name = formData.get("name")?.toString().trim();

  message.textContent = name
    ? `${name}, заявка готова. Менеджер свяжется с вами.`
    : "Заявка готова. Менеджер свяжется с вами.";

  form.reset();
});
