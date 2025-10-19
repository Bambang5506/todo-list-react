import React from 'react';
import { App } from './app';

export function TodoItem({ todo, toggleComplete, deleteTodo }) {
  return (
    <li className={todo.completed ? 'completed' : ''}>
      <span onClick={() => toggleComplete(todo.id)}>
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>Hapus</button>
    </li>
  );
}

export default TodoItem;

