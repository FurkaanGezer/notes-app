const addBtn = document.querySelector("#btnAdd");

addBtn.addEventListener("click", () => createNote());

function createNote(text = "") {
  const notes = document.createElement("div");
  notes.className = "notes";

  notes.innerHTML = `
    <div class="note">
      <div class="tools">
        <button class="toolsBtn editBtn">Edit</button>
        <button class="toolsBtn deleteBtn">Delete</button>
      </div>

      <div class="main ${text ? "" : "hidden"}"></div>
      <textarea class="${text ? "hidden" : ""}"></textarea>
    </div>
  `;

  const editBtn = notes.querySelector(".editBtn");
  const deleteBtn = notes.querySelector(".deleteBtn");
  const textarea = notes.querySelector("textarea");
  const main = notes.querySelector(".main");

  textarea.value = text;
  main.textContent = text;

  editBtn.addEventListener("click", () => {
    textarea.classList.toggle("hidden");
    main.classList.toggle("hidden");
    textarea.focus();
    updateLS();
  });

  deleteBtn.addEventListener("click", () => {
    notes.remove();
    updateLS();
  });

  textarea.addEventListener("input", (e) => {
    main.textContent = e.target.value;
    updateLS();
  });

  document.body.appendChild(notes);
  textarea.focus();
}

function updateLS() {
  const notesText = document.querySelectorAll("textarea");

  const notes = [];
  notesText.forEach((note) => notes.push(note.value));
  localStorage.setItem("notes", JSON.stringify(notes));
}

const notes = JSON.parse(localStorage.getItem("notes"));

if (notes) {
  notes.forEach((note) => createNote(note));
}
