
import React from 'react';
import { personalInfo } from '../constants/portfolioData';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-800 dark:bg-slate-950 text-slate-300 text-center py-10">
            <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
            <p>Built with passion for AI and Data Science 🚀</p>
        </footer>
    );
};

export default Footer;
