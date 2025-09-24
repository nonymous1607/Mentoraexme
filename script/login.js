document.addEventListener("DOMContentLoaded", () => {
  const emailStep = document.getElementById("emailStep");
  const passwordStep = document.getElementById("passwordStep");
  const nextBtn = document.getElementById("nextToPassword");
  const backBtn = document.getElementById("backToEmail");

  const emailInput = document.getElementById("email"); // ✅ fixed this line
  const emailDisplay = document.getElementById("emailDisplay");

  const checkboxPass = document.querySelector(".checkbox-pass");
  const passwordInput = document.querySelector(".password");

  // Show/hide password
  checkboxPass.addEventListener("click", () => {
    passwordInput.type = checkboxPass.checked ? "text" : "password";
  });

  // Proceed to password step
  nextBtn.addEventListener("click", () => {
    const typedEmail = emailInput.value.trim();
    if (typedEmail === "") {
      alert("Please enter your email first.");
      return;
    }

    emailStep.classList.remove("active");
    passwordStep.classList.add("active");
    emailDisplay.textContent = typedEmail; // ✅ show typed email
  });

  // Go back to email step
  backBtn.addEventListener("click", (e) => {
    e.preventDefault();
    passwordStep.classList.remove("active");
    emailStep.classList.add("active");
  });
});

