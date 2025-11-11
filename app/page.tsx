'use client';
import React, { useState } from 'react';
import TodoInput from './_components/TodoInput';
import TodoList from './_components/TodoList';

const TodoApp = () => {
  const [userInput, setUserInput] = useState('');
  const [list, setList] = useState<
    { id: string; value: string; completed: boolean; createdAt: string }[]
  >([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  // Thêm hoặc sửa
  const handleAction = () => {
    if (userInput.trim() === '') return;

    if (editIndex !== null) {
      const updated = list.map((item, i) =>
        i === editIndex ? { ...item, value: userInput } : item
      );
      setList(updated);
      setEditIndex(null);
    } else {
      const newItem = {
        id: crypto.randomUUID(), // string id
        value: userInput,
        completed: false,
        createdAt: new Date().toLocaleString(),
      };
      setList([...list, newItem]);
    }

    setUserInput('');
    console.log(new Date().toLocaleString());
  };

  // Xóa
  const deleteItem = (id: string) => {
    setList(list.filter((item) => item.id !== id));
  };

  // Bắt đầu sửa
  const editItem = (index: number) => {
    setUserInput(list[index].value);
    setEditIndex(index);
  };

  // Bật / tắt hoàn thành
  const toggleComplete = (id: string) => {
    const updated = list.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setList(updated);
  };

  return (
    <div className="container mx-auto max-w-xl p-4">
      <div className="title-section text-center mb-6">
        <h1 className="head-title text-3xl font-bold">TODO LIST</h1>
        <h2 className="sub-title text-gray-500">
          What&apos;re you waiting for? Do it now
        </h2>
      </div>

      <TodoInput
        userInput={userInput}
        setUserInput={setUserInput}
        handleAction={handleAction}
        editMode={editIndex !== null}
      />

      <TodoList
        list={list}
        setList={setList}
        deleteItem={deleteItem}
        editItem={editItem}
        toggleComplete={toggleComplete}
      />
    </div>
  );
};

export default TodoApp;
