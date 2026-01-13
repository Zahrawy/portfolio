"use client";

import { motion } from "framer-motion";
import { siteData, aboutSections } from "@/data/data";
import TimelineItem from "@/app/components/sections/TimelineItem";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

export default function About() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
            >
                <h1 className="text-4xl font-bold mb-8 text-center sm:text-left text-white">About Me</h1>

                {/* Bio Section */}
                <div className="bg-slate-custom rounded-2xl p-8 border border-white/10 mb-12">
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                        Hello! I&apos;m <span className="text-cyan font-semibold">{siteData.fullName}</span>,
                        a dedicated {siteData.title} based in {siteData.location}.
                    </p>
                    <div className="text-gray-300 text-lg leading-relaxed">
                        {/* Render simplified bio with highlighted tech */}
                        {aboutSections.bio.split("**").map((part, index) =>
                            index % 2 === 1 ? <span key={index} className="text-cyan font-semibold">{part}</span> : part
                        )}
                    </div>
                </div>

                {/* Timeline Section */}
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Experience */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <FaBriefcase className="text-cyan h-6 w-6" />
                            <h2 className="text-2xl font-bold text-white">Experience</h2>
                        </div>
                        <div>
                            {aboutSections.experience.map((item, index) => (
                                <TimelineItem
                                    key={index}
                                    title={item.title}
                                    organization=""
                                    date=""
                                    description={item.description}
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Education */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <FaGraduationCap className="text-cyan h-6 w-6" />
                            <h2 className="text-2xl font-bold text-white">Education</h2>
                        </div>
                        <div>
                            {aboutSections.education.map((item, index) => (
                                <TimelineItem
                                    key={index}
                                    title={item.title}
                                    organization=""
                                    date=""
                                    description={item.description}
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
