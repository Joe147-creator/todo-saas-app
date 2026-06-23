"use client";

import { useState } from "react";
import { Task } from "@/types/task";
import { useTasks } from "@/context/TaskContext";

export default function TaskItem({ task }: { task: Task }) {
    const { deleteTask, editTask, toggleComplete } = useTasks();

    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState(task.text);

    const save = () => {
        editTask(task.id, text);
        setIsEditing(false);
    };

    const categoryColor =
        task.category === "Work"
            ? "bg-blue-100 text-blue-700"
            : task.category === "School"
                ? "bg-green-100 text-green-700"
                : "bg-purple-100 text-purple-700";

    const priorityColor =
        task.priority === "High"
            ? "bg-red-100 text-red-700"
            : task.priority === "Medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-700";

    return (
        <div className="bg-white rounded-xl shadow-md p-5 mb-4 flex justify-between items-center">

            <div className="flex flex-col gap-2">

                {/* TASK TEXT */}
                {isEditing ? (
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="border p-2 text-black rounded"
                    />
                ) : (
                    <p
                        className={`font-semibold text-black ${task.completed ? "line-through opacity-60" : ""
                            }`}
                    >
                        {task.text}
                    </p>
                )}

                {/* TAGS */}
                <div className="flex gap-2">

                    <span className={`text-xs px-2 py-1 rounded-full ${categoryColor}`}>
                        {task.category}
                    </span>

                    <span className={`text-xs px-2 py-1 rounded-full ${priorityColor}`}>
                        {task.priority}
                    </span>

                </div>

            </div>

            {/* ACTIONS */}
            <div className="flex gap-2 flex-wrap">

                <button
                    onClick={() => toggleComplete(task.id)}
                    className="bg-indigo-600 text-white px-3 py-1 rounded"
                >
                    ✓
                </button>

                {isEditing ? (
                    <button
                        onClick={save}
                        className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                        Save
                    </button>
                ) : (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                        Edit
                    </button>
                )}

                <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                >
                    Delete
                </button>

            </div>

        </div>
    );
}