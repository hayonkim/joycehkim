import { useEffect, useRef, useState } from 'react';
import type { Bi } from '@/data/content';
import { B } from '@/lib/i18n';

export default function AudioPlayer({ src, label }: { src: string; label: Bi }) {
    const ref = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const onTime = () => {
            if (el.duration) setProgress((el.currentTime / el.duration) * 100);
        };
        const onEnd = () => {
            setPlaying(false);
            setProgress(0);
        };
        el.addEventListener('timeupdate', onTime);
        el.addEventListener('ended', onEnd);
        return () => {
            el.removeEventListener('timeupdate', onTime);
            el.removeEventListener('ended', onEnd);
        };
    }, []);

    const toggle = () => {
        const el = ref.current;
        if (!el) return;
        if (el.paused) {
            void el.play();
            setPlaying(true);
        } else {
            el.pause();
            setPlaying(false);
        }
    };

    return (
        <div className="audio-line">
            <audio ref={ref} src={src} preload="none" />
            <button type="button" onClick={toggle} aria-pressed={playing}>
                <span className={`mark${playing ? ' is-on' : ''}`} aria-hidden="true" />
                <span>
                    {playing ? <B v={{ en: 'Pause', ko: '일시정지' }} /> : <B v={label} />}
                </span>
            </button>
            <span className="bar">
                <i style={{ width: `${progress}%` }} />
            </span>
        </div>
    );
}
