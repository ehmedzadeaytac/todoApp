import React from "react";
import styled from "styled-components";
import { ListGroupItem } from "reactstrap";
import { FaCheck, FaTimes } from "react-icons/fa";

const StyledItem = styled(ListGroupItem)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding: 15px 20px;
  font-size: 1.2rem;
  background-color: ${(props) => (props.$completed ? "#e8f5e9" : "#ffffff")};
`;

const TodoText = styled.span`
  flex-grow: 1;
  margin: 0 20px;
  text-decoration: ${(props) => (props.$completed ? "line-through" : "none")};
  color: ${(props) => (props.$completed ? "#81c784" : "#212121")};
  cursor: pointer;
`;

const CircleCheck = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid #4caf50;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: ${(props) => (props.$completed ? "#4caf50" : "transparent")};
  color: ${(props) => (props.$completed ? "#ffffff" : "transparent")};
  font-size: 0.9rem;
`;

const DeleteBtn = styled.button`
  background: none;
  border: none;
  color: #d32f2f;
  font-size: 1.3rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export default function TodoItem({ todo, onToggle, onDeleteTrigger }) {
  return (
    <StyledItem $completed={todo.completed}>
      <CircleCheck 
        $completed={todo.completed} 
        onClick={() => onToggle(todo.id)}
      >
        <FaCheck />
      </CircleCheck>
      
      <TodoText 
        $completed={todo.completed}
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </TodoText>

      <DeleteBtn onClick={() => onDeleteTrigger(todo)}>
        <FaTimes />
      </DeleteBtn>
    </StyledItem>
  );
}