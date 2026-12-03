
import { useEffect, useRef, useState } from "react";
import { Button } from "antd";
import { PlayCircleOutlined, PauseCircleOutlined } from "@ant-design/icons";

import weddingMusic from "/music/Ngày Đầu Tiên.mp3";

export default function MusicPlayer() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    // Thử tự động phát nhạc
    useEffect(() => {
        const audio = audioRef.current;

        if (!audio) return;

        audio.volume = 0.5;
        audio.loop = true;

        audio.play()
            .then(() => setIsPlaying(true))
            .catch(() => {
                // Autoplay bị trình duyệt chặn
                setIsPlaying(false);
            });
    }, []);

    const toggleMusic = async () => {
        const audio = audioRef.current;

        if (!audio) return;

        if (audio.paused) {
            try {
                await audio.play();
                setIsPlaying(true);
            } catch (error) {
                console.error("Không thể phát nhạc:", error);
            }
        } else {
            audio.pause();
            setIsPlaying(false);
        }
    };

    return (
        <>
            <audio
                ref={audioRef}
                src={weddingMusic}
                loop
                preload="auto"
            />

            <Button
                type="text"
                shape="circle"
                size="large"
                onClick={toggleMusic}
                icon={
                    isPlaying
                        ? <PauseCircleOutlined />
                        : <PlayCircleOutlined />
                }
                style={{
                    position: "fixed",
                    right: 20,
                    bottom: 20,
                    zIndex: 9999,
                    fontSize: 32,
                    width: 48,
                    height: 48,
                    color: "#b76e79",
                    background: "#fff",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.15)"
                }}
            />
        </>
    );
}
