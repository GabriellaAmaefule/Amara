
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-gray-950/90 backdrop-blur-md text-white px-6 md:px-16 py-5 shadow-lg">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                {/* LOGO */}
                <Link href="/" className="text-2xl font-bold" onClick={closeMenu}>
                    Margaret<span className="text-purple-500">.</span>
                </Link>

                {/* MOBILE MENU BUTTON */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white text-2xl"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? "✕" : "☰"}
                </button>

                {/* NAVIGATION LINKS */}
                <div
                    className={`${isOpen ? "flex" : "hidden"
                        } md:flex flex-col md:flex-row absolute md:static top-full left-0 w-full md:w-auto bg-gray-950 md:bg-transparent px-6 md:px-0 py-5 md:py-0 gap-6 md:gap-8 text-sm text-gray-300`}
                >
                    <Link href="#home" onClick={closeMenu} className="hover:text-purple-400 transition">
                        Home
                    </Link>

                    <Link href="#about" onClick={closeMenu} className="hover:text-purple-400 transition">
                        About
                    </Link>

                    <Link href="#skills" onClick={closeMenu} className="hover:text-purple-400 transition">
                        Skills
                    </Link>

                    <Link href="#projects" onClick={closeMenu} className="hover:text-purple-400 transition">
                        Projects
                    </Link>

                    <Link href="#contact" onClick={closeMenu} className="hover:text-purple-400 transition">
                        Contact
                    </Link>
                </div>

                {/* HIRE ME BUTTON */}
                <a
                    href="#contact"
                    onClick={closeMenu}
                    className="hidden md:inline-block bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-lg text-sm font-semibold transition"
                >
                    Hire Me
                </a>

            </div>
        </nav>
    );
}
