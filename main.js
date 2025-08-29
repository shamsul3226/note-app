const btnEl = document.getElementById("btn");
const appEl = document.getElementById("app");

loadNotes();

btnEl.addEventListener("click", () => addNote(""));


function addNote(text = "") {
    const noteEl = createNote(text);
    appEl.insertBefore(noteEl, btnEl);
    saveNotes();
}

function createNote(text="", id=Date.now(), createdAt=new Date().toISOString()) {
    const element = document.createElement("textarea");
    element.classList.add("note");
    element.placeholder = "Write your note here...";
    element.value = text;
    element.dataset.id = id;
    element.dataset.createdAt = createdAt;
    element.dataset.updatedAt = new Date().toISOString();
    element.setAttribute("draggable", "true");

    element.addEventListener("input", saveNotes);

    element.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", element.dataset.id);
        element.classList.add("dragging");
    });

    element.addEventListener("dragend", (e) => {
        element.classList.remove("dragging");
    });


    element.addEventListener("dblclick", () => {
        const warning = confirm("Do you want to delete this note?");
        if (warning) {
            appEl.removeChild(element);
            saveNotes();
        }
    });

    const colors = ["#FFCDD2", "#F8BBD0", "#E1BEE7", "#D1C4E9", "#C5CAE9", "#BBDEFB", "#B2EBF2", "#C8E6C9", "#DCEDC8", "#FFF9C4", "#FFE0B2", "#FFCCBC"];
const randomColor = colors[Math.floor(Math.random() * colors.length)];
element.style.backgroundColor = randomColor;

    return element;
}

appEl.addEventListener("dragover", (e) => {
    e.preventDefault();
    const afterElement = [...appEl.querySelectorAll(".note:not(.dragging)")].reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = e.clientY - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;

    const dragging = document.querySelector(".dragging");

    if (afterElement == null) {
        appEl.insertBefore(dragging, btnEl);
    } else {
        appEl.insertBefore(dragging, afterElement);
    }
});

appEl.addEventListener("drop", (e) => {
    saveNotes();
});

function saveNotes() {
    const notes = [];
    
    document.querySelectorAll(".note").forEach((noteEl) => {
        notes.push({
            id: parseInt(noteEl.dataset.id) || Date.now(),
            content: noteEl.value,
            createdAt: noteEl.dataset.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }) 
    });

    localStorage.setItem("note-app", JSON.stringify(notes));
}


function loadNotes() {
    const savedNotes = JSON.parse(localStorage.getItem("note-app") || "[]");
    if (savedNotes) {
        savedNotes.forEach(note => {
            const noteEl = createNote(note.content, note.id, note.createdAt);    
            appEl.insertBefore(noteEl, btnEl);
        })
    }

}





