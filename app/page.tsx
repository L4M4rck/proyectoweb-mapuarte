"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MoreHorizontal, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// Dummy data for portfolio mapped to Mapuarte's context
const projects = [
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
];

// Services data for accordion
const services = [
  {
    id: 1,
    title: "Estrategia y Crecimiento",
    description: "Desarrollamos el núcleo de tu mensaje para conectar con audiencias globales. Estrategias culturales basadas en insights, posicionamiento y planificación a largo plazo.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop",
    tags: ["Posicionamiento", "Marketing", "Estrategia Digital", "Growth", "Consultoría"]
  },
  {
    id: 2,
    title: "Contenido y Producción",
    description: "Materializamos ideas en formatos de alto impacto visual y narrativo. Producción audiovisual, dirección de arte y storytelling para campañas memorables.",
    image: "https://images.unsplash.com/photo-1524678714210-9917a6c619c2?q=80&w=2069&auto=format&fit=crop",
    tags: ["Producción Audiovisual", "Dirección de Arte", "Storytelling", "Campañas", "Contenido Digital"]
  },
  {
    id: 3,
    title: "Branding & Identity",
    description: "Creación de identidades visuales memorables y coherentes. Desde el concepto creativo hasta la ejecución final, cada marca que tocamos se transforma.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
    tags: ["Identidad Visual", "Logo", "Sistema de Diseño", "Brand Book", "Naming"]
  },
  {
    id: 4,
    title: "Imagen y Styling",
    description: "Dirección de arte, styling y consultoría de imagen para artistas, marcas y figuras públicas. Construimos presencias visuales que impactan.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop",
    tags: ["Styling", "Consultoría de Imagen", "Dirección Creativa", "Moda"]
  },
  {
    id: 5,
    title: "Social Media",
    description: "Gestión estratégica de redes sociales con contenido curado, calendarios editoriales y análisis de métricas para maximizar el alcance orgánico.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2074&auto=format&fit=crop",
    tags: ["Instagram", "TikTok", "Estrategia de Contenido", "Community Management"]
  },
  {
    id: 6,
    title: "Diseño Gráfico",
    description: "Piezas gráficas de alto nivel para medios digitales e impresos. Diseño editorial, packaging, y materiales promocionales con identidad propia.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    tags: ["Editorial", "Packaging", "Ilustración", "Print", "Digital"]
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function Home() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [expandedService, setExpandedService] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-24 sm:gap-40 pb-24 w-full">
      
      {/* Hero Section - Matching Lena Harrer's huge rounded image layout */}
      <motion.section 
        className="relative w-full h-[88vh] rounded-[2rem] sm:rounded-[3rem] overflow-hidden bg-white flex flex-col justify-center items-center text-center -mt-10 sm:-mt-16"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Background Image */}
        <Image 
          src="https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2187&auto=format&fit=crop" 
          alt="Abstract Creative Background"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80" />

        {/* Big Center Text */}
        <div className="relative z-10 flex flex-col items-center justify-center px-4">
          <motion.h1 
            variants={itemVariants}
            className="text-[14vw] sm:text-[12vw] font-black tracking-tighter text-black leading-[0.85] mb-10 sm:mb-14"
          >
            Mapuarte
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-black/60 text-lg sm:text-2xl md:text-3xl font-medium tracking-wide uppercase"
          >
            Creative Director & Brand Strategist
          </motion.p>
        </div>

        {/* Bottom Left Content */}
        <motion.div 
          variants={itemVariants}
          className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 text-left text-black max-w-xs sm:max-w-sm"
        >
          <span className="text-xl mb-4 block opacity-80">+</span>
          <p className="font-bold text-lg leading-tight mb-2">
            Estrategia. Contenido. Producción.
          </p>
          <p className="text-sm sm:text-base opacity-80 font-medium leading-snug">
            Dirección creativa, branding y estrategia cultural para marcas, artistas y experiencias.
          </p>
        </motion.div>

        {/* Bottom Right Content */}
        <motion.div 
          variants={itemVariants}
          className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 text-right text-black"
        >
          <span className="text-xl mb-4 block opacity-80">+</span>
          <p className="font-bold text-lg leading-tight mb-1">
            based in Colombia
          </p>
          <p className="text-sm sm:text-base opacity-80 font-medium">
            & Global
          </p>
        </motion.div>
      </motion.section>

      {/* Selected Works - Portfolio */}
      <section id="proyectos" className="flex flex-col gap-12 px-2 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full py-16 sm:py-24 mb-4"
        >
          <div className="w-full flex flex-col md:flex-row items-center md:items-start justify-between gap-12 relative px-4 sm:px-8">
            
            {/* Left number */}
            <div className="hidden md:block md:w-1/4 text-sm font-medium opacity-60 font-mono mt-4">
              ({projects.length})
            </div>

            {/* Center Title */}
            <div className="w-full md:w-1/2 flex justify-center">
              <h2 className="text-6xl sm:text-[7rem] md:text-[9rem] font-bold tracking-tighter leading-none text-center">
                Proyectos.
              </h2>
            </div>

            {/* Right Description & Button */}
            <div className="w-full md:w-1/4 flex flex-col items-center md:items-start gap-5 mt-4">
              <p className="text-sm font-medium opacity-70 leading-relaxed text-center md:text-left">
                Estrategia y producción visual para marcas y artistas. Aquí una selección de proyectos recientes.
              </p>
              <Link 
                href="/proyectos" 
                className="inline-flex items-center gap-3 bg-section-dark text-white px-6 py-2.5 rounded-full text-xs font-bold hover:scale-105 transition-transform"
              >
                <span>Todos los proyectos</span>
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </Link>
            </div>

          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2, ease: "easeOut" }}
              className="bg-background rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col shadow-sm border border-foreground/10"
            >
              {/* Card Header matching reference */}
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
              <div className="relative w-full aspect-video sm:aspect-[4/3] bg-foreground/10 overflow-hidden group/img cursor-pointer">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-all duration-700 ease-out group-hover/img:scale-110 group-hover/img:blur-[6px]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Overlay text on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 z-10">
                  <span className="text-white text-sm font-bold tracking-widest uppercase">Ver proyecto</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section - Lena Harrer Accordion Style */}
      <section id="servicios" className="relative w-full rounded-[2rem] sm:rounded-[3rem] overflow-hidden bg-black text-white py-16 sm:py-24 px-6 sm:px-12 my-8">
        
        {/* Video/GIF Background Placeholder - swap src later with actual content */}
        {/* <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"><source src="/path-to-video.mp4" type="video/mp4" /></video> */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 pointer-events-none" />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start gap-6 mb-16">
            <div className="w-3 h-3 rounded-full bg-white mt-4 shrink-0" />
            <div>
              <h2 className="text-5xl sm:text-7xl md:text-[6rem] font-bold tracking-tighter leading-none">
                Services.
                <sup className="text-lg sm:text-xl font-medium opacity-60 ml-2">({services.length})</sup>
              </h2>
            </div>
          </div>

          {/* Accordion List */}
          <div className="flex flex-col">
            {services.map((service, index) => (
              <div key={service.id} className="border-t border-white/15">
                {/* Row Header */}
                <button
                  onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                  className="w-full flex items-center justify-between py-6 sm:py-8 group cursor-pointer"
                >
                  <div className="flex items-center gap-8 sm:gap-12">
                    <span className="text-xs sm:text-sm font-mono opacity-40 w-10">({String(index + 1).padStart(3, '0')})</span>
                    <h3 className="text-lg sm:text-2xl font-bold tracking-tight group-hover:opacity-70 transition-opacity">
                      {service.title}
                    </h3>
                  </div>
                  <div className="w-8 h-8 flex items-center justify-center text-xl font-light opacity-60 group-hover:opacity-100 transition-opacity">
                    {expandedService === service.id ? '−' : '+'}
                  </div>
                </button>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedService === service.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 sm:pb-12 pl-[4.5rem] sm:pl-[5.5rem] pr-4">
                        <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                          {/* Thumbnail */}
                          <div className="relative w-full md:w-48 h-32 md:h-32 rounded-xl overflow-hidden shrink-0 bg-white/10">
                            <Image
                              src={service.image}
                              alt={service.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 192px"
                            />
                          </div>

                          {/* Description */}
                          <div className="flex-1">
                            <p className="text-sm sm:text-base opacity-70 font-medium leading-relaxed mb-6 max-w-lg">
                              {service.description}
                            </p>
                            
                            {/* Category Tags */}
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] uppercase tracking-widest opacity-40 mr-2 hidden sm:block">Categorías:</span>
                              <div className="flex flex-wrap gap-2">
                                {service.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-3 py-1 rounded-full border border-white/20 text-[10px] sm:text-xs font-medium opacity-70"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            {/* Bottom border */}
            <div className="border-t border-white/15" />
          </div>

          {/* Get Started Button */}
          <div className="mt-12 flex justify-center">
            <a
              href="mailto:hello@mapuarte.com"
              className="inline-block px-8 py-3 rounded-full border border-white/30 text-sm font-bold hover:bg-white hover:text-black transition-all duration-300"
            >
              Get started
            </a>
          </div>
        </div>
      </section>

      {/* Minimal About / Banner */}
      <motion.section 
        id="about"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-section-dark text-white p-12 sm:p-32 rounded-[2rem] sm:rounded-[3rem] flex flex-col items-center justify-center text-center gap-12 my-12"
      >
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter max-w-5xl leading-[1.1]">
          Creando identidades con impacto cultural.
        </h2>
        <a 
          href="mailto:hello@mapuarte.com"
          className="mt-4 text-2xl sm:text-3xl font-bold border-b-2 border-white pb-2 hover:opacity-70 transition-opacity"
        >
          Let's talk
        </a>
      </motion.section>
    </div>
  );
}
