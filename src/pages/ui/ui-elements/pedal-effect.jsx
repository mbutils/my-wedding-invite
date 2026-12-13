
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "../../../styles/ui/pedal-effect.css";

import petal1 from "/imgs/ui/petal-1.webp";
import petal2 from "/imgs/ui/petal-2.webp";
import petal3 from "/imgs/ui/petal-3.webp";

const PETALS = [petal1, petal2, petal3];

export default function PetalEffect({ count = 18 }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const animations = [];

        const createPetal = () => {
            const img = document.createElement("img");

            img.src = PETALS[
                Math.floor(Math.random() * PETALS.length)
            ];

            img.className = "falling-petal";

            const width = gsap.utils.random(6, 16);
            const startX = gsap.utils.random(0, window.innerWidth);
            const duration = gsap.utils.random(7, 15);

            gsap.set(img, {
                x: startX,
                y: -60,
                width,
                rotation: gsap.utils.random(0, 360),
                opacity: gsap.utils.random(0.5, 0.95),
                scaleX: gsap.utils.random(0.7, 1.2)
            });

            container.appendChild(img);

            const timeline = gsap.timeline({
                onComplete: () => img.remove()
            });

            timeline.to(img, {
                y: window.innerHeight + 80,
                x: startX + gsap.utils.random(-180, 180),
                rotation: `+=${gsap.utils.random(360, 1080)}`,
                duration,
                ease: "none"
            });

            // Chuyển động lắc lư theo gió
            gsap.to(img, {
                x: `+=${gsap.utils.random(30, 100)}`,
                duration: gsap.utils.random(1.5, 3),
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            animations.push({ img, timeline });
        };

        for (let i = 0; i < count; i++) {
            createPetal();
        }

        const interval = setInterval(createPetal, 700);

        return () => {
            clearInterval(interval);

            animations.forEach(({ img, timeline }) => {
                timeline.kill();
                gsap.killTweensOf(img);
                img.remove();
            });

            gsap.killTweensOf(container);
        };
    }, [count]);

    return (
    <div
        ref={containerRef}
        className="petal-container"
        aria-hidden="true"
    />
);
}
