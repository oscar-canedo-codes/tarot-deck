export default function loadContact() {
  const content = document.getElementById("content");

  const contact = document.createElement("div");

  const title = document.createElement("h1");
  title.textContent = "Contact";

  const phone = document.createElement("p");
  phone.textContent = "📞 +34 600 123 456";

  const email = document.createElement("p");
  email.textContent = "✉️ info@labellapasta.com";

  contact.append(title, phone, email);

  content.appendChild(contact);
}