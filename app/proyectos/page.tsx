"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoreHorizontal, X } from "lucide-react";
import Image from "next/image";

// Dummy data for portfolio mapped to Mapuarte's context
const allProjects = [
  {
    id: 1,
    title: "Editorial Campaign",
    category: "Contenido y Producción",
    year: "2024",
    image: "https://images.unsplash.com/photo-1524678714210-9917a6c619c2?q=80&w=2069&auto=format&fit=crop",
    description: "Dirección de arte y producción integral para campaña editorial. Enfocada en transmitir la esencia cultural de la marca a través de un storytelling visual contundente y estilismo inmersivo."
  },
  {
    id: 2,
    title: "Brand Identity",
    category: "Branding & Strategy",
    year: "2024",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
    description: "Desarrollo completo de identidad visual y estrategia de posicionamiento. Creación de un sistema de diseño cohesionado que refleja los valores fundamentales y la visión a largo plazo del cliente."
  },
  {
    id: 3,
    title: "Artist Identity",
    category: "Imagen",
    year: "2023",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop",
    description: "Construcción de imagen para artistas emergentes. Incluye consultoría de estilo, dirección creativa para portadas de sencillos y diseño de concepto visual de manera integral."
  },
  {
    id: 4,
    title: "Cultural Strategy",
    category: "Estrategia y Crecimiento",
    year: "2023",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop",
    description: "Diseño de estrategias de crecimiento basadas en insights culturales. Conectamos marcas con comunidades específicas mediante experiencias auténticas y alianzas de alto impacto."
  },
  {
    id: 5,
    title: "Makü Campaign",
    category: "Contenido y Producción",
    year: "2023",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2080&auto=format&fit=crop",
    description: "Campaña audiovisual para Makü Origen. Producción de piezas para redes sociales resaltando el valor de lo artesanal."
  }
];

const categories = ["Todos", "Contenido y Producción", "Branding & Strategy", "Imagen", "Estrategia y Crecimiento"];

export default function ProyectosPage() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredProjects = activeCategory === "Todos" 
    ? allProjects 
    : allProjects.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col gap-16 pb-24 w-full pt-12">
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full mb-12"
      >
        <div className="w-full flex flex-col md:flex-row items-center md:items-start justify-between gap-12 relative px-4 sm:px-8">
          
          <div className="hidden md:block w-1/4" />

          {/* Center Title */}
          <div className="w-full md:w-1/2 flex justify-center">
            <h1 className="text-6xl sm:text-[7rem] md:text-[9rem] font-bold tracking-tighter leading-none text-center">
              Proyectos.
            </h1>
          </div>

          {/* Right Description */}
          <div className="w-full md:w-1/4 flex flex-col items-center md:items-start gap-5 mt-4">
            <p className="text-sm font-medium opacity-70 leading-relaxed text-center md:text-left">
              Estrategia y producción visual para marcas y artistas. Aquí una selección de proyectos recientes y detallados.
            </p>
          </div>

        </div>
      </motion.div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 px-4 sm:px-8 -mt-8 mb-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setActiveCategory(category);
              setExpandedId(null); // Reset expanded state when changing categories
            }}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
              activeCategory === category 
                ? "bg-black text-white scale-105 shadow-md" 
                : "bg-black/5 hover:bg-black/10 opacity-70"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="px-4 sm:px-8">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-background rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col shadow-sm border border-foreground/10"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between p-4 sm:p-5 border-b border-foreground/10">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold tracking-tight">{project.title}</h3>
                    <span className="text-xs font-medium opacity-40 uppercase tracking-widest hidden sm:block">/{project.year}/</span>
                  </div>
                  <button 
                    onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                    className="p-1.5 hover:bg-foreground/10 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-foreground/20"
                    aria-label={expandedId === project.id ? "Close description" : "Expand description"}
                    title="Detalles"
                  >
                    {expandedId === project.id ? <X size={20} /> : <MoreHorizontal size={20} />}
                  </button>
                </div>

                {/* Expandable Description */}
                <AnimatePresence>
                  {expandedId === project.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden bg-foreground/5"
                    >
                      <div className="p-4 sm:p-6 text-sm opacity-80 font-medium border-b border-foreground/10">
                        <span className="block text-xs uppercase opacity-70 mb-2 font-bold tracking-wider">{project.category}</span>
                        {project.description}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Image */}
                <div className="relative w-full aspect-video sm:aspect-[4/3] bg-foreground/10 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className={`object-cover transition-transform duration-1000 ${expandedId === project.id ? 'scale-100' : 'hover:scale-105'}`}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
