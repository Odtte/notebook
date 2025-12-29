const input = document.getElementById("noteInput");
const clearInputBtn = document.getElementById("clearInput");
const saveButton = document.getElementById("saveNote");
const clearButton = document.getElementById("clearNotes");
const list = document.getElementById("notesList");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveToStorage() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  list.innerHTML = "";

  notes.forEach((note, index) => {
    const li = document.createElement("li");

    const text = document.createElement("div");
    text.className = "note-text";
    text.textContent = note;

    const delBtn = document.createElement("button");
    delBtn.className = "delete-note";
    delBtn.textContent = "✕";
    delBtn.title = "Видалити думку";

    delBtn.addEventListener("click", () => {
      notes.splice(index, 1);
      saveToStorage();
      renderNotes();
    });

    li.appendChild(text);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

saveButton.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  notes.unshift(text);
  saveToStorage();
  input.value = "";
  renderNotes();
});

clearInputBtn.addEventListener("click", () => {
  input.value = "";
  input.focus();
});

clearButton.addEventListener("click", () => {
  if (!notes.length) return;

  const confirmClear = confirm("Точно очистити всі думки?");
  if (!confirmClear) return;

  notes = [];
  localStorage.removeItem("notes");
  renderNotes();
});

renderNotes();
