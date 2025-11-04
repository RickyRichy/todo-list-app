'use client';
import React from 'react';
import '../globals.scss'

interface TodoInputProps {
  userInput: string;
  setUserInput: (value: string) => void;
  handleAction: () => void;
  editMode: boolean;
}

export default function TodoInput({
  userInput,
  setUserInput,
  handleAction,
  editMode,
}: TodoInputProps) {
  return (
    <div className='todo-input'>
      <input
        placeholder={editMode ? 'Edit item...' : 'Add item...'}
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault(); // tránh reload form
            handleAction();
          }
        }}
      />
      <button className='add-btn' onClick={handleAction}>
        {editMode ? 'Update' : 'Add'}
      </button>
    </div>
  );
}
