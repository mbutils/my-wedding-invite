import { useEffect } from 'react'
import gsap from 'gsap'
import "../../../styles/pages/wedding-invite/sections/hero.css";
import { renderTextElement } from '../../../utils/WeddingUtils';
import LazyImage from '../../ui/ui-elements/lazy-image';

function HeroSection() {
    const delayDef = 3;

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.bg-img img', {
                y: -100,
                opacity: 0.2,
                duration: 4,
                delay: delayDef,
                ease: 'sine.out',
            })
            gsap.from('.bg-img .bg-date--name', {
                x: -50,
                opacity: 0,
                duration: 1,
                delay: delayDef + 1.2,
                ease: 'sine.out',
            })
            gsap.from('.bg-img .bg-date--date', {
                x: 50,
                opacity: 0,
                duration: 1,
                delay: delayDef + 1.2,
                ease: 'sine.out',
            })
            gsap.from('.bg-quote', {
                y: 50,
                opacity: 0,
                duration: 1,
                delay: delayDef + 1.2,
                ease: 'sine.out',
            })


            // title
            // for (let i = 0; i < 3; i++) {
            //     gsap.from('.heading .heading-' + i, {
            //         y: -30,
            //         opacity: 0,
            //         duration: 1.2,
            //         delay: delayDef + 0.2 + (i-2)*0.2,
            //         ease: 'sine.out',
            //     })
            // }
            // for (let i = 0; i < 5; i++) {
            //     gsap.from('.hero-name .date-' + i, {
            //         y: 50,
            //         opacity: 0,
            //         duration: 1.5,
            //         delay: delayDef + 0.2 + (i-2)*0.2,
            //         ease: 'sine.out',
            //     })
            // }

            // gsap.from('.name--groom', {
            //     x: -30,
            //     opacity: 0,
            //     duration: 1.5,
            //     delay: delayDef + 1.2,
            //     ease: 'sine.out',
            // })
            // gsap.from('.name--bride', {
            //     x: 30,
            //     opacity: 0,
            //     duration: 1.5,
            //     delay: delayDef + 1.2,
            //     ease: 'sine.out',
            // })
            // gsap.from('.name--and', {
            //     y: -30,
            //     opacity: 0,
            //     duration: 1.5,
            //     delay: delayDef + 1.2,
            //     ease: 'sine.out',
            // })

            // gsap.from('.invite-title', {
            //     y: 50,
            //     opacity: 0,
            //     duration: 1,
            //     delay: delayDef + 2,
            //     ease: 'sine.out',
            // })
        })
    
        return () => ctx.revert()
    }, [])

    return (
        <section className="section-hero">
            <div className='bg-img'>
                <LazyImage src="/imgs/prewedding/DSC_9362_(2).webp"
                    priority={true}
                />
                <div className='bg-date'>
                    <div className='bg-date--name ff-brunet'>Ngày Chung Đôi</div>
                    <div className='bg-date--date ff-justsun'>27 . 12 . 2026</div>
                </div>
                <div className='bg-quote ff-camaro'>
                    HAI TA THÀNH ĐÔI
                </div>
            </div>
            {/* <div className='hero-footer'>
                <div className={`hf-item flower-h-1`}>
                    <img src={`/imgs/ui/flower-9.png`} alt="Flower 1" />
                </div>
                <div className={`hf-item flower-h-2`}>
                    <img src={`/imgs/ui/flower-10.png`} alt="Flower 2" />
                </div>
                <div className='hf-item butterfly-h-1'>
                    <img src="/imgs/ui/butterfly-3.png" alt="Butterfly 1" />
                </div>
            </div> */}
            {/* <div className="hero-name">
                <div className='heading ff-spen'>
                    {renderTextElement("Về một nhà", "heading")}
                </div>
                <div className='date ff-fzmadinahauthentic'>
                    {renderTextElement("27 . 12 . 2026", "date")}
                </div>
            </div>
            <div className="hero-title ff-fzthemoritza">
                <div className="name name--groom">
                    Q5uốc8 Huy5
                </div>
                <div className="name name--and">&</div>
                <div className="name name--bride">
                    P2han5 L2an6
                </div>
            </div>
            <div className="hero-invite-title">
                <div className='invite-title ff-chukyyustine'>Thư mời tiệc cưới</div>
            </div> */}
        </section>
    )
}

export default HeroSection;