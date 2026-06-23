"use client";

import Link from "next/link";

export default function Header() {
    return (
        <header className="bg-black text-white px-6 py-4 flex justify-between items-center shadow-md">
            <h1 className="text-xl font-bold">To-Do Pro</h1>

            <nav className="flex gap-6">
                <Link href="/" className="hover:text-yellow-400">
                    Home
                </Link>
                <Link href="/tasks" className="hover:text-yellow-400">
                    Tasks
                </Link>
            </nav>
        </header>
    );
}