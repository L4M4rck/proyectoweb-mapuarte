"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import Image from "next/image";

// Dummy data for courses
const courses = [
  {
    id: "course_1",
    title: "The Minimalist Web: UI/UX Principles",
    description: "A comprehensive PDF guide to designing web interfaces that breathe. Learn the secrets of whitespace, typography, and contrast.",
    price: "$49",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "course_2",
    title: "Mastering Framer Motion",
    description: "Step-by-step PDF tutorial on creating the smoothest web animations. From conceptualizing to reacting in code.",
    price: "$79",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function CoursesPage() {
  return (
    <div className="flex flex-col gap-24 pb-24 w-full">
      {/* Header */}
      <motion.section 
        className="pt-24 sm:pt-32 flex flex-col gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter">
          Master the Craft.
        </h1>
        <p className="text-lg opacity-70 max-w-2xl">
          Actionable, no-fluff knowledge packaged in beautifully crafted PDFs. Expand your frontend and design skills at your own pace.
        </p>
      </motion.section>

      {/* Courses Grid */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20"
      >
        {courses.map((course) => (
          <motion.div key={course.id} variants={itemVariants} className="flex flex-col gap-6">
            <div className="relative w-full aspect-[4/3] bg-gray-100 dark:bg-gray-900 group overflow-hidden">
              <Image 
                src={course.image}
                alt={course.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute top-4 right-4 bg-white text-black px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                {course.price}
              </div>
            </div>
            
            <div className="flex flex-col gap-2 border-b border-black/10 dark:border-white/10 pb-8 h-full">
              <div className="flex items-center gap-2 opacity-50 mb-2">
                <BookOpen size={16} />
                <span className="text-xs font-semibold tracking-widest uppercase">PDF Course</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight">{course.title}</h2>
              <p className="opacity-70 text-sm leading-relaxed flex-1">
                {course.description}
              </p>
              
              <button className="mt-6 flex items-center justify-between gap-4 w-full bg-foreground text-background px-6 py-4 font-medium hover:opacity-80 transition-opacity">
                <span>Buy Course</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        ))}
      </motion.section>
    </div>
  );
}
