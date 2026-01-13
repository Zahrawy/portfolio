"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/data";
import ProjectCard from "@/app/components/sections/ProjectCard";

export default function Projects() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-4xl font-bold mb-12 text-center sm:text-left text-white">My Projects</h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            title={project.title}
                            description={project.description}
                            technologies={project.technologies}
                            githubUrl={project.githubUrl}
                            demoUrl={project.demoUrl}
                            image={project.image || "https://placehold.co/600x400/1e293b/00b4d8?text=Project"} // Fallback image
                            index={index}
                            category={project.category}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
