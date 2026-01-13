"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteData } from "@/data/data";
import { FaCode, FaLaptopCode } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 sm:p-8 lg:p-12 overflow-hidden bg-navy relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-20 text-white/5 animate-pulse">
        <FaCode size={200} />
      </div>
      <div className="absolute bottom-20 left-20 text-white/5 animate-pulse delay-700">
        <FaLaptopCode size={150} />
      </div>

      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Column: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-left"
        >
          <h2 className="text-xl text-cyan font-medium mb-4 tracking-wide">
            WELCOME TO MY WORLD
          </h2>
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 text-white leading-tight">
            Hi, I&apos;m <span className="text-cyan">{siteData.name.split(" ")[0]}</span>
            <span className="text-white">.</span>
          </h1>
          <h3 className="text-2xl sm:text-3xl text-gray-400 mb-6">
            <span className="text-white">a </span>
            <span className="text-cyan font-semibold">{siteData.title}</span>
          </h3>
          <p className="max-w-lg text-gray-400 text-lg mb-10 leading-relaxed border-l-4 border-cyan pl-6">
            {siteData.bio}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="px-8 py-3 rounded-lg bg-cyan text-navy font-bold hover:bg-cyan/90 transition-all duration-300 shadow-lg shadow-cyan/25 transform hover:-translate-y-1 block text-center"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 rounded-lg bg-transparent border-2 border-cyan text-cyan font-bold hover:bg-cyan/10 transition-all duration-300 block text-center"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative w-full aspect-square max-w-[500px] mx-auto">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-cyan rounded-3xl blur-3xl opacity-20 -rotate-6 scale-95" />

            {/* Image Container */}
            <div className="relative w-full h-full bg-slate-custom rounded-3xl overflow-hidden border border-white/10 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* 
                  TODO: REPLACE THIS IMAGE URL
                  Download a real image of you working or a high-quality stock photo
                  and place it in public/images/profile.jpg
               */}
              <Image
                src="/images/image1.jpeg"
                alt="Mohammad Zahrawy"
                fill
                className="object-cover"
                priority
              />

              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-navy to-transparent">
                <div className="flex gap-4 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="text-xs text-cyan font-mono">
                    Coding the future...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
