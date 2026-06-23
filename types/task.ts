export type TaskCategory = "Work" | "School" | "Personal";
export type TaskPriority = "Low" | "Medium" | "High";

export interface Task {
    id: number;
    text: string;
    category: TaskCategory;
    priority: TaskPriority;
    completed: boolean;
    createdAt: number;
}