import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

// Rises into view from behind a mask (overflow hidden), line by line.
// The wrapper is observed (not the translated child, which the mask would clip away).
export function Rise({ children, delay = 0, className = '' }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
    const reduce = useReducedMotion();
    if (reduce) return <span className={`block ${className}`}>{children}</span>;
    return (
        <span ref={ref} className={`block overflow-hidden ${className}`}>
            <motion.span className="block" initial={{ y: '110%' }} animate={{ y: inView ? 0 : '110%' }} transition={{ duration: 0.9, delay, ease }}>
                {children}
            </motion.span>
        </span>
    );
}

export function Fade({ children, delay = 0, className = '' }) {
    const reduce = useReducedMotion();
    if (reduce) return <div className={className}>{children}</div>;
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay, ease }}
        >
            {children}
        </motion.div>
    );
}

export function SectionHead({ n, label, children }) {
    return (
        <div className="mb-14 md:mb-20">
            <Fade>
                <p className="mb-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    <span className="text-accent">({n})</span>
                    <span className="h-px flex-1 bg-line" />
                    {label}
                </p>
            </Fade>
            <h2 className="max-w-4xl font-display text-5xl leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">{children}</h2>
        </div>
    );
}

// lucide-react v1 no longer ships brand icons
export const GithubIcon = ({ size = 16, ...p }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
);
export const LinkedinIcon = ({ size = 16, ...p }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
);

// Counts up from 0 once it scrolls into view
export function CountUp({ to, duration = 1400, className = '' }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const reduce = useReducedMotion();
    const [v, setV] = useState(0);
    useEffect(() => {
        if (!inView) return;
        if (reduce) return setV(to);
        let raf;
        const start = performance.now();
        const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, to, duration, reduce]);
    return (
        <span ref={ref} className={`tabular-nums ${className}`}>
            {v}
        </span>
    );
}
