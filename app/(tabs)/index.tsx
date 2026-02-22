import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const ToDoApp = () => {
  //store current task input
  const [task, setTask] = useState("");
  //state to store list of tasks
  const [tasks, setTasks] = useState([]);
  //track index of the task being edited
  const [editIndex, setEditIndex] = useState(-1);

  //function to add a new task to the list
  const addTask = () => {
    if (task) {
      if (editIndex !== -1) {
        const updatedTasks = [...tasks];
        updatedTasks[editIndex] = task;

        setTasks(updatedTasks);

        setEditIndex(-1);
      } else {
        setTasks([...tasks, task]);
      }
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ToDoApp</Text>
    </View>
  );
};

export default ToDoApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
  text: {
    color: "White",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
  },
});
