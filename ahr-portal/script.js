function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const error = document.getElementById("error");
  if (input === "AHR2025!") {
    window.location.href = "menu.html";
  } else {
    error.textContent = "Incorrect password. Try again.";
  }
}
