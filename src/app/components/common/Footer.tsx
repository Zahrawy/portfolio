import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-navy border-t border-white/5">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="flex space-x-6">
                        <a
                            href="#"
                            className="text-gray-400 hover:text-cyan transition-colors"
                            aria-label="GitHub"
                        >
                            <FaGithub className="h-6 w-6" />
                        </a>
                        <a
                            href="#"
                            className="text-gray-400 hover:text-cyan transition-colors"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin className="h-6 w-6" />
                        </a>
                        <a
                            href="mailto:contact@example.com"
                            className="text-gray-400 hover:text-cyan transition-colors"
                            aria-label="Email"
                        >
                            <FaEnvelope className="h-6 w-6" />
                        </a>
                    </div>
                    <p className="text-center text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} Your Name. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
