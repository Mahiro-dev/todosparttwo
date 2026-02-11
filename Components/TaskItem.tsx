import React from "react";
import { Button, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../styles";

export interface Task{
  id: number;
  text: string;
  done: boolean;
}

interface TaskItemProps{
  task: Task;
  onPressItem: (id: number) => void;
  onRemove: (id: number) => void;
}

export default function TaskItem({task, onPressItem, onRemove}: TaskItemProps){
  return(
    <View style={styles.row}>
      <TouchableOpacity style={styles.item} onPress={() => onPressItem(task.id)}>
        <Text style={[styles.taskText, task.done && styles.doneText]}>
          {task.text}
        </Text>
      </TouchableOpacity>
      <Button title="delete" onPress={() => onRemove(task.id)} />
    </View>
  );
}
