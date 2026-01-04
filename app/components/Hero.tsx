import { personalInfo } from '../data/personal';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-zinc-50 to-white dark:from-black dark:to-zinc-900">
      <div className="text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold mb-4">
          {personalInfo.name}
        </h1>
        <p className="text-2xl md:text-2xl text-zinc-600 dark:text-zinc-400">
          {personalInfo.title}
        </p>
      </div>
    </section>
  );
}   