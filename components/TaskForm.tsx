"use client";

import { useState } from "react";
import { useTasks } from "@/context/TaskContext";
import { TaskCategory, TaskPriority } from "@/types/task";
import { useRouter } from "next/navigation";

export default function TaskForm() {
    const [text, setText] = useState("");
    const [category, setCategory] = useState<TaskCategory>("Work");
    const [priority, setPriority] = useState<TaskPriority>("Medium");

    const { addTask } = useTasks();
    const router = useRouter();

    const submit = () => {
        addTask(text, category, priority);
        setText("");
    };

    return (
        <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-xl">

            <h1 className="text-3xl font-bold text-black mb-6 text-center">
                SaaS Task Manager
            </h1>

            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter task..."
                className="w-full border p-3 mb-4 rounded text-black"
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                className="w-full border p-3 mb-4 rounded text-black"
            >
                <option>Work</option>
                <option>School</option>
                <option>Personal</option>
            </select>

            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full border p-3 mb-4 rounded text-black"
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

            <button
                onClick={submit}
                className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
            >
                Add Task
            </button>

            <button
                onClick={() => router.push("/tasks")}
                className="w-full mt-3 bg-green-600 text-white py-3 rounded hover:bg-green-700"
            >
                View Dashboard
            </button>

        </div>
    );
}