"use client";

import { useTasks } from "@/context/TaskContext";
import TaskItem from "@/components/TaskItem";

export default function TasksPage() {
    const { tasks } = useTasks();

    const total = tasks.length;
    const done = tasks.filter((t) => t.completed).length;
    const pending = total - done;

    return (
        <div className="max-w-4xl mx-auto">

            {/* DASHBOARD */}
            <div className="grid grid-cols-3 gap-4 mb-6">

                <div className="bg-white p-4 rounded-xl shadow text-center">
                    <p className="text-black font-bold">Total</p>
                    <p>{total}</p>
                </div>

                <div className="bg-green-100 p-4 rounded-xl shadow text-center">
                    <p className="text-green-700 font-bold">Done</p>
                    <p>{done}</p>
                </div>

                <div className="bg-yellow-100 p-4 rounded-xl shadow text-center">
                    <p className="text-yellow-700 font-bold">Pending</p>
                    <p>{pending}</p>
                </div>

            </div>

            {/* TASKS */}
            {tasks.length === 0 ? (
                <p className="text-center text-black">
                    No tasks yet — create your first task 🚀
                </p>
            ) : (
                tasks.map((task) => (
                    <TaskItem key={task.id} task={task} />
                ))
            )}

        </div>
    );
}