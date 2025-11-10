'use client';
import React, { useState } from 'react';
import TodoItem from './TodoItem';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverlay,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';

interface Task {
  id: string;
  value: string;
  completed: boolean;
}

interface TodoListProps {
  list: Task[];
  setList: React.Dispatch<React.SetStateAction<Task[]>>;
  deleteItem: (id: string) => void;
  editItem: (index: number) => void;
  toggleComplete: (id: string) => void;
}

/**
 * TodoList:
 * - DndContext + SortableContext để sắp xếp
 * - Dùng DragOverlay để render bản "dragged item" theo chuột (không bị nhảy, luôn nằm trên)
 * - sensors: PointerSensor với activationConstraint distance = 0 để không có delay
 */
export default function TodoList({
  list,
  setList,
  deleteItem,
  editItem,
  toggleComplete,
}: TodoListProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Sensor: activation ngay lập tức, không delay
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 0,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveId(active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;
    const activeIdStr = active.id as string;
    const overIdStr = over.id as string;

    if (activeIdStr === overIdStr) return;

    const oldIndex = list.findIndex((t) => t.id === activeIdStr);
    const newIndex = list.findIndex((t) => t.id === overIdStr);

    if (oldIndex === -1 || newIndex === -1) return;

    const newList = arrayMove(list, oldIndex, newIndex);
    setList(newList);
  };

  // Khi drag bị hủy (ví dụ ESC), xóa active
  const handleDragCancel = () => setActiveId(null);

  // helper lấy task hiện tại theo id
  const activeTask = activeId ? list.find((t) => t.id === activeId) ?? null : null;

  if (list.length === 0)
    return (
      <div className='text-center text-[1.1rem] text-[#777]'>
        MOVE YOUR ASS & DO SOMETHING!
      </div>
    );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      {/* Container có position: relative và overflow: visible để overlay hiển thị đúng */}
      <div
        className="todo-list"
        style={{
          position: 'relative',
          overflow: 'visible',
        }}
      >
        <SortableContext items={list.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <div className='flex flex-col gap-[8]'>
            {list.map((item, index) => (
              <TodoItem
                key={item.id}
                id={item.id}
                value={item.value}
                completed={item.completed}
                onToggleComplete={() => toggleComplete(item.id)}
                onDelete={() => deleteItem(item.id)}
                onEdit={() => editItem(index)}
              />
            ))}
          </div>
        </SortableContext>

        {/* DragOverlay: hiển thị bản item theo con trỏ, luôn nằm trên các phần tử khác */}
        <DragOverlay dropAnimation={{ duration: 120, easing: 'ease' }}>
          {activeTask ? (
            // <div className='todo-item'
            //   style={{
            //     width: '100%',
            //     padding: '10px 12px',
            //     borderRadius: 8,
            //     boxShadow: '0 12px 30px rgba(0,0,0,0.18)',
            //     background: activeTask.completed ? '#f0fff0' : '#fff',
            //     display: 'flex',
            //     justifyContent: 'space-between',
            //     alignItems: 'center',
            //     zIndex: 9999, // chắc chắn nằm trên
            //     pointerEvents: 'none', // tránh cản sự kiện chuột
            //   }}
            // >
            //   <PiDotsSixVerticalBold />
              
            //   <div className='task-text' style={{ flex: 1 }}>{activeTask.value}</div>
            //   <div className='button-group' style={{ display: 'flex', gap: 8, marginLeft: 12 }}>
            //     <button disabled className="complete-btn">
            //       {activeTask.completed ? 'Undo' : 'Complete'}
            //     </button>
            //     <button disabled className="edit-btn">
            //       Edit
            //     </button>
            //     <button disabled className="delete-btn">
            //       Delete
            //     </button>
            //   </div>
            // </div>
            <TodoItem
                key={activeTask.id}
                id={activeTask.id}
                value={activeTask.value}
                completed={activeTask.completed}
                onToggleComplete={() => toggleComplete(activeTask.id)}
                onDelete={() => deleteItem(activeTask.id)}
                onEdit={() => editItem(list.findIndex((t) => t.id === activeTask.id))}
              />
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}
