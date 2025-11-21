let shoes = [
  { id: 1, manufacturer: "Nike", price: 2500, size: 42, color: "black" },
  { id: 2, manufacturer: "Adidas", price: 1800, size: 41, color: "white" },
  { id: 3, manufacturer: "Puma", price: 2000, size: 43, color: "blue" },
  { id: 4, manufacturer: "Reebok", price: 2200, size: 40, color: "red" },
  { id: 5, manufacturer: "New Balance", price: 2700, size: 44, color: "grey" }
];

const container = document.getElementById("shoesContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const sortToggle = document.getElementById("sortToggle");
const countBtn = document.getElementById("countBtn");
const totalPrice = document.getElementById("totalPrice");

function renderItems(list) {
  container.innerHTML = "";
  list.forEach(item => {
    const now = new Date().toLocaleTimeString();
    container.insertAdjacentHTML("beforeend", `
      <div class="card">
        <img src="images/${item.manufacturer}.jpg" alt="${item.manufacturer}">
        <h3>${item.manufacturer}</h3>
        <p>Price: ${item.price} грн</p>
        <p>Size: ${item.size}</p>
        <p>Color: ${item.color}</p>
        <small>Last updated: ${now}</small>
        <div class="actions">
          <button class="edit-btn" onclick="editShoe(${item.id})">Edit</button>
          <button class="remove-btn" onclick="removeShoe(${item.id})">Remove</button>
        </div>
      </div>
    `);
  });
}

renderItems(shoes);

searchBtn.addEventListener("click", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = shoes.filter(
    s => s.manufacturer.toLowerCase().includes(keyword) || s.color.toLowerCase().includes(keyword)
  );
  renderItems(filtered);
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderItems(shoes);
});

sortToggle.addEventListener("change", () => {
  let sorted = [...shoes];
  if (sortToggle.checked) {
    sorted.sort((a, b) => b.price - a.price);
  } else {
    sorted.sort((a, b) => a.id - b.id); 
  }
  renderItems(sorted);
});

countBtn.addEventListener("click", () => {
  const total = shoes.reduce((sum, s) => sum + s.price, 0);
  totalPrice.textContent = `Total: ${total} грн`;
});

function removeShoe(id) {
  shoes = shoes.filter(s => s.id !== id);
  renderItems(shoes);
}

function editShoe(id) {
  const newPrice = prompt("Введіть нову ціну:");
  if (newPrice) {
    shoes = shoes.map(s => s.id === id ? { ...s, price: Number(newPrice) } : s);
    renderItems(shoes);
  }
}

const createBtn = document.querySelector(".tab:nth-child(3)"); 

createBtn.addEventListener("click", () => {
  const manufacturer = prompt("Введіть виробника:");
  const price = prompt("Введіть ціну:");
  const size = prompt("Введіть розмір:");
  const color = prompt("Введіть колір:");

  if (!manufacturer || !price || !size || !color) {
    alert("Error");
    return;
  }

  const newShoe = {
    id: shoes.length ? shoes[shoes.length - 1].id + 1 : 1,
    manufacturer: manufacturer.trim(),
    price: Number(price),
    size: Number(size),
    color: color.trim().toLowerCase()
  };

  shoes.push(newShoe);

  renderItems(shoes);
});

