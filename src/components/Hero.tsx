import React from 'react';
import { Mail, Github, Linkedin, User as UserIcon, BookOpen, FileText, Newspaper, Building2, IdCard, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
    data: Record<string, string>;
    publicationStats?: {
        journals: number;
        conferences: number;
        books: number;
    };
    socialLinks?: {
        mail?: string;
        github?: string;
        linkedin?: string;
    };
}

export const Hero: React.FC<HeroProps> = ({ data, publicationStats, socialLinks }) => {
    const name = data['Full Name'] || 'Faculty Member';
    const designation = data['Designation'] || 'Designation';
    const dept = data['Department'] || '';
    const institution = data['Institution Name'];
    const employeeId = data['Employee ID'];
    const officialEmail = data['Official Email'];
    const phone = data['Phone Number'];
    const ensureProtocol = (link: string) => {
        if (!link || link === '#') return '#';
        if (link.startsWith('http://') || link.startsWith('https://')) return link;
        return `https://${link}`;
    };



    // For hrefs
    const githubLink = ensureProtocol(socialLinks?.github || '#');
    const linkedinLink = ensureProtocol(socialLinks?.linkedin || '#');

    const getPhotoUrl = (url: string) => {
        if (!url) return '';

        // Handle various Google Drive URL formats
        if (url.includes('drive.google.com')) {
            let id = '';
            // Match /d/ID or /file/d/ID
            const dMatch = url.match(/\/d\/([a-zA-Z0-9_-]{25,})/);
            // Match id=ID
            const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]{25,})/);

            if (dMatch && dMatch[1]) id = dMatch[1];
            else if (idMatch && idMatch[1]) id = idMatch[1];

            if (id) {
                // This is the most reliable "hotlink" format for Google Drive photos
                return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`;
            }
        }
        return url;
    };

    const photo = getPhotoUrl(data['Profile Photo Link']);

    return (
        <section id="basicInfo" className="h-auto relative flex flex-col items-center bg-stone-50">
            {/* Background Split - Left Light, Right Black */}
            <div className="absolute inset-0 flex">
                <div className="w-full md:w-1/2 h-full bg-stone-50 z-0"></div>
                <div className="hidden md:block md:w-1/2 h-[110%] bg-black z-0 shadow-2xl"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-10 md:pt-16 pb-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left Content Column */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col space-y-8 md:pr-10"
                >
                    {/* Greeting */}
                    <motion.h3
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg md:text-xl font-medium text-stone-600 tracking-wide"
                    >
                        Hello, I'm
                    </motion.h3>

                    {/* Name - Single Line */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight truncate text-stone-900"
                    >
                        {name}
                    </motion.h1>

                    {/* Designation */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-2"
                    >
                        <p className="text-xl md:text-2xl font-bold text-stone-800">
                            {designation}
                        </p>
                        <p className="text-lg text-stone-600 font-medium font-serif italic">
                            {dept}
                        </p>
                    </motion.div>

                    {/* Additional Info */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.52 }}
                        className="space-y-3 text-stone-600 font-medium text-15 md:text-base mt-4"
                    >
                        {institution && (
                            <div className="flex items-center gap-3">
                                <Building2 size={18} className="text-stone-700 shrink-0" />
                                <span>{institution}</span>
                            </div>
                        )}
                        {employeeId && (
                            <div className="flex items-center gap-3">
                                <IdCard size={18} className="text-stone-700 shrink-0" />
                                <span>ID: {employeeId}</span>
                            </div>
                        )}
                        {officialEmail && (
                            <div className="flex items-center gap-3">
                                <Mail size={18} className="text-stone-700 shrink-0" />
                                <span>{officialEmail}</span>
                            </div>
                        )}
                        {phone && (
                            <div className="flex items-center gap-3">
                                <Phone size={18} className="text-stone-700 shrink-0" />
                                <span>{phone}</span>
                            </div>
                        )}
                    </motion.div>



                    {/* Publication Analysis - Redesigned Style */}
                    {publicationStats && (publicationStats.journals > 0 || publicationStats.conferences > 0 || publicationStats.books > 0) && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.55 }}
                            className="flex flex-wrap gap-6"
                        >
                            {/* Refined Stat Card: Journals */}
                            {publicationStats.journals > 0 && (
                                <motion.div
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    className="relative flex flex-col items-center min-w-[100px] py-4 px-6 rounded-2xl bg-white border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 group"
                                >
                                    <div className="mb-2 p-2 rounded-full bg-stone-50 text-stone-400 group-hover:text-stone-900 transition-colors">
                                        <FileText size={18} />
                                    </div>
                                    <p className="text-3xl font-serif font-black text-stone-900 leading-none mb-1">
                                        {publicationStats.journals}
                                    </p>
                                    <p className="text-[10px] uppercase tracking-[0.2em] font-black text-stone-400">
                                        Journals
                                    </p>
                                </motion.div>
                            )}

                            {/* Refined Stat Card: Conferences */}
                            {publicationStats.conferences > 0 && (
                                <motion.div
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    className="relative flex flex-col items-center min-w-[100px] py-4 px-6 rounded-2xl bg-white border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 group"
                                >
                                    <div className="mb-2 p-2 rounded-full bg-stone-100 text-stone-400 group-hover:text-stone-900 transition-colors">
                                        <Newspaper size={18} />
                                    </div>
                                    <p className="text-3xl font-serif font-black text-stone-900 leading-none mb-1">
                                        {publicationStats.conferences}
                                    </p>
                                    <p className="text-[10px] uppercase tracking-[0.2em] font-black text-stone-400">
                                        Conferences
                                    </p>
                                </motion.div>
                            )}

                            {/* Refined Stat Card: Books */}
                            {publicationStats.books > 0 && (
                                <motion.div
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    className="relative flex flex-col items-center min-w-[100px] py-4 px-6 rounded-2xl bg-white border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 group"
                                >
                                    <div className="mb-2 p-2 rounded-full bg-stone-50 text-stone-400 group-hover:text-stone-900 transition-colors">
                                        <BookOpen size={18} />
                                    </div>
                                    <p className="text-3xl font-serif font-black text-stone-900 leading-none mb-1">
                                        {publicationStats.books}
                                    </p>
                                    <p className="text-[10px] uppercase tracking-[0.2em] font-black text-stone-400">
                                        Books
                                    </p>
                                </motion.div>
                            )}
                        </motion.div>
                    )}

                    {/* Social Icons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex gap-4"
                    >
                        {[
                            { icon: <Mail size={20} />, href: '#contact', color: 'bg-stone-500' },
                            { icon: <Github size={20} />, href: githubLink, color: 'bg-stone-700' },
                            { icon: <Linkedin size={20} />, href: linkedinLink, color: 'bg-stone-600' }
                        ].map((social, i) => (
                            <a
                                key={i}
                                href={social.href}
                                target={social.href.startsWith('http') ? "_blank" : undefined}
                                rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                                className="group relative w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:text-white transition-all duration-300 hover:border-transparent hover:-translate-y-1 overflow-hidden"
                            >
                                <div className={`absolute inset-0 ${social.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                                <span className="relative z-10">{social.icon}</span>
                            </a>
                        ))}
                    </motion.div>

                    {/* CTA Button */}
                    <motion.a
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        href="#contact"
                        className="btn-premium px-8 py-4 rounded-full text-black font-bold text-lg w-fit shadow-md hover:shadow-lg bg-white border-2 border-black"
                    >
                        Let's Connect
                    </motion.a>
                </motion.div>

                {/* Right Photo Column */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="flex items-center justify-center md:justify-end relative md:-mt-40 md:ml-20"
                >
                    <div className="relative">
                        {/* Decorative Circle Behind Photo */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full border border-stone-600 opacity-20"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105%] h-[105%] rounded-full border border-stone-500 opacity-40"></div>

                        <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] rounded-full overflow-hidden shadow-2xl border-4 border-white/10">
                            {photo ? (
                                <img
                                    src={photo}
                                    alt={name}
                                    className="w-full h-full object-cover object-center"
                                    referrerPolicy="no-referrer"
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center bg-stone-200 text-stone-500">
                                    <UserIcon size={96} className="opacity-50" />
                                    <span className="mt-4 opacity-50 font-semibold">No Photo</span>
                                </div>
                            )}
                        </div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
};
