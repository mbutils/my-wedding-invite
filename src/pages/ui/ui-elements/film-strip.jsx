import gsap from "gsap";
import "../../../styles/ui/film-strip.css";
import { useLayoutEffect, useRef } from "react";
import LazyImage from "./lazy-image";

const images = [
    "/imgs/prewedding/20260521_093726140_iOS.webp",
    "/imgs/prewedding/20251116_095531000_iOS.webp",
    "/imgs/prewedding/20261207_073640054_iOS.webp",
    "/imgs/prewedding/20261206_154037000_iOS copy.webp",
    "/imgs/prewedding/20260521_094809620_iOS.webp",
    "/imgs/prewedding/2O4A8073.webp",
    "/imgs/prewedding/20260521_093454340_iOS.webp",
    "/imgs/prewedding/20261206_042804000_iOS copy.webp",
    "/imgs/prewedding/20261207_045712000_iOS.webp",
]

function FilmStrip({classname = ""}) {
    const filmImages = [...images, ...images];

    const containerRef = useRef(null);
    const trackRef = useRef(null);
    const groupRef = useRef(null);

    const stateRef = useRef({
        x: 0,
        width: 0,
        dragging: false,
        startX: 0,
        startPosition: 0,
        pointerId: null,
    });

    useLayoutEffect(() => {
        const container = containerRef.current;
        const track = trackRef.current;
        const group = groupRef.current;

        if (!container || !track || !group) return;

        const state = stateRef.current;
        const speed = 20; // pixels / second

        const wrapX = gsap.utils.wrap;

        const measure = () => {
            state.width = group.offsetWidth;
            state.x = wrapX(-state.width, 0, state.x);
            gsap.set(track, { x: state.x });
        };

        measure();

        const resizeObserver = new ResizeObserver(measure);
        resizeObserver.observe(group);

        // Auto scrolling
        const update = (_, deltaTime) => {
            if (state.dragging || !state.width) return;

            state.x -= speed * (deltaTime / 1000);
            state.x = wrapX(-state.width, 0, state.x);

            gsap.set(track, { x: state.x });
        };

        gsap.ticker.add(update);

        return () => {
            gsap.ticker.remove(update);
            resizeObserver.disconnect();
        };
    }, []);

    const handlePointerDown = (e) => {
        const state = stateRef.current;

        state.dragging = true;
        state.pointerId = e.pointerId;
        state.startX = e.clientX;
        state.startPosition = state.x;

        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e) => {
        const state = stateRef.current;

        if (!state.dragging || state.pointerId !== e.pointerId) return;

        const delta = e.clientX - state.startX;

        state.x = gsap.utils.wrap(
            -state.width,
            0,
            state.startPosition + delta
        );

        gsap.set(trackRef.current, { x: state.x });
    };

    const handlePointerUp = (e) => {
        const state = stateRef.current;

        if (state.pointerId !== e.pointerId) return;

        state.dragging = false;
        state.pointerId = null;
    };

    return (
        <div
            className={'film-container ' + classname}
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
        >
            <div className="film-track" ref={trackRef}>
                {[0, 1].map((groupIndex) => (
                    <div
                        className="film-group"
                        key={groupIndex}
                        ref={groupIndex === 0 ? groupRef : null}
                        aria-hidden={groupIndex === 1}
                    >
                        {images.map((src, index) => (
                            <div className="film-frame" key={index}>
                                <LazyImage src={src} draggable="false" />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FilmStrip