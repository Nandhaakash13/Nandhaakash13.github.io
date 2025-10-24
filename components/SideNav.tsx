
import React from 'react';

interface SideNavProps {
    sections: { id: string; name: string }[];
    activeSection: string;
}

const SideNav: React.FC<SideNavProps> = ({ sections, activeSection }) => {
    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-40">
            <ul className="flex flex-col gap-5">
                {sections.map(section => (
                    <li key={section.id} className="group flex items-center justify-end">
                        <span className="absolute right-8 bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-800 text-xs font-bold px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                            {section.name}
                        </span>
                        <button
                            onClick={() => scrollToSection(section.id)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                activeSection === section.id
                                    ? 'bg-indigo-500 scale-150 shadow-lg shadow-indigo-500/50'
                                    : 'bg-slate-400 dark:bg-slate-600'
                            }`}
                            aria-label={`Go to ${section.name} section`}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default SideNav;
