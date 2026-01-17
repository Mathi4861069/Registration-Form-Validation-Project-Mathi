document.getElementById("myForm").addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const phone = document.getElementById("phone").value.trim();

  const errorMsg = document.getElementById("errorMsg");
  const successMsg = document.getElementById("successMsg");

  errorMsg.textContent = "";
  successMsg.textContent = "";

  // Regex patterns
  const nameRegex = /^[A-Za-z ]{5,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
  const phoneRegex = /^[0-9]{10}$/;

  // Validation
  if (!nameRegex.test(name)) {
    errorMsg.textContent = "Name must be at least 5 letters.";
    return;
  }

  if (!emailRegex.test(email)) {
    errorMsg.textContent = "Invalid email format.";
    return;
  }

  if (!passwordRegex.test(password)) {
    errorMsg.textContent = "Password must have 1 uppercase letter and 1 number.";
    return;
  }

  if (!phoneRegex.test(phone)) {
    errorMsg.textContent = "Phone number must be 10 digits.";
    return;
  }

  // Submit to server
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password,
        phone
      })
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    successMsg.textContent = "Your Form submitted successfully!";
    document.getElementById("myForm").reset();

  } catch (error) {
    errorMsg.textContent = "Failed to submit form.";
  }
});
