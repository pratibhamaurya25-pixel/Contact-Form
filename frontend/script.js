
const API_URL = "https://contact-form-mf68.onrender.com";

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  try {
    const response = await fetch(`${API_URL}/submit-contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        message,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to submit contact");
    }

    alert("Contact submitted successfully!");

    form.reset();

  } catch (error) {
    console.error("Error submitting contact:", error);
    alert(error.message || "Unable to submit contact.");
  }
});
