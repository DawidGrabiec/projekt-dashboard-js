export function initializeNotesApp() {
    const wrapper = document.createElement("section");
    wrapper.className = "notes-wrapper";

    const form = document.createElement("form");
    const input = document.createElement("input");
    const button = document.createElement("button");
    const list = document.createElement("ul");

    input.type = "text";
    input.placeholder = "Dodaj nową notatkę...";
    input.required = true;

    button.textContent = "Zapisz";

    form.append(input, button);
    wrapper.append(form, list);
    document.body.appendChild(wrapper);

    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    savedNotes.forEach(note => addNoteToList(note, list));

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const noteText = input.value.trim();

        if (noteText.length === 0) return;

        addNoteToList(noteText, list);
        saveToLocalStorage(noteText);
        input.value = "";
    });
}

function addNoteToList(text, list) {
    const li = document.createElement("li");
    li.textContent = text;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Usuń";

    removeBtn.addEventListener("click", () => {
        li.remove();
        removeFromLocalStorage(text);
    });

    li.appendChild(removeBtn);
    list.appendChild(li);
}

function saveToLocalStorage(note) {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));
}

function removeFromLocalStorage(note) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes = notes.filter(n => n !== note);
    localStorage.setItem("notes", JSON.stringify(notes));
}