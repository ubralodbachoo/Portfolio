// app/components/Header.tsx
import Link from 'next/link';
import { personalInfo } from '../data/personal';

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/80 dark:bg-black/80 backdrop-blur-sm z-50 border-b border-zinc-200 dark:border-zinc-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-bold">
            {personalInfo.name.split(' ')[0]}
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="#about" className="hover:text-zinc-600 dark:hover:text-zinc-400">
              About
            </Link>
            <Link href="#experience" className="hover:text-zinc-600 dark:hover:text-zinc-400">
              Experience
            </Link>
            <Link href="#projects" className="hover:text-zinc-600 dark:hover:text-zinc-400">
              Projects
            </Link>
            <Link href="#contact" className="hover:text-zinc-600 dark:hover:text-zinc-400">
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}