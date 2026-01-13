"use client";

import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

interface ProjectProps {
    title: string;
    description: string;
    technologies: string[];
    githubUrl: string;
    demoUrl: string;
    image: string;
    index: number;
    category?: string;
}

export default function ProjectCard({
    title,
    description,
    technologies,
    githubUrl,
    demoUrl,
    image,
    index,
    category,
}: ProjectProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-slate-custom rounded-xl overflow-hidden border border-white/5 hover:border-cyan/50 transition-colors group relative"
        >
            {category === "Real Project" && (
                <div className="absolute top-4 right-4 z-20 bg-cyan text-navy text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Real Project
                </div>
            )}
            <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/10 rounded-full hover:bg-cyan hover:text-navy transition-colors text-white"
                        title="View Code"
                    >
                        <FaGithub size={20} />
                    </a>
                    <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/10 rounded-full hover:bg-cyan hover:text-navy transition-colors text-white"
                        title="Live Demo"
                    >
                        <FaExternalLinkAlt size={18} />
                    </a>
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-cyan transition-colors">
                    {title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">{description}</p>
                <div className="flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 text-xs rounded-full bg-navy/50 text-cyan border border-cyan/20"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
