
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Location of the JSON storage file
const notesFile = path.join(import.meta.dirname, "notes.json");

// Load notes from the JSON file
async function loadNotes() {
  try {
    const data = await readFile(notesFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

// Save notes into the JSON file
async function saveNotes(notes) {
  const data = JSON.stringify(notes, null, 2);
  await writeFile(notesFile, data, "utf-8");
}

// Add a new note
async function addNote(noteText) {
  if (!noteText || !noteText.trim()) {
    console.log('Please provide a note. Example: node notes.js add "Buy airtime"');
    process.exitCode = 1;
    return;
  }

  const notes = await loadNotes();
  notes.push(noteText.trim());

  await saveNotes(notes);

  console.log("Note added successfully!");
}

// Display all notes
async function listNotes() {
  const notes = await loadNotes();

  if (notes.length === 0) {
    console.log("You have no saved notes.");
    return;
  }

  console.log("========== YOUR NOTES ==========");

  notes.forEach((note, index) => {
    console.log(`${index + 1}. ${note}`);
  });

  console.log("================================");
}

// Remove a note using its number
async function removeNote(noteNumber) {
  const notes = await loadNotes();
  const index = Number(noteNumber) - 1;

  if (!Number.isInteger(Number(noteNumber)) || index < 0 || index >= notes.length) {
    console.log("Invalid note number. Use node notes.js list to see your notes.");
    process.exitCode = 1;
    return;
  }

  const removedNote = notes.splice(index, 1);

  await saveNotes(notes);

  console.log(`Removed note: ${removedNote[0]}`);
}

// Delete all notes
async function clearNotes() {
  await saveNotes([]);
  console.log("All notes have been cleared!");
}

// Display available commands
function showHelp() {
  console.log(`
========== NOTES CLI ==========
Commands:

  node notes.js add "Your note"
  node notes.js list
  node notes.js remove 2
  node notes.js clear
================================
  `);
}

// Read command-line arguments
const command = process.argv[2];
const argument = process.argv[3];

// Run the requested command
async function main() {
  try {
    switch (command) {
      case "add":
        await addNote(argument);
        break;

      case "list":
        await listNotes();
        break;

      case "remove":
        await removeNote(argument);
        break;

      case "clear":
        await clearNotes();
        break;

      default:
        showHelp();
        process.exitCode = 1;
    }
  } catch (error) {
    console.error("An error occurred:", error.message);
    process.exitCode = 1;
  }
}

main();
