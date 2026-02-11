import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: "#fff",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
    marginTop: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 10,
    padding: 10,
    borderRadius: 5,
  },
  item: {
  flex: 1,
  padding: 15,
  borderBottomWidth: 1,
  borderBottomColor: "#eee",
},
  taskText: {
    fontSize: 16,
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "#888",
  },
  row: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
},
});
