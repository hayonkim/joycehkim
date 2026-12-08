import { useEffect, useRef, useState } from 'react';

type Props = {
    src: string;
    title: string;
    meta?: string;
};

function fmt(seconds: number) {
    if (!Number.isFinite(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
}

export default function AudioPlayer({ src, title, meta }: Props) {
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [time, setTime] = useState(0);

    useEffect(() => {
        const el = audio.current;
        if (!el) return;
        const onTime = () => {
            setTime(el.currentTime);
            setProgress(el.duration ? (el.currentTime / el.duration) * 100 : 0);
        };
        const onEnd = () => {
            setPlaying(false);
            setProgress(0);
            setTime(0);
        };
        el.addEventListener('timeupdate', onTime);
        el.addEventListener('ended', onEnd);
        return () => {
            el.removeEventListener('timeupdate', onTime);
            el.removeEventListener('ended', onEnd);
        };
    }, []);

    const toggle = () => {
        const el = audio.current;
        if (!el) return;
        if (playing) {
            el.pause();
            setPlaying(false);
        } else {
            void el.play();
            setPlaying(true);
        }
    };

    return (
        <div className="audio-row">
            <button className="play-btn" onClick={toggle} aria-label={playing ? 'Pause theme' : 'Play theme'}>
                {playing ? (
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                        <rect x="2" y="1" width="3" height="10" fill="currentColor" />
                        <rect x="7" y="1" width="3" height="10" fill="currentColor" />
                    </svg>
                ) : (
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M3 1.5 L10.5 6 L3 10.5 Z" fill="currentColor" />
                    </svg>
                )}
            </button>
            <div className="audio-text">
                <strong>{title}</strong>
                <div className="audio-bar">
                    <i style={{ width: `${progress}%` }} />
                </div>
            </div>
            <span className="mono">
                {fmt(time)} / {meta || '0:30'}
            </span>
            <audio ref={audio} src={src} preload="none" />
        </div>
    );
}
