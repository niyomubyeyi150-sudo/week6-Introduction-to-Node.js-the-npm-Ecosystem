# Week 6: Node.js Basics — Node Warm-ups to a Notes CLI

## Project Overview

This project was completed as part of the SheCanCode Week 6 in-class assignment.

The goal was to practise Node.js fundamentals by building five small command-line programs. The exercises introduce built-in Node.js modules, command-line arguments, file handling, JSON storage, asynchronous operations, and working with external APIs.

## Technologies Used

- **Node.js** — JavaScript runtime.
- **JavaScript ES Modules** — using `import` and `export` syntax.
- **Node.js built-in modules** — `os`, `process`, `util`, `fs`, and `path`.
- **Open-Meteo API** — provides current weather information for Kigali.
- **Git and GitHub** — version control and project hosting.

No external npm packages are required.

## Project Structure

```text
week6-node-basics/
│
├── essay.txt
├── greet.js
├── kigali-weather.js
├── notes.js
├── sysinfo.js
├── wordcount.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

**Generated file:**

- `notes.json` — stores notes created by the Notes CLI. It is generated locally and excluded from Git.

## Getting Started

### 1. Clone the repository

```bash
git clone <https://github.com/niyomubyeyi150-sudo/week6-Introduction-to-Node.js-the-npm-Ecosystem.git>
```

### 2. Navigate into the project

```bash
cd week6-node-basics
```

### 3. Install dependencies

No external dependencies are required. Node.js provides everything used in this project.

### 4. Check your Node.js installation

```bash
node --version
npm --version
```

### 5. ES Modules Configuration

The project uses ES Modules. The `package.json` file includes:

```json
{
  "type": "module"
}
```

This allows the use of modern JavaScript `import` statements.

## Assignment Exercises

### Exercise 1: System Information — `sysinfo.js`

**Purpose:** Practise using Node.js built-in modules to access system information.

The program displays:

- Operating system platform.
- Number of CPU cores.
- Available free memory in megabytes.
- User's home directory.
- Installed Node.js version.

**Run:**

```bash
node sysinfo.js
```

**Example output:**

```text
========== SYSTEM INFORMATION ==========
Platform: win32
CPU Cores: 4
Free Memory: 2233.49 MB
Home Directory: C:\Users\Administrator
Node.js Version: v26.14.0
========================================
```

*Note: System information varies depending on the computer.*

### Exercise 2: Greeting CLI — `greet.js`

**Purpose:** Learn how to read and process command-line arguments using Node.js `parseArgs` from the `node:util` module.

The program accepts a person's name and an optional language argument.

**Run with Kinyarwanda:**

```bash
node greet.js Aline --lang=rw
```

Expected output:

```text
Muraho Aline!
```

**Run with English:**

```bash
node greet.js Aline --lang=en
```

Expected output:

```text
Hello Aline!
```

**Test missing name:**

```bash
node greet.js
```

The program displays a usage message and sets the exit code to `1`.

### Exercise 3: Word Counter — `wordcount.js`

**Purpose:** Practise reading files asynchronously and processing text.

The program reads a text file and counts:

- Number of lines.
- Number of words.
- Number of characters.

**Run:**

```bash
node wordcount.js essay.txt
```

**Example output:**

```text
========== WORD COUNT ==========
File: essay.txt
Lines: 5
Words: 140
Characters: 1002
================================
```

**Test a missing file:**

```bash
node wordcount.js missing.txt
```

The program displays a friendly error message instead of crashing.

### Exercise 4: Notes CLI — `notes.js`

**Purpose:** Build a simple command-line notes application that stores information in a JSON file.

The application uses small functions to load, save, add, list, remove, and clear notes.

**Available commands:**

**Add a note**

```bash
node notes.js add "Buy airtime"
```

**Add another note**

```bash
node notes.js add "Study Node.js"
```

**List all saved notes**

```bash
node notes.js list
```

Example output:

```text
========== YOUR NOTES ==========
1. Buy airtime
2. Study Node.js
================================
```

**Remove a note by its number**

```bash
node notes.js remove 2
```

**Clear all notes**

```bash
node notes.js clear
```

**Test an unknown command**

```bash
node notes.js update
```

The program displays available commands and sets the exit code to `1`.

#### Notes Data Storage

Notes are stored in `notes.json` using JSON format.

The application uses:

- `readFile` to read saved notes.
- `writeFile` to save notes.
- `JSON.parse()` to convert JSON text into JavaScript data.
- `JSON.stringify()` to convert JavaScript data into JSON text.
- `path.join()` to construct the storage file path.

The `notes.json` file is excluded from version control because it contains locally generated user data.

### Exercise 5: Kigali Weather CLI — `kigali-weather.js`

**Purpose:** Practise making HTTP requests using Node.js built-in `fetch()` and handling asynchronous API responses.

The program retrieves current weather information for Kigali, Rwanda, from the Open-Meteo API.

It displays:

- Current temperature.
- Feels-like temperature.
- Weather condition.
- Wind speed.
- Relative humidity.
- Last update time.

**Run:**

```bash
node kigali-weather.js
```

**Example output:**

```text
========== KIGALI WEATHER ==========
Temperature: 24.3 °C
Feels like: 25.9 °C
Condition: Light drizzle
Wind speed: 10.1 km/h
Humidity: 57%
Updated: 2026-12-08T09:45
====================================
```

*Weather information changes depending on the time of the request.*

**API used:** [Open-Meteo Weather API](https://open-meteo.com/)

The program uses `try...catch` to handle network and API errors.

## Error Handling and Testing

The exercises include different error-handling techniques:

| Exercise | Test case | Expected behaviour |
|---|---|---|
| Greeting CLI | No name supplied | Usage message and exit code 1 |
| Word Counter | Missing file | Friendly error message |
| Notes CLI | Invalid note number | Error message and exit code 1 |
| Notes CLI | Unknown command | Help text and exit code 1 |
| Weather CLI | Network failure | Error message and exit code 1 |

The scripts were tested through Git Bash using Node.js commands.

## Git and Data Management

The project uses Git for version control.

The `.gitignore` file contains:

```gitignore
# Generated notes data
notes.json
```

This ensures that locally saved notes are not included in future commits.

The project source files and documentation are intended to be pushed to GitHub.

## Learning Outcomes

After completing this assignment, I practised how to:

1. Use Node.js built-in modules.
2. Read command-line arguments with `parseArgs`.
3. Read and write files asynchronously.
4. Work with JSON data.
5. Organize code into small reusable functions.
6. Handle errors using `try...catch`.
7. Use `async/await` for asynchronous operations.
8. Fetch data from an external API.
9. Use Git and `.gitignore` to manage project files.

## Conclusion

This assignment provided practical experience with Node.js fundamentals by building useful command-line applications.

The five exercises helped me understand how Node.js works with system information, command-line input, local files, JSON data, and external APIs.

**Next learning goal:** Transform the Notes CLI into an installable command-line package.