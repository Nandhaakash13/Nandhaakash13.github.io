import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../constants/portfolioData';
import ContactModal from './ContactModal';

const socialLinks = [
    { icon: '📧', text: 'Email', href: `mailto:${personalInfo.email}` },
    { icon: '📱', text: 'Phone', href: `tel:${personalInfo.phone}` },
    { icon: '💼', text: 'LinkedIn', href: personalInfo.linkedin, target: '_blank' },
    { icon: '💻', text: 'GitHub', href: personalInfo.github, target: '_blank' }
];

const Hero: React.FC = () => {
    const [typingText, setTypingText] = useState('');
    const [profilePic, setProfilePic] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const typeIndex = useRef(0);
    const charIndex = useRef(0);
    const isDeleting = useRef(false);

    useEffect(() => {
        const typeEffect = () => {
            const currentPhrase = personalInfo.typingSubtitles[typeIndex.current];
            
            if (isDeleting.current) {
                setTypingText(currentPhrase.substring(0, charIndex.current - 1));
                charIndex.current--;
            } else {
                setTypingText(currentPhrase.substring(0, charIndex.current + 1));
                charIndex.current++;
            }

            if (!isDeleting.current && charIndex.current === currentPhrase.length) {
                isDeleting.current = true;
                setTimeout(typeEffect, 2000);
            } else if (isDeleting.current && charIndex.current === 0) {
                isDeleting.current = false;
                typeIndex.current = (typeIndex.current + 1) % personalInfo.typingSubtitles.length;
                setTimeout(typeEffect, 500);
            } else {
                setTimeout(typeEffect, isDeleting.current ? 50 : 100);
            }
        };

        const timeoutId = setTimeout(typeEffect, 1000);
        return () => clearTimeout(timeoutId);
    }, []);
    
    const handleProfilePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setProfilePic(event.target?.result as string);
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };
    
    const downloadResume = () => {
      // Dummy resume content for download functionality.
      const resumeContent = `NANDHAAKASH M\nEmail: ${personalInfo.email}\nPhone: ${personalInfo.phone}\nLinkedIn: ${personalInfo.linkedin}\nGitHub: ${personalInfo.github}\n\n--- SUMMARY ---\n${personalInfo.about.join('\n')}\n\n--- EXPERIENCE ---\n...`;
      const blob = new Blob([resumeContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Nandhaakash_M_Resume.txt';
      document.body.appendChild(a);
      a.click();
      URL.revokeObjectURL(url);
      document.body.removeChild(a);
    };

    return (
        <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div 
                    className="absolute inset-0 w-full h-full bg-cover bg-no-repeat bg-center"
                    style={{ backgroundImage: "url('https://storage.googleapis.com/aall-personal-assets/thinking-robot-ai.png')" }}
                ></div>
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50 dark:to-slate-900"></div>
            </div>
            <div className="container mx-auto px-6 lg:px-8 z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                        <span className="inline-flex items-center gap-2 bg-slate-200/60 dark:bg-slate-800/60 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-indigo-800 dark:text-indigo-300 font-medium mb-6 border border-slate-300/50 dark:border-slate-700/50">
                            <span>👋</span> Welcome to my portfolio
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">{personalInfo.name}</h1>
                        <p className="text-2xl text-slate-700 dark:text-slate-300 mb-6">{personalInfo.title}</p>
                        <div className="min-h-[40px] mb-8">
                            <span className="text-xl md:text-2xl font-semibold text-indigo-600 dark:text-indigo-400">{typingText}</span>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4 mb-8 max-w-md mx-auto lg:mx-0">
                            {socialLinks.map(link => (
                                <a 
                                    key={link.text} 
                                    href={link.href} 
                                    target={link.target} 
                                    rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                                    className="group flex items-center justify-center gap-3 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all duration-300"
                                >
                                    {link.icon} {link.text}
                                </a>
                            ))}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button onClick={downloadResume} className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition-transform duration-300 hover:scale-105">Download Resume</button>
                            <button onClick={() => setIsModalOpen(true)} className="px-8 py-4 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white font-semibold rounded-lg shadow-lg hover:bg-slate-300 dark:hover:bg-slate-700 transition-transform duration-300 hover:scale-105">Contact Me</button>
                        </div>
                    </div>
                    <div className="flex justify-center items-center">
                        <div className="relative w-80 h-80 md:w-96 md:h-96 p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full shadow-2xl shadow-indigo-500/30">
                            <label htmlFor="profileInput" className="group relative w-full h-full rounded-full overflow-hidden cursor-pointer">
                                <img src={profilePic || `https://picsum.photos/seed/${personalInfo.name}/400`} alt="Nandhaakash M" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-full" />
                                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full">
                                    <span className="text-white text-lg font-semibold">📷 Change Photo</span>
                                </div>
                            </label>
                            <input type="file" id="profileInput" accept="image/*" className="hidden" onChange={handleProfilePicChange} />
                        </div>
                    </div>
                </div>
            </div>
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
};

export default Hero;