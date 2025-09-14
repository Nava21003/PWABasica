// DB con Dexie
const db = new Dexie("AgendaApp");
db.version(1).stores({ contacts: "++id, name, phone, email" });

const form = document.querySelector("#new-contact-form");
const nameInput = document.querySelector("#name-input");
const phoneInput = document.querySelector("#phone-input");
const emailInput = document.querySelector("#email-input");
const listEl = document.querySelector("#contacts");
const searchInput = document.querySelector("#search");

// añadir contacto
form.onsubmit = async (event) => {
  event.preventDefault();
  await db.contacts.add({
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
  });
  form.reset();
  getContacts();
};

// mostrar contactos
const getContacts = async () => {
  const allContacts = await db.contacts.toArray();
  renderContacts(allContacts);
};

// renderizar tabla
const renderContacts = (contacts) => {
  listEl.innerHTML = contacts
    .map(
      (c) => `
      <tr>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.email}</td>
        <td class="actions">
          <button class="delete" onclick="deleteContact(${c.id})">X</button>
        </td>
      </tr>
    `
    )
    .join("");
};

// eliminar contacto
const deleteContact = async (id) => {
  await db.contacts.delete(id);
  getContacts();
};

// buscar
searchInput.addEventListener("input", async () => {
  const term = searchInput.value.toLowerCase();
  const allContacts = await db.contacts.toArray();
  const filtered = allContacts.filter(
    (c) =>
      c.name.toLowerCase().includes(term) ||
      c.phone.includes(term) ||
      c.email.toLowerCase().includes(term)
  );
  renderContacts(filtered);
});

window.onload = getContacts;
