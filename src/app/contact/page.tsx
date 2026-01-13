"use client";

import { useState, useRef, FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { contactInfo } from "@/data/data";
import { FaEnvelope, FaGithub } from "react-icons/fa";

export default function Contact() {
    const form = useRef<HTMLFormElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const sendEmail = (e: FormEvent) => {
        e.preventDefault();
        if (!form.current) return;

        setIsSubmitting(true);
        setStatus("idle");

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            console.error("EmailJS environment variables missing.");
            setStatus("error");
            setIsSubmitting(false);
            return;
        }

        emailjs
            .sendForm(serviceId, templateId, form.current, publicKey)
            .then(
                (result) => {
                    console.log(result.text);
                    setStatus("success");
                    form.current?.reset();
                },
                (error) => {
                    console.log(error.text);
                    setStatus("error");
                }
            )
            .catch((err) => {
                console.error("Error sending email:", err);
                setStatus("error");
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
            >
                <h1 className="text-4xl font-bold mb-12 text-center sm:text-left text-white">Contact Me</h1>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <h2 className="text-2xl font-bold mb-6 text-cyan">Get in Touch</h2>
                        <p className="text-gray-400 leading-relaxed">
                            {contactInfo.message}
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="p-3 bg-slate-custom rounded-full border border-white/10 text-cyan">
                                    <FaEnvelope size={20} />
                                </div>
                                <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
                                    {contactInfo.email}
                                </a>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="p-3 bg-slate-custom rounded-full border border-white/10 text-cyan">
                                    <FaGithub size={20} />
                                </div>
                                <span>{contactInfo.github}</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-slate-custom rounded-2xl p-8 border border-white/10">
                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <div>
                                <label htmlFor="user_name" className="block text-sm font-medium text-gray-400 mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    name="user_name"
                                    id="user_name"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-navy border border-white/10 text-white focus:border-cyan focus:ring-1 focus:ring-cyan outline-none transition-colors"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label htmlFor="user_email" className="block text-sm font-medium text-gray-400 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="user_email"
                                    id="user_email"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-navy border border-white/10 text-white focus:border-cyan focus:ring-1 focus:ring-cyan outline-none transition-colors"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    id="message"
                                    rows={4}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-navy border border-white/10 text-white focus:border-cyan focus:ring-1 focus:ring-cyan outline-none transition-colors resize-none"
                                    placeholder="Your message..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full px-8 py-3 rounded-lg bg-cyan text-navy font-bold hover:bg-cyan/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Sending..." : contactInfo.buttonText}
                            </button>

                            {status === "success" && (
                                <p className="text-green-500 text-sm text-center">Message sent successfully!</p>
                            )}
                            {status === "error" && (
                                <p className="text-red-500 text-sm text-center">Failed to send message. Please try again.</p>
                            )}
                        </form>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
