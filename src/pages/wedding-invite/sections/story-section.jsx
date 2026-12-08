import { useEffect } from 'react'
import gsap from 'gsap'
import "../../../styles/pages/wedding-invite/sections/story.css";
import { toDefault, toVisible } from '../../../utils/UIUtils';

function StorySection() {

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.bg-img-story-1',
                // from
                {
                    x: 50,
                    opacity: 0,
                },
                // to
                {
                    x: 0,
                    y: 0,
                    opacity: 0.6,
                    duration: 1,
                    delay: 0.3,
                    scrollTrigger: {
                        trigger: '.bg-img-story-1',
                        start: 'top 50%',
                        toggleActions: "play none none none",
                    }
                }
            )
            gsap.fromTo('.img-story-1',
                // from
                {
                    opacity: 0,
                },
                // to
                toVisible('.img-story-1', 100, 0.5, 2)
            )
            gsap.fromTo('.img-story-2',
                // from
                {
                    opacity: 0,
                },
                // to
                toVisible('.img-story-2', 100, 0.5, 2)
            )
            gsap.fromTo('.img-story-3',
                // from
                {
                    opacity: 0,
                },
                // to
                toVisible('.img-story-3', 100, 0.5, 2)
            )
            gsap.fromTo('.story-txt-1',
                // from
                {
                    opacity: 0,
                },
                // to
                toVisible('.story-txt-1', 100, 3, 2)
            )
            gsap.fromTo('.story-txt-2 .part-1',
                // from
                {
                    x: -50,
                    opacity: 0,
                },
                // to
                toDefault('.story-txt-2 .part-1', 70, 0, 2)
            )
            gsap.fromTo('.story-txt-2 .part-2',
                // from
                {
                    x: 50,
                    opacity: 0,
                },
                // to
                toDefault('.story-txt-2 .part-2', 70, 0.5, 2)
            )



            var scrollX1 = [
                '.img-story-2-1', '.img-story-3-1', '.img-story-4-4'
            ];
            scrollX1.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: -50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 80, +(Math.random() * 1).toFixed(1), 2)
                )
            })
            var scrollX2 = [
                '.img-story-2-2', '.img-story-4-1', '.img-story-4-3'
            ];
            scrollX2.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: 50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 70, +(Math.random() * 1).toFixed(1), 2)
                )
            })
            var scrollV = [
                '.img-story-2-3', '.img-story-3-2', '.img-story-4-2'
            ];
            scrollV.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        opacity: 0,
                    },
                    // to
                    toVisible(ref, 70, +(Math.random() * 1).toFixed(1), 2)
                )
            })

            gsap.fromTo('.story-3_1',
                // from
                {
                    x: 50,
                    opacity: 0,
                },
                // to
                toDefault('.story-3_1', 70, +(Math.random() * 1).toFixed(1), 2)
            )
            gsap.fromTo('.story-txt-3',
                // from
                {
                    x: -50,
                    opacity: 0,
                },
                // to
                toDefault('.story-txt-3', 70, +(Math.random() * 1).toFixed(1), 2)
            )
            gsap.fromTo('.story-4_1',
                // from
                {
                    x: 50,
                    opacity: 0,
                },
                // to
                toDefault('.story-4_1', 70, +(Math.random() * 1).toFixed(1), 2)
            )

            var story5 = [
                '.story-5 .img-story-5-1', '.story-6 .img-story-6-2'
            ];
            story5.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: 50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 70, +(Math.random() * 1).toFixed(1), 2)
                )
            })
            var story6 = [
                '.story-5 .img-story-5-2', '.story-6 .img-story-6-1'
            ];
            story6.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: -50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 70, +(Math.random() * 1).toFixed(1), 2)
                )
            })
        })
    
        return () => ctx.revert()
    }, [])

    return (
        <section className="section-story">
            <div className='story-1'>
                <div className='bg-img-story-1'>
                    <img src="/imgs/prewedding/DSC_9012.jpg" />
                </div>

                <div className='img-story-1'>
                    <img src="/imgs/prewedding/DSC_0735_(2).jpg" />
                </div>
                <div className='img-story-2'>
                    <img src="/imgs/prewedding/20261207_045712000_iOS.jpg" />
                </div>
                <div className='img-story-3'>
                    <img src="/imgs/prewedding/20231227_215419430_iOS.jpg" />
                </div>

                <div className='story-txt-1 ff-chukyyustine'>
                    Cảm ơn vì đã chọn đồng hành cùng nhau
                </div>
            </div>

            <div className='story-txt-2 ff-houst'>
                <div className='part-1'>Một hành trình,</div>
                <div className='part-2'>hai trái tim</div>
            </div>

            <div className='story-2'>
                <div className='img-story-2-1'>
                    <img src="/imgs/prewedding/2O4A8415.jpg" />
                </div>
                <div>
                    <div className='img-story-2-2'>
                        <img src="/imgs/prewedding/20251116_095531000_iOS.jpg" />
                    </div>
                    <div className='img-story-2-3'>
                        <img src="/imgs/prewedding/2.jpg" />
                    </div>
                </div>
            </div>

            <div className='story-3'>
                <div className='img-story-3-1'>
                    <img src="/imgs/prewedding/20260521_094809620_iOS.jpg" />
                </div>
                <div className='img-story-3-2'>
                    <img src="/imgs/prewedding/1.jpg" />
                </div>
            </div>

            <div className='story-txt-3 ff-chukyyustine'>
                Nắm tay nhau qua những tháng năm
            </div>

            <div className='story-3_1'>
                <div className='img-story-3_1-1'>
                    <img src="/imgs/prewedding/1 2.jpg" />
                </div>
            </div>

            <div className='story-4'>
                <div className='story-half'>
                    <div className='img-story-4-1'>
                        <img src="/imgs/prewedding/20231228_001101510_iOS.jpg" />
                    </div>
                    <div className='img-story-4-2'>
                        <img src="/imgs/prewedding/20261207_044154782_iOS.jpg" />
                    </div>
                </div>
                <div className='story-half'>
                    <div className='img-story-4-3'>
                        <img src="/imgs/prewedding/20261206_170355000_iOS.jpg" />
                    </div>
                    <div className='img-story-4-4'>
                        <img src="/imgs/prewedding/20261207_040108000_iOS 1.jpg" />
                    </div>
                </div>
            </div>

            <div className='story-4_1'>
                <div className='img-story-4_1-1'>
                    <img src="/imgs/prewedding/d_ copy.jpg" />
                </div>
            </div>

            <div className='story-5'>
                <div className='img-story-5-1 story-half'>
                    <img src="/imgs/prewedding/20261206_154037000_iOS.jpg" />
                </div>
                <div className='img-story-5-2 story-half'>
                    <img src="/imgs/prewedding/DSC_1436_(2).jpg" />
                </div>
            </div>
            <div className='story-6'>
                <div className='img-story-6-1 story-half'>
                    <img src="/imgs/prewedding/DSC_9738_(2).jpg" />
                </div>
                <div className='img-story-6-2 story-half'>
                    <img src="/imgs/prewedding/DSC_9811_(2).jpg" />
                </div>
            </div>
        </section>
    )
}

export default StorySection;