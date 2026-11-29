
const API_URL = "https://contact-form-mf68.onrender.com";

const contactList = document.getElementById("contactList");

async function loadContacts() {
  try {
    const response = await fetch(`${API_URL}/submit-contacts`);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const contacts = await response.json();

    contactList.innerHTML = "";

    if (contacts.length === 0) {
      contactList.innerHTML = "<p>No contacts found.</p>";
      return;
    }

    contacts.forEach((contact) => {
      const card = document.createElement("div");

      card.className = "contact-card";

      card.innerHTML = `
        <h3>${contact.name}</h3>

        <p class="email">
          📧 ${contact.email}
        </p>

        <p class="message">
          ${contact.message}
        </p>

        <p class="date">
          Submitted:
          ${new Date(contact.submissionDate).toLocaleString()}
        </p>
      `;

      contactList.appendChild(card);
    });

  } catch (error) {
    console.error("Error fetching contacts:", error);

    contactList.innerHTML = `
      <p>Unable to load contacts.</p>
    `;
  }
}

loadContacts();
