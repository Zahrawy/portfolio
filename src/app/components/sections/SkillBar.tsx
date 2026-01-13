"use client";

import { motion } from "framer-motion";

interface SkillBarProps {
    name: string;
    level: number;
    index: number;
}

export default function SkillBar({ name, level, index }: SkillBarProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="mb-6"
        >
            <div className="flex justify-between mb-1">
                <span className="text-base font-medium text-white">{name}</span>
                <span className="text-sm font-medium text-gray-400">{level}%</span>
            </div>
            <div className="w-full bg-slate-custom rounded-full h-2.5">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${level}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    className="bg-cyan h-2.5 rounded-full"
                ></motion.div>
            </div>
        </motion.div>
    );
}
