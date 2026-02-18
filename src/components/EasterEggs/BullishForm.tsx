"use client"

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Github, Globe, User, Mail, Code2, FileText, Layers, CheckCircle } from "lucide-react";

type Phase = "idle" | "form" | "submitted";

const RECIPIENTS = "intern@waatech.xyz,kushwahaamar2ak5@gmail.com";

interface ProjectForm {
    name: string;
    email: string;
    projectName: string;
    description: string;
    techStack: string;
    githubLink: string;
    liveLink: string;
}

const emptyForm: ProjectForm = {
    name: "",
    email: "",
    projectName: "",
    description: "",
    techStack: "",
    githubLink: "",
    liveLink: "",
};

export function BullishForm() {
    const [phase, setPhase] = useState<Phase>("idle");
    const [sequence, setSequence] = useState<string[]>([]);
    const [form, setForm] = useState<ProjectForm>(emptyForm);

    const secretCode = ["b", "u", "l", "l", "i", "s", "h"];

    // Listen for secret code
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (phase !== "idle") return;
            // Ignore if user is typing in an input/textarea
            const tag = (e.target as HTMLElement)?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

            setSequence(prev => {
                const updated = [...prev, e.key.toLowerCase()].slice(-secretCode.length);
                if (JSON.stringify(updated) === JSON.stringify(secretCode)) {
                    setPhase("form");
                }
                return updated;
            });
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [phase]);

    const close = useCallback(() => {
        setPhase("idle");
        setSequence([]);
        setForm(emptyForm);
    }, []);

    // Escape to dismiss
    useEffect(() => {
        if (phase === "idle") return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [phase, close]);

    const handleChange = (field: keyof ProjectForm, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const subject = `🚀 Project Submission: ${form.projectName}`;
        const body = [
            `PROJECT SUBMISSION`,
            `══════════════════`,
            ``,
            `Builder: ${form.name}`,
            `Email: ${form.email}`,
            ``,
            `Project: ${form.projectName}`,
            `Tech Stack: ${form.techStack}`,
            ``,
            `Description:`,
            form.description,
            ``,
            `GitHub: ${form.githubLink || "N/A"}`,
            `Live URL: ${form.liveLink || "N/A"}`,
            ``,
            `---`,
            `Submitted via WAA Builder Portal`,
        ].join("\n");

        // Try Gmail first, fallback to mailto
        const isGmail = navigator.userAgent.includes("Chrome") || navigator.userAgent.includes("Edg");
        if (isGmail) {
            const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${RECIPIENTS}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.open(gmailLink, "_blank");
        } else {
            const mailtoLink = `mailto:${RECIPIENTS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoLink;
        }

        setPhase("submitted");
    };

    const isValid = form.name && form.email && form.projectName && form.description && form.techStack;

    if (phase === "idle") return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-dark-1/60 backdrop-blur-md"
                onClick={close}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 30 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    onClick={e => e.stopPropagation()}
                    className="bg-light-1 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-dark-1/10"
                >
                    {phase === "submitted" ? (
                        /* Success State */
                        <div className="p-10 text-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 200 }}
                                className="w-20 h-20 mx-auto mb-6 bg-dark-1 rounded-2xl flex items-center justify-center"
                            >
                                <CheckCircle className="w-10 h-10 text-light-1" />
                            </motion.div>
                            <h2 className="text-3xl font-serif text-dark-1 mb-3">Submitted!</h2>
                            <p className="text-dark-1/60 mb-8 max-w-md mx-auto">
                                Your project has been sent to the WAA team. We&apos;ll review it and
                                get back to you soon. Keep building! 🚀
                            </p>
                            <button
                                onClick={close}
                                className="px-8 py-3 bg-dark-1 text-light-1 rounded-full font-medium hover:bg-dark-1/90 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    ) : (
                        /* Form */
                        <>
                            {/* Header */}
                            <div className="sticky top-0 bg-light-1/95 backdrop-blur-sm border-b border-dark-1/5 px-8 py-5 flex items-center justify-between z-10">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-dark-1/10">
                                        <img src="/images/mascot.jpeg" alt="WAA Mascot" className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-serif text-dark-1">Builder Portal</h2>
                                        <p className="text-xs text-dark-1/50 font-mono uppercase tracking-wider">Submit Your Project</p>
                                    </div>
                                </div>
                                <button
                                    onClick={close}
                                    className="w-10 h-10 rounded-xl hover:bg-dark-1/5 flex items-center justify-center transition-colors"
                                >
                                    <X className="w-5 h-5 text-dark-1/50" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                {/* Personal Info */}
                                <div className="space-y-1">
                                    <p className="text-xs font-mono uppercase tracking-wider text-dark-1/40">About You</p>
                                    <div className="h-px bg-dark-1/5" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        icon={<User className="w-4 h-4" />}
                                        label="Your Name"
                                        value={form.name}
                                        onChange={v => handleChange("name", v)}
                                        placeholder="John Doe"
                                        required
                                    />
                                    <FormField
                                        icon={<Mail className="w-4 h-4" />}
                                        label="Email"
                                        type="email"
                                        value={form.email}
                                        onChange={v => handleChange("email", v)}
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>

                                {/* Project Info */}
                                <div className="space-y-1 pt-2">
                                    <p className="text-xs font-mono uppercase tracking-wider text-dark-1/40">Project Details</p>
                                    <div className="h-px bg-dark-1/5" />
                                </div>

                                <FormField
                                    icon={<Layers className="w-4 h-4" />}
                                    label="Project Name"
                                    value={form.projectName}
                                    onChange={v => handleChange("projectName", v)}
                                    placeholder="My Awesome dApp"
                                    required
                                />

                                <FormField
                                    icon={<Code2 className="w-4 h-4" />}
                                    label="Tech Stack"
                                    value={form.techStack}
                                    onChange={v => handleChange("techStack", v)}
                                    placeholder="React, Solidity, Hardhat, Base..."
                                    required
                                />

                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-medium text-dark-1/70">
                                        <FileText className="w-4 h-4" />
                                        Description
                                    </label>
                                    <textarea
                                        value={form.description}
                                        onChange={e => handleChange("description", e.target.value)}
                                        placeholder="What does your project do? What problem does it solve?"
                                        required
                                        rows={4}
                                        className="w-full px-4 py-3 bg-dark-1/[0.03] border border-dark-1/10 rounded-xl text-dark-1 placeholder:text-dark-1/30 focus:outline-none focus:border-dark-1/30 focus:bg-white transition-all resize-none font-sans text-sm"
                                    />
                                </div>

                                {/* Links */}
                                <div className="space-y-1 pt-2">
                                    <p className="text-xs font-mono uppercase tracking-wider text-dark-1/40">Links</p>
                                    <div className="h-px bg-dark-1/5" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        icon={<Github className="w-4 h-4" />}
                                        label="GitHub Repo"
                                        type="url"
                                        value={form.githubLink}
                                        onChange={v => handleChange("githubLink", v)}
                                        placeholder="https://github.com/..."
                                    />
                                    <FormField
                                        icon={<Globe className="w-4 h-4" />}
                                        label="Live Demo"
                                        type="url"
                                        value={form.liveLink}
                                        onChange={v => handleChange("liveLink", v)}
                                        placeholder="https://myproject.xyz"
                                    />
                                </div>

                                {/* Submit */}
                                <div className="pt-4">
                                    <motion.button
                                        type="submit"
                                        disabled={!isValid}
                                        className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-dark-1 text-light-1 rounded-xl font-medium hover:bg-dark-1/90 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                        whileHover={isValid ? { scale: 1.01 } : {}}
                                        whileTap={isValid ? { scale: 0.99 } : {}}
                                    >
                                        <Send className="w-4 h-4" />
                                        Submit Project
                                    </motion.button>
                                    <p className="text-center text-xs text-dark-1/30 mt-3 font-mono">
                                        Opens Gmail to send your submission
                                    </p>
                                </div>
                            </form>
                        </>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

/* Reusable form field */
function FormField({
    icon,
    label,
    value,
    onChange,
    placeholder,
    type = "text",
    required = false,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder: string;
    type?: string;
    required?: boolean;
}) {
    return (
        <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-dark-1/70">
                {icon}
                {label}
                {required && <span className="text-dark-1/30">*</span>}
            </label>
            <input
                type={type}
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                required={required}
                className="w-full px-4 py-3 bg-dark-1/[0.03] border border-dark-1/10 rounded-xl text-dark-1 placeholder:text-dark-1/30 focus:outline-none focus:border-dark-1/30 focus:bg-white transition-all font-sans text-sm"
            />
        </div>
    );
}
