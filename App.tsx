
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import TimelineSection from './components/TimelineSection';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Footer from './components/Footer';
import SideNav from './components/SideNav';
import AIAssistant from './components/AIAssistant';
import AnimatedBackground from './components/AnimatedBackground';
import { educationData, experienceData, SECTIONS } from './constants/portfolioData';

const AppContent: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const [activeSection, setActiveSection] = useState<string>('hero');
    const observer = useRef<IntersectionObserver | null>(null);

    const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveSection(entry.target.id);
            }
        });
    }, []);

    useEffect(() => {
        observer.current = new IntersectionObserver(handleIntersection, {
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0,
        });

        const sections = document.querySelectorAll('section[id]');
        sections.forEach(section => observer.current?.observe(section));

        return () => {
            sections.forEach(section => observer.current?.unobserve(section));
        };
    }, [handleIntersection]);


    return (
        <>
            <CustomCursor />
            <div className="relative">
                <AnimatedBackground />
                <button
                    onClick={toggleTheme}
                    className="fixed top-5 right-5 z-50 w-14 h-14 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 shadow-lg flex items-center justify-center text-2xl hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900"
                    aria-label="Toggle theme"
                >
                    <div className="relative w-6 h-6 flex items-center justify-center">
                        <i className={`fa-solid fa-sun text-yellow-500 absolute transition-all duration-500 ease-in-out ${theme === 'light' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}></i>
                        <i className={`fa-solid fa-moon text-indigo-400 absolute transition-all duration-500 ease-in-out ${theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}></i>
                    </div>
                </button>
                <SideNav sections={SECTIONS} activeSection={activeSection} />

                <main>
                    <Hero />
                    <About />
                    <TimelineSection
                        id="education"
                        tag="Education"
                        title="My Learning Journey"
                        subtitle="Building a strong foundation in AI and Data Science"
                        data={educationData}
                    />
                    <TimelineSection
                        id="experience"
                        tag="Experience"
                        title="Professional Journey"
                        subtitle="Hands-on experience in real-world projects"
                        data={experienceData}
                    />
                    <Projects />
                    <Skills />
                    <Achievements />
                </main>

                <AIAssistant />
                <Footer />
            </div>
        </>
    );
};

const App: React.FC = () => (
    <ThemeProvider>
        <AppContent />
    </ThemeProvider>
);

export default App;