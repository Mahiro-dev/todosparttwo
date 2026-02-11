import React from "react";
import { Button, TextInput, View } from "react-native";
import { styles } from "../styles";

interface AddTaskProps{
  value: string;
  onChange: (text: string) => void;
  onSave: () => void;
}

export default function AddTask({ value, onChange, onSave }: AddTaskProps) {
  return(
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Enter task"
        value={value}
        onChangeText={onChange}
      />
      <Button title="Save" onPress={onSave} />
    </View>
  );
}
