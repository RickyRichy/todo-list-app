'use client';
import React from 'react';
import TodoItem from './TodoItem';

interface TodoListProps {
  list: { id: number; value: string; completed: boolean }[];
  deleteItem: (id: number) => void;
  editItem: (index: number) => void;
  moveUp: (index: number) => void;
  moveDown: (index: number) => void;
  toggleComplete: (id: number) => void;
}

export default function TodoList({
  list,
  deleteItem,
  editItem,
  moveUp,
  moveDown,
  toggleComplete,
}: TodoListProps) {
  if (list.length === 0)
    return (
      <div style={{ textAlign: 'center', fontSize: '1.2rem', color: '#777' }}>
        MOVE YOUR ASS & DO SOMETHING!
      </div>
    );

  return (
    <div className="todo-list">
      {list.map((item, index) => (
        <TodoItem
          key={item.id}
          value={item.value}
          completed={item.completed}
          onToggleComplete={() => toggleComplete(item.id)}
          onDelete={() => deleteItem(item.id)}
          onEdit={() => editItem(index)}
          onMoveUp={() => moveUp(index)}
          onMoveDown={() => moveDown(index)}
          disableUp={index === 0}
          disableDown={index === list.length - 1}
        />
      ))}
    </div>
  );
}
