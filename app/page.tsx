"use client";
import React, { useState } from "react";
import TodoInput from "./_components/TodoInput";
import TodoList from "./_components/TodoList";

const TodoApp = () => {
  const [userInput, setUserInput] = useState("");
  const [list, setList] = useState<{ id: number; value: string; completed: boolean }[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  // Thêm hoặc sửa
  const handleAction = () => {
    if (userInput.trim() === "") return;

    if (editIndex !== null) {
      const updated = list.map((item, i) =>
        i === editIndex ? { ...item, value: userInput } : item
      );
      setList(updated);
      setEditIndex(null);
    } else {
      const newItem = { id: Math.random(), value: userInput, completed: false };
      setList([...list, newItem]);
    }

    setUserInput("");
  };

  // Xóa
  const deleteItem = (id: number) => {
    setList(list.filter((item) => item.id !== id));
  };

  // Bắt đầu sửa
  const editItem = (index: number) => {
    setUserInput(list[index].value);
    setEditIndex(index);
  };

  // Di chuyển lên
  const moveUp = (index: number) => {
    if (index === 0) return;
    const newList = [...list];
    [newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];
    setList(newList);
  };

  // Di chuyển xuống
  const moveDown = (index: number) => {
    if (index === list.length - 1) return;
    const newList = [...list];
    [newList[index + 1], newList[index]] = [newList[index], newList[index + 1]];
    setList(newList);
  };

  // Bật / tắt hoàn thành
  const toggleComplete = (id: number) => {
    const updated = list.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setList(updated);
  };

  return (
    <div className="container">
      <div className="title-section">
        <h1 className="head-title">TODO LIST</h1>
        <h2 className="sub-title">What&apos;re you waiting for? Do it now</h2>
      </div>

      <TodoInput
        userInput={userInput}
        setUserInput={setUserInput}
        handleAction={handleAction}
        editMode={editIndex !== null}
      />

      <TodoList
        list={list}
        deleteItem={deleteItem}
        editItem={editItem}
        moveUp={moveUp}
        moveDown={moveDown}
        toggleComplete={toggleComplete}
      />
    </div>
  );
};

export default TodoApp;
