import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((reponse) => {
        setTodos(reponse.data);
      })
      .catch(() => {
        setError("Une erreur est survenue lors du chargement des données.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Chargement des tâches...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Liste des tâches</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title} {" "}
            {todo.completed ? "(Complétée)" : "(Non complétée)"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
