const form = document.getElementById("leadForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const lead = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      source: document.getElementById("source").value,
      notes: document.getElementById("notes").value
    };

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead)
    });

    if (res.ok) {
      alert("Lead Added Successfully ✅");
      form.reset();
    }
  });
}

const table = document.getElementById("leadTable");

if (table) {
  fetch("/api/leads")
    .then(res => res.json())
    .then(data => {
      table.innerHTML = "";
      data.forEach(lead => {
        table.innerHTML += `
          <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.source}</td>
            <td>${lead.status}</td>
            <td>
              <button onclick="deleteLead('${lead._id}')">Delete</button>
            </td>
          </tr>
        `;
      });
    });
}

function deleteLead(id) {
  fetch("/api/leads/" + id, {
    method: "DELETE"
  }).then(() => location.reload());
}

alert("Customer Added Successfully ✅");
window.location.href="customers.html";