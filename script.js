/* =========================
   ELEMENTS
========================= */
const btn = document.querySelector(".circle1");
const modal = document.querySelector(".modal");
const form = document.querySelector("form");
const closeBtn = document.querySelector(".closebtn");
const cardContainer = document.getElementById("cards");

const upbtn = document.querySelector(".circle2");
const downbtn = document.querySelector(".circle3");

const black = document.querySelector(".dot.black");
const purple = document.querySelector(".dot.purple");
const brown = document.querySelector(".dot.brown");
const green = document.querySelector(".dot.green");
const reset = document.querySelector(".dot.reset");

/* =========================
   STATE
========================= */
let defultcolor = "#3a3a3a";
let selectedColor = defultcolor;
let currentIndex = 0;

/* =========================
   MODAL
========================= */
btn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";

/* =========================
   SHOW SINGLE MAIN CARD
========================= */
function showMainCard(direction = "down") {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  cardContainer.innerHTML = "";

  if (tasks.length === 0) {
    cardContainer.innerHTML = `<div class="card">No card yet</div>`;
    return;
  }

  if (currentIndex < 0) currentIndex = tasks.length - 1;
  if (currentIndex >= tasks.length) currentIndex = 0;

  const task = tasks[currentIndex];

  const card = document.createElement("div");
  card.className = "card";
  card.style.backgroundColor = selectedColor;

  // animation
  card.classList.add(direction === "up" ? "slide-up" : "slide-down");

  card.innerHTML = `
    <div class="top">
      <img class="avatar"
        src="${task.image}"
        onerror="this.onerror=null;this.src='./images/default-avatar.png'">
      <div>
        <h3>${task.fullname}</h3>
        <p>${task.hometown}</p>
      </div>
    </div>

    <p class="cls"><b>Purpose:</b> ${task.purpose}</p>
    <p class="cls"><b>Category:</b> ${task.category}</p>

    <div class="btns">
      <button class="call delete-btn">Delete</button>
      <button>Done</button>
    </div>
  `;

  cardContainer.appendChild(card);
}

/* =========================
   FORM SUBMIT
========================= */
form.onsubmit = (e) => {
  e.preventDefault();

  const image = form.image.value.trim();
  const fullname = form.fullname.value.trim();
  const hometown = form.hometown.value.trim();
  const purpose = form.purpose.value.trim();
  const categoryEl = document.querySelector('input[name="category"]:checked');

  if (!fullname || !hometown || !purpose || !categoryEl) {
    alert("Saare fields bharo");
    return;
  }

  const task = {
    image: image || "./images/default-avatar.png",
    fullname,
    hometown,
    purpose,
    category: categoryEl.value
  };

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  currentIndex = tasks.length - 1; // show new card
  form.reset();
  modal.style.display = "none";
  showMainCard();
};

/* =========================
   UP / DOWN (CHANGE MAIN CARD)
========================= */
upbtn.onclick = () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (tasks.length < 2) return;

  currentIndex--;
  showMainCard("up");
};

downbtn.onclick = () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (tasks.length < 2) return;

  currentIndex++;
  showMainCard("down");
};

/* =========================
   COLOR TOGGLE
========================= */
function toggleColor(color) {
  selectedColor = (selectedColor === color) ? defultcolor : color;
  updateActiveDot();
  showMainCard();
}

black.onclick = () => toggleColor("black");
purple.onclick = () => toggleColor("purple");
brown.onclick = () => toggleColor("brown");
green.onclick = () => toggleColor("green");
reset.onclick = () => {
  selectedColor = defultcolor;
  updateActiveDot();
  showMainCard();
};

function updateActiveDot() {
  document.querySelectorAll(".dot").forEach(dot => {
    dot.classList.remove("active");
  });
  if (selectedColor !== defultcolor) {
    document.querySelector(`.dot.${selectedColor}`)?.classList.add("active");
  }
}

/* =========================
   DELETE BUTTON (EVENT DELEGATION)
========================= */
cardContainer.addEventListener("click", function(event) {
  const deleteBtn = event.target.closest(".delete-btn");
  if (!deleteBtn) return;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (tasks.length === 0) return;

  tasks.splice(currentIndex, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  if (currentIndex >= tasks.length) {
    currentIndex = tasks.length - 1;
  }
  showMainCard();
});

/* =========================
   INITIAL LOAD
========================= */
updateActiveDot();
showMainCard();
