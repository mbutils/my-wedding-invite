import { useEffect } from "react";
import "../../../styles/pages/wedding-invite/sections/hero-name.css";
import gsap from "gsap";
import { renderTextElement } from "../../../utils/WeddingUtils";
import * as UIUtils from "../../../utils/UIUtils";


function HeroNameSection(props) {
    const { guestInfo } = props;

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hn-item.corner-1', {
                x: 50,
                opacity: 0,
                duration: 3,
                delay: 4,
                ease: 'sine.out',
            })
            gsap.from('.hn-item.corner-2', {
                x: -50,
                opacity: 0,
                duration: 3,
                delay: 4,
                ease: 'sine.out',
            })
            gsap.fromTo('.hn-item.butterfly-v-2', 
                {
                    x: 100,
                    opacity: 0,
                },
                UIUtils.toDefault('.hero-name-content', 20, 2)
            );
            gsap.fromTo('.hn-item.butterfly-v-1',
                {
                    x: -100,
                    opacity: 0,
                },
                UIUtils.toDefault('.hero-name-content', 50, 6)
            );

            var heading = ['.hero-name-2 .heading-0', '.hero-name-2 .heading-1', '.hero-name-2 .heading-2'
            ];
            heading.forEach((ref, ind) => {
                gsap.fromTo(ref,
                    // from
                    {
                        y: -50,
                        opacity: 0,
                    },
                    // to
                    {
                        x: 0,
                        y: 0,
                        opacity: 1,
                        duration: 2,
                        delay: 6 + 0.2*ind,
                        scrollTrigger: {
                            trigger: ref,
                            start: 'top 50%',
                            toggleActions: "play none none none",
                        }
                    }
                )
            })

            var date = ['.hero-name-2 .date-0', '.hero-name-2 .date-1', '.hero-name-2 .date-2',
                '.hero-name-2 .date-3', '.hero-name-2 .date-4'
            ];
            date.forEach((ref, ind) => {
                gsap.fromTo(ref,
                    // from
                    {
                        y: 50,
                        opacity: 0,
                    },
                    // to
                    {
                        x: 0,
                        y: 0,
                        opacity: 1,
                        duration: 2,
                        delay: 6 + 0.2*ind,
                        scrollTrigger: {
                            trigger: ref,
                            start: 'top 50%',
                            toggleActions: "play none none none",
                        }
                    }
                )
            })


            gsap.fromTo('.hero-title-2 .name--groom',
                {
                    x: 100,
                    opacity: 0,
                },
                UIUtils.toDefault('.hero-title-2 .name--groom', 50, 1)
            );
            gsap.fromTo('.hero-title-2 .name--and',
                {
                    y: 100,
                    opacity: 0,
                },
                UIUtils.toDefault('.hero-title-2 .name--and', 70, 1)
            );
            gsap.fromTo('.hero-title-2 .name--bride',
                {
                    x: -100,
                    opacity: 0,
                },
                UIUtils.toDefault('.hero-title-2 .name--bride', 60, 1)
            );
            gsap.fromTo('.hero-invite-title-2',
                {
                    y: 100,
                    opacity: 0,
                },
                UIUtils.toDefault('.hero-invite-title-2', 60)
            );


            var scrollX = [
                '.hn-item.flower-v-2','.hn-item.flower-v-1'
            ];
            scrollX.forEach((ref, i) => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: -50,
                        opacity: 0,
                    },
                    // to
                    UIUtils.toDefault(ref, 60, i*0.4)
                )
            })
            gsap.fromTo('.hn-item.flower-v-3',
                {
                    x: 50,
                    opacity: 0,
                },
                UIUtils.toDefault('.hn-item.flower-v-3', 60)
            );
            gsap.fromTo('.hn-item.butterfly-v-3',
                {
                    x: -100,
                    y: 20,
                    opacity: 0,
                },
                UIUtils.toDefault('.hn-item.butterfly-v-3', 60, 1)
            );
            gsap.fromTo('.hn-item.butterfly-v-4',
                {
                    x: 100,
                    y: -80,
                    opacity: 0,
                },
                UIUtils.toDefault('.hn-item.butterfly-v-4', 60, 1.4)
            );
        })
    
        return () => ctx.revert()
    }, [])

    return (
        <>
            <section className="hero-name-section">
                <div className="hero-name-content">
                    <div className="hero-name-2">
                        <div className='heading ff-spen'>
                            {renderTextElement("Về một nhà", "heading")}
                        </div>
                        <div className='date ff-fzmadinahauthentic'>
                            {renderTextElement("27 . 12 . 2026", "date")}
                        </div>
                    </div>
                    <div className="hero-title-2 ff-fzthemoritza">
                        <div className="name name--groom">
                            Q5uốc8 Huy5
                        </div>
                        <div className="name name--and">&</div>
                        <div className="name name--bride">
                            P2han5 L2an6
                        </div>
                    </div>
                    <div className="hero-invite-title-2">
                        <div className='invite-title ff-chukyyustine'>Thư mời tiệc cưới</div>
                    </div>
                </div>
                
                <div className='hero-name-frame'>
                    <div className='hn-item corner-1'>
                        <img src="/imgs/ui/IMG_1403 2.png" alt="Corner 1" />
                    </div>
                    <div className='hn-item corner-2'>
                        <img src="/imgs/ui/IMG_1403.png" alt="Corner 2" />
                    </div>
                    {/* <div className='hn-item center-frame-1'>
                        <img src="/imgs/ui/IMG_1398.png" alt="Center frame 1" />
                    </div>
                    <div className='hn-item center-frame-2'>
                        <img src="/imgs/ui/IMG_1404.png" alt="Center frame 2" />
                    </div> */}

                    <div className='hn-item butterfly-v-1'>
                        <img src="/imgs/ui/IMG_1406.png" alt="Butterfly 1" />
                    </div>
                    <div className='hn-item butterfly-v-2'>
                        <img src="/imgs/ui/IMG_1407.png" alt="Butterfly 2" />
                    </div>
                    <div className='hn-item butterfly-v-3'>
                        <img src="/imgs/ui/IMG_1408.png" alt="Butterfly 3" />
                    </div>
                    <div className='hn-item butterfly-v-4'>
                        <img src="/imgs/ui/IMG_1409.png" alt="Butterfly 4" />
                    </div>

                    <div className='hn-item flower-v-1'>
                        <img src="/imgs/ui/IMG_1399.png" alt="Flower 1" />
                    </div>
                    <div className='hn-item flower-v-2'>
                        <img src="/imgs/ui/IMG_1393.png" alt="Flower 2" />
                    </div>
                    <div className='hn-item flower-v-3'>
                        <img src="/imgs/ui/IMG_1392.png" alt="Flower 3" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default HeroNameSection