let userContainer = document.querySelector("#user-container");

async function getUsers() {
  try {
    let url = "https://randomuser.me/api/?results=8&nat=BR";
    let respose = await fetch(url);
    let data = await respose.json();
    return data.results;
  } catch (error) {
    userContainer.innerHTML = "Erro na requisição";
  }
}

async function loadUsers() {
  let users = await getUsers();

  users.forEach((user) => {
    let card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
        <img src="${user.picture.large}"
        alt="${user.name.first}">

        <h2 class="name">${user.name.first} ${user.name.last}</h2>

        <p class="email">${user.email}</p>
        <p class="cell">${user.cell}</p>
        
        `;
    userContainer.appendChild(card);
  });
}

loadUsers();
