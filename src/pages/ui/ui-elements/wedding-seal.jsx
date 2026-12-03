import { useEffect } from "react";
import "../../../styles/ui/wedding-seal.css";
import { toDefault } from "../../../utils/UIUtils";
import gsap from "gsap";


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
                    delay: 1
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
                    delay: 1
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
                    delay: 2.8
                }
            )
        })
    
        return () => ctx.revert()
    }, []);

    return (
        <div className="wedding-seal">
            <div className="wedding-seal__left">
                <img src="/imgs/ui/IMG_1374.JPG" />
            </div>
            <div className="wedding-seal__right">
                <div className="wedding-seal__right_gate">
                    <img src="/imgs/ui/IMG_1375.jpg" />
                </div>
                <div className="wedding-seal__center">
                    <img src="/imgs/ui/IMG_1376.png" />
                </div>
            </div>
        </div>
    );
}

export default WeddingSeal;