const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');

const vibrantColors = [
  '#ffef96', // pastel yellow
  '#ff9a9e', // pink
  '#a1cfff', // baby blue
  '#fcd5ce', // peach
  '#b5ead7', // mint
  '#c7ceea', // lavender
  '#ffd6a5', // light orange
  '#fca5a5', // coral
];

// Predefined 5 random notes with fun content
const defaultNotes = [
  "Don't forget to drink water 💧",
  "Meeting at 3 PM with design team 🎨",
  "Grocery list:\n- Milk\n- Eggs\n- Bread",
  "Ideas for blog post:\n- AI in 2025\n- JavaScript trends",
  "Remember to smile today! 😊",
];

// On page load, either load saved notes or preload 5 notes
window.onload = () => {
  const savedNotes = JSON.parse(localStorage.getItem('vibrantStickyNotes') || '[]');
  
  if (savedNotes.length) {
    savedNotes.forEach(note => createNote(note.text, note.color, note.left, note.top));
  } else {
    // Create 5 default notes at random positions
    defaultNotes.forEach(text => {
      const color = vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
      createNote(text, color, randomPosition().left, randomPosition().top);
    });
  }
};

// Utility: Generate random left and top within viewport (for initial positioning)
function randomPosition() {
  const padding = 50; // so notes don't stick to edges
  const left = (Math.random() * (window.innerWidth - 280)) + padding + 'px';
  const top = (Math.random() * (window.innerHeight - 280)) + padding + 'px';
  return { left, top };
}

addNoteBtn.addEventListener('click', () => createNote());

function createNote(text = '', color = null, left = null, top = null) {
  const note = document.createElement('div');
  note.className = 'note';
  note.style.backgroundColor = color || vibrantColors[Math.floor(Math.random() * vibrantColors.length)];

  if (left && top) {
    note.style.position = 'absolute';
    note.style.left = left;
    note.style.top = top;
  }

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'deleteBtn';
  deleteBtn.textContent = '×';
  deleteBtn.onclick = () => {
    note.remove();
    saveNotes();
  };

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.placeholder = "Write something...";
  textarea.oninput = saveNotes;

  note.appendChild(deleteBtn);
  note.appendChild(textarea);
  notesContainer.appendChild(note);

  makeDraggable(note);
  saveNotes();
}

function saveNotes() {
  const notes = [];
  document.querySelectorAll('.note').forEach(note => {
    const text = note.querySelector('textarea').value;
    const color = note.style.backgroundColor;
    const left = note.style.left || null;
    const top = note.style.top || null;
    notes.push({ text, color, left, top });
  });
  localStorage.setItem('vibrantStickyNotes', JSON.stringify(notes));
}

function makeDraggable(el) {
  let offsetX = 0, offsetY = 0, isDragging = false;

  el.addEventListener('mousedown', (e) => {
    // Ignore dragging if clicked on textarea or delete button
    if (e.target.tagName === 'TEXTAREA' || e.target.classList.contains('deleteBtn')) return;

    isDragging = true;
    offsetX = e.clientX - el.getBoundingClientRect().left;
    offsetY = e.clientY - el.getBoundingClientRect().top;
    el.style.position = 'absolute';
    el.style.zIndex = 1000;
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    el.style.left = (e.pageX - offsetX) + 'px';
    el.style.top = (e.pageY - offsetY) + 'px';
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) {
      saveNotes();
    }
    isDragging = false;
  });
}