
import React from 'react';
import Section from './Section';
import { projectsData } from '../constants/portfolioData';

const Projects: React.FC = () => {
    return (
        <Section
            id="projects"
            tag="Projects"
            title="What I've Built"
            subtitle="Real-world applications of data science and AI"
        >
            <div className="text-center mb-16">
                 <span className="inline-block text-xl font-bold bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
                    📊 Total Projects: 
                    <span className="ml-2 text-3xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                        {projectsData.length}+
                    </span>
                </span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projectsData.map((project, index) => (
                    <a
                        key={index}
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200 dark:border-slate-700"
                    >
                        <div className="text-4xl mb-4">{project.icon}</div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{project.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">{project.description}</p>
                        <span className="inline-block px-4 py-1 text-sm font-semibold text-indigo-600 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/50 rounded-full">{project.badge}</span>
                    </a>
                ))}
            </div>
        </Section>
    );
};

export default Projects;