'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';

type Props = {
    children: ReactNode;
    className?: string;
    /** seconds */
    delay?: number;
    /** how far the block travels up, in px */
    y?: number;
};

/**
 * A quiet entrance for sections and plates: they lift a little and come out of
 * a light blur the first time they reach the viewport. Motion is switched off
 * for readers who ask for reduced motion (the content simply renders).
 */
export default function Reveal({ children, className, delay = 0, y = 16 }: Props) {
    const reduceMotion = useReducedMotion();

    if (reduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.7, delay, ease: [0.22, 0.61, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}
