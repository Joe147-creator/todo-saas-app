"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from "react";

import {
    Task,
    TaskCategory,
    TaskPriority,
} from "@/types/task";

interface TaskContextType {
    tasks: Task[];

    addTask: (
        text: string,
        category: TaskCategory,
        priority: TaskPriority
    ) => void;

    deleteTask: (id: number) => void;
    editTask: (id: number, newText: string) => void;
    toggleComplete: (id: number) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem("saas_tasks");
        if (saved) setTasks(JSON.parse(saved));
    }, []);

    useEffect(() => {
        localStorage.setItem("saas_tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (
        text: string,
        category: TaskCategory,
        priority: TaskPriority
    ) => {
        if (!text.trim()) return;

        setTasks([
            ...tasks,
            {
                id: Date.now(),
                text,
                category,
                priority,
                completed: false,
                createdAt: Date.now(),
            },
        ]);
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    const editTask = (id: number, newText: string) => {
        setTasks(
            tasks.map((t) =>
                t.id === id ? { ...t, text: newText } : t
            )
        );
    };

    const toggleComplete = (id: number) => {
        setTasks(
            tasks.map((t) =>
                t.id === id
                    ? { ...t, completed: !t.completed }
                    : t
            )
        );
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                deleteTask,
                editTask,
                toggleComplete,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const ctx = useContext(TaskContext);
    if (!ctx) throw new Error("useTasks must be used inside provider");
    return ctx;
}