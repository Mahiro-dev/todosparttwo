import React, { useState } from "react";
import { FlatList, Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AddTask from "./Components/AddTask";
import TaskItem from "./Components/TaskItem";
import { styles } from "./styles";
import useTodos from "./hooks/useTodos";

export default function App(){
  const {tasks, addTask, toggleTask, removeTask} = useTodos();
  const [newTaskText, setNewTaskText] = useState<string>("");
  const handleSaveTask = (): void =>{
    addTask(newTaskText);
    setNewTaskText("");
  };

  return(
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <AddTask value={newTaskText} onChange={setNewTaskText} onSave={handleSaveTask} />
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) =>(
            <TaskItem
              task={item}
              onPressItem={toggleTask}
              onRemove={removeTask}
            />
          )}
          ListEmptyComponent={<Text style={styles.empty}>No saved tasks</Text>}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}