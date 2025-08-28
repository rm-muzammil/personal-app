import { useState } from "react";
import { View, TextInput, Button } from "react-native";
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("tasks.db");

export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function saveTask() {
    await db.runAsync(
      `INSERT INTO tasks (title, description, startTime, endTime, repeatType) VALUES (?, ?, ?, ?, ?)`,
      [title, description, "08:00", "09:00", "weekly"]
    );
    setTitle("");
    setDescription("");
    alert("Task Added!");
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <Button title="Add Task" onPress={saveTask} />
    </View>
  );
}
