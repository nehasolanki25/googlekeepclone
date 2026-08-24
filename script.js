// ===============================
// GET HTML ELEMENTS
// ===============================

const titleInput = document.getElementById("titleInput");
const descriptionInput = document.getElementById("descriptionInput");

const addNoteBtn = document.getElementById("addNoteBtn");

const notesContainer = document.getElementById("notesContainer");
const emptyState = document.getElementById("emptyState");

const noteCount = document.getElementById("noteCount");

const clearAllBtn = document.getElementById("clearAllBtn");

const searchInput = document.getElementById("searchInput");


// Edit Modal
const editModal = document.getElementById("editModal");

const editTitle = document.getElementById("editTitle");
const editDescription = document.getElementById("editDescription");

const saveEditBtn = document.getElementById("saveEditBtn");
const closeModalBtn = document.getElementById("closeModalBtn");


// ===============================
// VARIABLES
// ===============================

let notes = JSON.parse(localStorage.getItem("notes")) || [];

let selectedColor = "#ffffff";

let editingNoteId = null;

let editingColor = "#ffffff";


// ===============================
// SAVE NOTES
// ===============================

function saveNotes() {

    localStorage.setItem("notes", JSON.stringify(notes));
}


// ===============================
// SELECT ADD NOTE COLOR
// ===============================

const colorButtons = document.querySelectorAll(".color-btn");

colorButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        colorButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedColor = button.dataset.color;

    });

});


// ===============================
// ADD NOTE
// ===============================

addNoteBtn.addEventListener("click", function() {

    const title = titleInput.value.trim();

    const description = descriptionInput.value.trim();


    // Validation
    if (title === "") {

        alert("Please enter a title.");

        titleInput.focus();

        return;
    }


    if (description === "") {

        alert("Please enter a description.");

        descriptionInput.focus();

        return;
    }


    const newNote = {

        id: Date.now(),

        title: title,

        description: description,

        color: selectedColor,

        createdAt: new Date().toLocaleString(),

        editedAt: null

    };


    notes.unshift(newNote);


    saveNotes();

    displayNotes();


    // Clear inputs
    titleInput.value = "";

    descriptionInput.value = "";


    // Reset color
    selectedColor = "#ffffff";

    colorButtons.forEach(function(button) {

        button.classList.remove("selected");

        if (button.dataset.color === "#ffffff") {

            button.classList.add("selected");

        }

    });

});


// ===============================
// DISPLAY NOTES
// ===============================

function displayNotes(searchText = "") {

    notesContainer.innerHTML = "";


    const filteredNotes = notes.filter(function(note) {

        const search = searchText.toLowerCase();

        return (
            note.title.toLowerCase().includes(search) ||
            note.description.toLowerCase().includes(search)
        );

    });


    // Empty state
    if (filteredNotes.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }


    // Note count
    if (notes.length === 1) {

        noteCount.textContent = "1 note";

    } else {

        noteCount.textContent = `${notes.length} notes`;

    }


    filteredNotes.forEach(function(note) {

        const card = document.createElement("div");

        card.className = "note-card";

        card.style.backgroundColor = note.color;


        // Title
        const title = document.createElement("h3");

        title.className = "note-title";

        title.textContent = note.title;


        // Description
        const description = document.createElement("p");

        description.className = "note-description";

        description.textContent = note.description;


        // Time
        const time = document.createElement("p");

        time.className = "note-time";

        if (note.editedAt) {

            time.textContent =
                `Edited: ${note.editedAt}`;

        } else {

            time.textContent =
                `Created: ${note.createdAt}`;

        }


        // Actions
        const actions = document.createElement("div");

        actions.className = "note-actions";


        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.textContent = "Edit";

        editButton.onclick = function() {

            openEditModal(note.id);

        };


        const copyButton = document.createElement("button");

        copyButton.className = "copy-btn";

        copyButton.textContent = "Copy";

        copyButton.onclick = function() {

            copyNote(note.id);

        };


        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {

            deleteNote(note.id);

        };


        actions.appendChild(editButton);

        actions.appendChild(copyButton);

        actions.appendChild(deleteButton);


        card.appendChild(title);

        card.appendChild(description);

        card.appendChild(time);

        card.appendChild(actions);


        notesContainer.appendChild(card);

    });

}


// ===============================
// DELETE NOTE
// ===============================

function deleteNote(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this note?"
    );


    if (!confirmDelete) {
        return;
    }


    notes = notes.filter(function(note) {

        return note.id !== id;

    });


    saveNotes();

    displayNotes(searchInput.value);

}


// ===============================
// COPY NOTE
// ===============================

function copyNote(id) {

    const note = notes.find(function(note) {

        return note.id === id;

    });


    if (!note) {
        return;
    }


    const copiedNote = {

        id: Date.now(),

        title: note.title + " Copy",

        description: note.description,

        color: note.color,

        createdAt: new Date().toLocaleString(),

        editedAt: null

    };


    notes.unshift(copiedNote);


    saveNotes();

    displayNotes(searchInput.value);

}


// ===============================
// CLEAR ALL NOTES
// ===============================

clearAllBtn.addEventListener("click", function() {

    if (notes.length === 0) {

        alert("There are no notes to clear.");

        return;
    }


    const confirmClear = confirm(
        "Are you sure you want to delete all notes?"
    );


    if (!confirmClear) {
        return;
    }


    notes = [];


    saveNotes();

    displayNotes();

});


// ===============================
// OPEN EDIT MODAL
// ===============================

function openEditModal(id) {

    const note = notes.find(function(note) {

        return note.id === id;

    });


    if (!note) {
        return;
    }


    editingNoteId = id;

    editingColor = note.color;


    editTitle.value = note.title;

    editDescription.value = note.description;


    // Select current color
    const editColorButtons =
        document.querySelectorAll(".edit-color-btn");


    editColorButtons.forEach(function(button) {

        button.classList.remove("selected");


        if (button.dataset.color === note.color) {

            button.classList.add("selected");

        }

    });


    editModal.classList.add("show");

}


// ===============================
// EDIT COLOR
// ===============================

const editColorButtons =
    document.querySelectorAll(".edit-color-btn");


editColorButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        editColorButtons.forEach(function(btn) {

            btn.classList.remove("selected");

        });


        button.classList.add("selected");

        editingColor = button.dataset.color;

    });

});


// ===============================
// SAVE EDIT
// ===============================

saveEditBtn.addEventListener("click", function() {

    const title = editTitle.value.trim();

    const description = editDescription.value.trim();


    if (title === "") {

        alert("Title is required.");

        return;
    }


    if (description === "") {

        alert("Description is required.");

        return;
    }


    const note = notes.find(function(note) {

        return note.id === editingNoteId;

    });


    if (!note) {
        return;
    }


    note.title = title;

    note.description = description;

    note.color = editingColor;

    note.editedAt = new Date().toLocaleString();


    saveNotes();

    displayNotes(searchInput.value);


    closeEditModal();

});


// ===============================
// CLOSE MODAL
// ===============================

closeModalBtn.addEventListener("click", function() {

    closeEditModal();

});


function closeEditModal() {

    editModal.classList.remove("show");

    editingNoteId = null;

}


// Close modal when clicking outside
editModal.addEventListener("click", function(event) {

    if (event.target === editModal) {

        closeEditModal();

    }

});


// ===============================
// SEARCH
// ===============================

searchInput.addEventListener("input", function() {

    displayNotes(searchInput.value);

});


// ===============================
// INITIAL DISPLAY
// ===============================

displayNotes();