
const contactList = document.getElementById("contactList");

fetch("http://localhost:5000/submit-contacts")
  .then((response) => response.json())
  .then((contacts) => {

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

  })
  .catch((error) => {

    console.error("Error fetching contacts:", error);

    contactList.innerHTML = `
      <p>Unable to load contacts.</p>
    `;
  });

