import * as SQLite from "expo-sqlite";

// Open or create database
const db = SQLite.openDatabaseSync("tasks.db");

db.execAsync(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    startTime TEXT,
    endTime TEXT,
    repeatType TEXT
  );
`);

async function addTask(title: string, description: string, startTime: string, endTime: string, repeatType: string) {
    await db.runAsync(
        `INSERT INTO tasks (title, description, startTime, endTime, repeatType) VALUES (?, ?, ?, ?, ?)`,
        [title, description, startTime, endTime, repeatType]
    );
}

async function getTasks() {
    const result = await db.getAllAsync(`SELECT * FROM tasks`);
    return result; // Array of tasks
}

