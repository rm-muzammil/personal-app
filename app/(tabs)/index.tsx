import { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("tasks.db");

export default function HomeScreen() {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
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
    loadTasks();
  }, []);

  async function loadTasks() {
    const rows = await db.getAllAsync("SELECT * FROM tasks");
    setTasks(rows);
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text>
            {item.title} - {item.startTime}
          </Text>
        )}
      />
    </View>
  );
}
