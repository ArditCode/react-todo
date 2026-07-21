import { useState } from "react";
import TodoList from "./TodoList";
import CssBaseline from "@mui/material/CssBaseline"
import Navbar from "./Navbar";

import "./App.css";

function App() {
  return (
    <>
    <CssBaseline />
    <Navbar />
    <TodoList />
    </>
  );
}

export default App;
