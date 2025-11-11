"use client";
import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { LuGripVertical } from "react-icons/lu";
import { BiEditAlt, BiTrash } from "react-icons/bi";
import { FaCheck } from "react-icons/fa6";

interface TodoItemProps {
  id: string;
  value: string;
  completed: boolean;
  createdAt: string;
  onToggleComplete: () => void;
  onDelete: () => void;
  onEdit: () => void;
}

/**
 * TodoItem:
 * - Dùng useSortable để nhận transform/transition/isDragging
 * - Khi đang drag, phần tử gốc sẽ được ẩn (opacity: 0) — DragOverlay sẽ hiển thị bản "overlay" đi theo chuột
 * - Dùng transform (translate) chứ không đổi sang position:absolute để tránh "nhảy"
 */
export default function TodoItem({
  id,
  value,
  completed,
  createdAt,
  onToggleComplete,
  onDelete,
  onEdit,
}: TodoItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    // Khi đang kéo ẩn phần tử gốc (overlay sẽ hiển thị)
    opacity: isDragging ? 0 : 1,
    // Khi không drag vẫn đảm bảo full width
    background: completed ? "#f0fff0" : "#fff",
    boxShadow: isDragging ? "0 10px 20px rgba(0,0,0,0.12)" : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      data-id={id}
      aria-roledescription="Draggable item"
      className="todo-item">
      <LuGripVertical className="cursor-grab text-xl" {...listeners} />
      <div className="task-info grid gap-1 template-rows-2">
        <span
          className="task-text"
          style={{
            textDecoration: completed ? "line-through" : "none",
            opacity: completed ? 0.6 : 1,
          }}>
          {value}
        </span>
        <span>Create at: {createdAt}</span>
      </div>

      <div className="button-group">
        <button onClick={onToggleComplete} className="complete-btn">
          <FaCheck />
          {completed ? "Undo" : "Complete"}
        </button>
        <button onClick={onEdit} disabled={completed} className="edit-btn">
          <BiEditAlt />
          Edit
        </button>
        <button onClick={onDelete} disabled={completed} className="delete-btn">
          <BiTrash />
          Delete
        </button>
      </div>
    </div>
  );
}
