const form = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = (formData.get("name") || "").toString().trim();

    formNote.textContent = name
      ? `Спасибо, ${name}. Форма пока работает в демо-режиме: данные не отправлены, но структура готова для подключения email или CRM.`
      : "Спасибо. Форма пока работает в демо-режиме: данные не отправлены, но структура готова для подключения email или CRM.";

    form.reset();
  });
}
