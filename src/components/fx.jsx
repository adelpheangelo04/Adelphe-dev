import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';

const coarse = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

/* ----------------------------- scroll progress ----------------------------- */
export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
    return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent" />;
}

/* ------------------------------ cursor: a dot ------------------------------ */
export function CursorDot() {
    const x = useMotionValue(-50);
    const y = useMotionValue(-50);
    const sx = useSpring(x, { stiffness: 600, damping: 38, mass: 0.3 });
    const sy = useSpring(y, { stiffness: 600, damping: 38, mass: 0.3 });
    const [label, setLabel] = useState('');
    const [big, setBig] = useState(false);
    const [enabled] = useState(() => !coarse());

    useEffect(() => {
        if (!enabled) return;
        const move = (e) => {
            x.set(e.clientX);
            y.set(e.clientY);
        };
        const over = (e) => {
            const el = e.target.closest?.('[data-cursor], a, button');
            setBig(!!el);
            setLabel(el?.getAttribute?.('data-cursor') || '');
        };
        window.addEventListener('mousemove', move);
        window.addEventListener('mouseover', over);
        return () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mouseover', over);
        };
    }, [enabled, x, y]);

    if (!enabled) return null;
    const size = label ? 84 : big ? 52 : 30;
    return (
        <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[110]">
            {/* ring trailing the native cursor, which always stays visible */}
            <motion.div
                animate={{ width: size, height: size, x: -size / 2, y: -size / 2 }}
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                className={`flex items-center justify-center rounded-full border-[1.5px] border-accent ${label ? 'bg-accent' : big ? 'bg-accent/15' : ''}`}
            >
                {label && <span className="font-mono text-[10px] uppercase tracking-widest text-[#111110]">{label}</span>}
            </motion.div>
        </motion.div>
    );
}

/* -------------------- marquee whose speed follows scrolling -------------------- */
const wrap = (min, max, v) => {
    const range = max - min;
    return ((((v - min) % range) + range) % range) + min;
};

export function ScrollMarquee({ children, base = -2.2, className = '' }) {
    const x = useMotionValue(0);
    const { scrollY } = useScroll();
    const velocity = useVelocity(scrollY);
    const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
    const boost = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
    const dir = useRef(1);
    const xPct = useTransform(x, (v) => `${wrap(-25, 0, v)}%`);

    useAnimationFrame((_, delta) => {
        let move = dir.current * base * (delta / 1000);
        const b = boost.get();
        if (b < 0) dir.current = -1;
        else if (b > 0) dir.current = 1;
        move += dir.current * move * Math.abs(b);
        x.set(x.get() + move);
    });

    return (
        <div className={`overflow-hidden whitespace-nowrap ${className}`}>
            <motion.div style={{ x: xPct }} className="flex w-max">
                {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex shrink-0 items-center">
                        {children}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
