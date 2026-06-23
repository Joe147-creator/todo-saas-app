"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <header
            style={{
                background: "#111827",
                color: "white",
                padding: "18px 40px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 2px 10px rgba(0,0,0,.2)",
            }}
        >
            <h2 style={{ fontWeight: "bold" }}>
                ✅ Task Manager
            </h2>

            <nav
                style={{
                    display: "flex",
                    gap: "20px",
                }}
            >
                <Link
                    href="/"
                    style={{
                        color: "white",
                        textDecoration: "none",
                    }}
                >
                    Home
                </Link>

                <Link
                    href="/tasks"
                    style={{
                        color: "white",
                        textDecoration: "none",
                    }}
                >
                    View Tasks
                </Link>
            </nav>
        </header>
    );
}