
import React from 'react';

interface SectionProps {
    id: string;
    tag: string;
    title: string;
    subtitle: string;
    children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, tag, title, subtitle, children }) => {
    return (
        <section id={id} className="py-24 sm:py-32 px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <span className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-full text-sm font-semibold mb-5">
                    {tag}
                </span>
                <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                    {title}
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    {subtitle}
                </p>
            </div>
            {children}
        </section>
    );
};

export default Section;
