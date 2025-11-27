'use client'

import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

export default function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false)
    const [isMuted, setIsMuted] = useState(false)
    const audioRef = useRef<HTMLAudioElement>(null)

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause()
            } else {
                audioRef.current.play()
            }
            setIsPlaying(!isPlaying)
        }
    }

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted
            setIsMuted(!isMuted)
        }
    }

    useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        audio.volume = 0.4

        const onPlay = () => setIsPlaying(true)
        const onPause = () => setIsPlaying(false)

        audio.addEventListener('play', onPlay)
        audio.addEventListener('pause', onPause)

        // Check initial state
        if (!audio.paused) {
            setIsPlaying(true)
        }

        return () => {
            audio.removeEventListener('play', onPlay)
            audio.removeEventListener('pause', onPause)
        }
    }, [])

    return (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-1 p-1.5 pr-3 rounded-full bg-black/20 backdrop-blur-xl border border-white/10 shadow-2xl transition-all hover:bg-black/30 hover:scale-105 group">
            <audio
                ref={audioRef}
                src="/Screen%20Recording%20Nov%2027%202025.mp3"
                autoPlay
                loop
            />

            <button
                onClick={togglePlay}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all text-white shadow-inner"
                aria-label={isPlaying ? "Pause" : "Play"}
            >
                {isPlaying ? (
                    <Pause size={16} fill="currentColor" className="opacity-90" />
                ) : (
                    <Play size={16} fill="currentColor" className="ml-0.5 opacity-90" />
                )}
            </button>

            <div className="flex flex-col gap-0.5 px-2">
                <span className="text-[10px] font-medium text-white/50 uppercase tracking-widest leading-none">Audio</span>
                <span className="text-xs font-medium text-white/90 leading-none">Ambient</span>
            </div>

            <button
                onClick={toggleMute}
                className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                aria-label={isMuted ? "Unmute" : "Mute"}
            >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
        </div>
    )
}
