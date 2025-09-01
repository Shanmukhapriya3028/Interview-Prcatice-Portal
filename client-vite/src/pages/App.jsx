import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../style.css";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="shadow-md bg-white sticky top-0 z-50">
        <Navbar />
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="bg-white shadow-lg rounded-2xl p-6 min-h-[70vh]">
          <Outlet />
        </div>
      </main>

    </div>
  );
}

export default App;
