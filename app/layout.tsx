import "./globals.css";
import { TaskProvider } from "@/context/TaskContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen flex flex-col">

        <TaskProvider>

          <Header />

          <main className="flex-1 p-6">
            {children}
          </main>

          <Footer />

        </TaskProvider>

      </body>
    </html>
  );
}