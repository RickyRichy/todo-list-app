'use client';
import React from 'react';
import { FaChevronUp, FaChevronDown } from "react-icons/fa6";

interface TodoItemProps {
  value: string;
  completed: boolean;
  onToggleComplete: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  disableUp: boolean;
  disableDown: boolean;
}

export default function TodoItem({
  value,
  completed,
  onToggleComplete,
  onDelete,
  onEdit,
  onMoveUp,
  onMoveDown,
  disableUp,
  disableDown,
}: TodoItemProps) {
  return (
    <div className={`todo-item grid grid-cols-[1fr_auto] items-center transition-[background] duration-[0.3s] p-2.5 border-b-[#ccc] border-b border-solid ${completed ? 'completed' : ''}`}>
      <span className='task-text'>{value}</span>
      <div className="button-group">
        <div className="move-btn">
          <button
            className="move-up-btn"
            onClick={!disableUp ? onMoveUp : undefined}
            disabled={disableUp}
          >
            <FaChevronUp />
          </button>
          <button
            className="move-down-btn"
            onClick={!disableDown ? onMoveDown : undefined}
            disabled={disableDown}
          >
            <FaChevronDown />
          </button>
        </div>

        <div className="action-btn">
          <button
            className="complete-btn"
            onClick={onToggleComplete}
          >
            {completed ? "Undo" : "Complete"}
          </button>
          <button
            className="edit-btn"
            onClick={onEdit}
            disabled={completed}
          >
            Edit
          </button>
          <button
            className="delete-btn"
            onClick={onDelete}
            disabled={completed}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
