document.getElementById("reservationForm").addEventListener("submit", function (e) {
  const form = e.target;
  const message = document.getElementById("formMessage");

  // Basic validation
  if (!form.name.value || !form.email.value || !form.date.value) {
    e.preventDefault();
    message.textContent = "Please fill in all required fields.";
    message.style.color = "red";
  }
});
