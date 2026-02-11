import { useReducer } from "react";

export interface Task{
  id: number;
  text: string;
  done: boolean;
}

type Action =
  | {type: "ADD"; text: string}
  | {type: "TOGGLE"; id: number}
  | {type: "REMOVE"; id: number};

function reducer(state: Task[], action: Action): Task[] {
  if (action.type === "ADD") {
    return [
      ...state,
      {id: Date.now(), text: action.text, done: false},
    ];
  }
  if (action.type === "TOGGLE"){
    return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
  }
  if (action.type === "REMOVE"){
    return state.filter((t) => t.id !== action.id);
  }
  return state;
}

export default function useTodos(){
  const [tasks, dispatch] = useReducer(reducer, []);
  const addTask = (text: string) =>{
    const trimmed = text.trim();
    if (trimmed === "") return;
    dispatch({type: "ADD", text: trimmed});
  };
  const toggleTask = (id: number) =>{
    dispatch({type: "TOGGLE", id});
  };
  const removeTask = (id: number) =>{
    dispatch({type: "REMOVE", id});
  };
  return {tasks, addTask, toggleTask, removeTask};
}
