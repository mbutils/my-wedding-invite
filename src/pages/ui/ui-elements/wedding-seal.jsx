import { useEffect } from "react";
import "../../../styles/ui/wedding-seal.css";
import { toDefault } from "../../../utils/UIUtils";
import gsap from "gsap";
import LazyImage from "./lazy-image";


function WeddingSeal() {
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.wedding-seal__left',
                // from
                {
                    x: 0,
                },
                // to
                {
                    x: "-60vw",
                    y: 0,
                    duration: 3,
                    delay: 2
                }
            )

            gsap.fromTo('.wedding-seal__right',
                // from
                {
                    x: 0,
                },
                // to
                {
                    x: "60vw",
                    y: 0,
                    duration: 3,
                    delay: 2
                }
            )

            gsap.fromTo('.wedding-seal',
                // from
                {
                    opacity: 1,
                },
                // to
                {
                    opacity: 0,
                    duration: 3,
                    delay: 3.8
                }
            )
        })
    
        return () => ctx.revert()
    }, []);

    return (
        <div className="wedding-seal">
            <div className="wedding-seal__left">
                <LazyImage src="/imgs/ui/IMG_1374.webp"
                    priority={true}
                />
            </div>
            <div className="wedding-seal__right">
                <div className="wedding-seal__right_gate">
                    <LazyImage src="/imgs/ui/IMG_1375.webp"
                        priority={true}
                    />
                </div>
                <div className="wedding-seal__center">
                    <LazyImage src="/imgs/ui/IMG_1376.webp"
                        priority={true}
                    />
                </div>
            </div>
        </div>
    );
}

export default WeddingSeal;