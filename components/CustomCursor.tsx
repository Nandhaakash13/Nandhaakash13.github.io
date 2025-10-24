import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface ClickEffectProps {
    x: number;
    y: number;
    onCompleted: () => void;
}

const ClickEffect: React.FC<ClickEffectProps> = ({ x, y, onCompleted }) => {
    const { theme } = useTheme();
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const startTimer = setTimeout(() => setIsAnimating(true), 10);
        const endTimer = setTimeout(onCompleted, 500);

        return () => {
            clearTimeout(startTimer);
            clearTimeout(endTimer);
        };
    }, [onCompleted]);

    const borderColor = theme === 'dark' ? '#22d3ee' : '#6366f1'; // cyan-400, indigo-500

    return (
        <div
            className="pointer-events-none fixed z-[9999] rounded-full border-2 transition-all duration-500 ease-out"
            style={{
                left: x,
                top: y,
                borderColor: borderColor,
                width: '50px',
                height: '50px',
                transform: `translate(-50%, -50%) scale(${isAnimating ? 1.5 : 0})`,
                opacity: isAnimating ? 0 : 0.8,
            }}
        />
    );
};


const CustomCursor: React.FC = () => {
    const { theme } = useTheme();
    const dotRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);
    const position = useRef({ x: -100, y: -100 });
    const followerPosition = useRef({ x: -100, y: -100 });
    
    const [isHovering, setIsHovering] = useState(false);
    const isHoveringRef = useRef(isHovering);
    isHoveringRef.current = isHovering;

    const [clicks, setClicks] = useState<{ x: number; y: number; id: number }[]>([]);

    const removeClick = useCallback((id: number) => {
        setClicks(prev => prev.filter(c => c.id !== id));
    }, []);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            position.current = { x: e.clientX, y: e.clientY };
        };

        const handleMouseDown = (e: MouseEvent) => {
            setClicks(prev => [...prev, { x: e.clientX, y: e.clientY, id: Date.now() }]);
        };

        let animationFrameId: number;
        const updatePosition = () => {
            const { x: targetX, y: targetY } = position.current;
            const { x: currentX, y: currentY } = followerPosition.current;

            followerPosition.current.x += (targetX - currentX) / 8;
            followerPosition.current.y += (targetY - currentY) / 8;
            
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(-50%, -50%) translate(${targetX}px, ${targetY}px)`;
            }
            if (followerRef.current) {
                followerRef.current.style.transform = `translate(-50%, -50%) translate(${followerPosition.current.x}px, ${followerPosition.current.y}px) scale(${isHoveringRef.current ? 1.5 : 1}) rotate(${isHoveringRef.current ? '45deg' : '0deg'})`;
            }

            animationFrameId = requestAnimationFrame(updatePosition);
        };
        
        updatePosition();

        const handleMouseEnter = () => setIsHovering(true);
        const handleMouseLeave = () => setIsHovering(false);

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mousedown', handleMouseDown);
        
        const interactiveElements = document.querySelectorAll(
            'a, button, input, [role="button"], .group'
        );
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });
        
        document.body.style.cursor = 'none';
        
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mousedown', handleMouseDown);
            cancelAnimationFrame(animationFrameId);
            interactiveElements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
            document.body.style.cursor = 'auto';
        };
    }, []);

    const mainColor = theme === 'dark' ? '#22d3ee' : '#6366f1'; // cyan-400, indigo-500

    return (
        <>
            {clicks.map(click => (
                <ClickEffect key={click.id} x={click.x} y={click.y} onCompleted={() => removeClick(click.id)} />
            ))}
            <div
                ref={dotRef}
                className={`pointer-events-none fixed top-0 left-0 z-[9999] rounded-full transition-all duration-300 ease-out`}
                style={{
                    width: isHovering ? '32px' : '8px',
                    height: isHovering ? '32px' : '8px',
                    backgroundColor: isHovering ? 'transparent' : mainColor,
                    border: isHovering ? `2px solid ${mainColor}` : 'none',
                }}
            />
            <div
                ref={followerRef}
                className="pointer-events-none fixed top-0 left-0 z-[9998] transition-transform duration-500 ease-out"
                style={{
                    width: '24px',
                    height: '24px',
                    opacity: isHovering ? 0 : 1,
                    transitionProperty: 'transform, opacity',
                }}
            >
                <span className="absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2" style={{ backgroundColor: mainColor }}></span>
                <span className="absolute top-0 left-1/2 w-[2px] h-full -translate-x-1/2" style={{ backgroundColor: mainColor }}></span>
            </div>
        </>
    );
};

export default CustomCursor;