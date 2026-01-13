"use client";

import { motion } from "framer-motion";

interface TimelineItemProps {
    title: string;
    organization: string;
    date: string;
    description: string;
    index: number;
}

export default function TimelineItem({
    title,
    organization,
    date,
    description,
    index,
}: TimelineItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-8 pb-12 border-l border-slate-custom last:border-l-0 last:pb-0"
        >
            <div className="absolute left-[-5px] top-0 h-2.5 w-2.5 rounded-full bg-cyan ring-4 ring-navy" />
            <div className="mb-1 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <span className="text-sm text-gray-500">{date}</span>
            </div>
            <p className="text-base font-medium text-cyan mb-2">{organization}</p>
            <p className="text-gray-400">{description}</p>
        </motion.div>
    );
}
