"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/data";
import SkillBar from "@/app/components/sections/SkillBar";
import { FaReact, FaNodeJs, FaDatabase, FaTools, FaJs, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiExpress, SiMongodb, SiPostman } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

// Map for icons
const iconMap: Record<string, React.ReactNode> = {
    "React.js": <FaReact />,
    "JavaScript (ES6+)": <FaJs />,
    "HTML": <FaHtml5 />,
    "CSS": <FaCss3Alt />,
    "Tailwind CSS": <SiTailwindcss />,
    "Node.js": <FaNodeJs />,
    "Express.js": <SiExpress />,
    "MongoDB": <SiMongodb />,
    "Mongoose": <FaDatabase />, // Using generic DB icon for Mongoose
    "Git & GitHub": <FaGitAlt />,
    "Postman": <SiPostman />,
    "VS Code": <VscVscode />,
};

export default function Skills() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
            >
                <h1 className="text-4xl font-bold mb-12 text-center sm:text-left text-white">My Skills</h1>

                <div className="grid gap-12">
                    {Object.entries(skills).map(([category, categorySkills], categoryIndex) => (
                        <div key={category} className="bg-slate-custom rounded-2xl p-8 border border-white/10">
                            <h2 className="text-2xl font-bold mb-6 text-cyan border-b border-white/10 pb-4 capitalize flex items-center gap-2">
                                {category}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-x-8">
                                {categorySkills.map((skill, index) => (
                                    <div key={skill.name} className="group">
                                        <div className="flex items-center gap-2 mb-2 text-gray-300">
                                            <span className="text-xl text-cyan group-hover:text-white transition-colors">
                                                {iconMap[skill.name] || <FaTools />}
                                            </span>
                                            <span className="font-medium">{skill.name}</span>
                                        </div>
                                        <SkillBar
                                            name="" // Name already shown above
                                            level={skill.level}
                                            index={categoryIndex * 2 + index}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
