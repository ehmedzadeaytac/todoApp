import React, { useState, useRef } from "react";
import styled from "styled-components";
import { Input, Button, ListGroup } from "reactstrap";
import TodoItem from "./components/TodoItem";
import DeleteModal from "./components/DeleteModal";

const TodoContainer = styled.div`
  max-width: 600px;
  margin: 60px auto;
  padding: 30px;
`;

const Title = styled.h1`
  color: #2e7d32;
  margin-bottom: 25px;
  font-weight: 700;
  font-size: 2.5rem;
`;

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Write Code", completed: true },
    { id: 2, text: "READ BOOK", completed: false },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);

  const nextId = useRef(3);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: nextId.current,
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
    nextId.current += 1;
  };

  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const triggerDeleteModal = (todo) => {
    setTodoToDelete(todo);
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (todoToDelete) {
      setTodos(todos.filter((todo) => todo.id !== todoToDelete.id));
      setIsModalOpen(false);
      setTodoToDelete(null);
    }
  };

  return (
    <TodoContainer>
      <Title>Todo List</Title>

      <form onSubmit={handleAddTodo} className="d-flex gap-2 mb-4">
        <Input
          type="text"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="fs-5 py-2"
        />
        <Button color="success" type="submit" className="px-4 fs-5 fw-bold">
          ADD
        </Button>
      </form>

      <ListGroup>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggleComplete}
            onDeleteTrigger={triggerDeleteModal}
          />
        ))}
      </ListGroup>

      <DeleteModal
        isOpen={isModalOpen}
        toggle={() => setIsModalOpen(false)}
        todoText={todoToDelete?.text || ""}
        onConfirm={confirmDelete}
      />
    </TodoContainer>
  );
}
