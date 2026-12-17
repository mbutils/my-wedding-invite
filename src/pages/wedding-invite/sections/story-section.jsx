import { useEffect } from 'react'
import gsap from 'gsap'
import "../../../styles/pages/wedding-invite/sections/story.css";
import { toDefault, toVisible } from '../../../utils/UIUtils';
import LazyImage from '../../ui/ui-elements/lazy-image';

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
                        start: 'top 60%',
                        toggleActions: "play none none none",
                    }
                }
            )
            var story1 = [
                '.img-story-1','.img-story-2','.img-story-3','.img-story-4'
            ];
            story1.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        opacity: 0,
                    },
                    // to
                    toVisible(ref, 60, +(Math.random() * 1).toFixed(1) + 1, 1)
                )
            })
            gsap.fromTo('.story-txt-1',
                // from
                {
                    opacity: 0,
                },
                // to
                toVisible('.story-txt-1', 60, 0, 2)
            )


            gsap.fromTo('.story-txt-2 .part-1',
                // from
                {
                    x: -50,
                    opacity: 0,
                },
                // to
                toDefault('.story-txt-2 .part-1', 60, 0, 2)
            )
            gsap.fromTo('.story-txt-2 .part-2',
                // from
                {
                    x: 50,
                    opacity: 0,
                },
                // to
                toDefault('.story-txt-2 .part-2', 60, 0.5, 2)
            )



            var story2a = [
                '.img-story-2-1', '.img-story-3-1', '.img-story-4-4'
            ];
            story2a.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: -50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 60, +(Math.random() * 1).toFixed(1), 2)
                )
            })
            var story2b = [
                '.img-story-2-2', '.img-story-4-1', '.img-story-4-3', '.img-story-4-5'
            ];
            story2b.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: 50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 60, +(Math.random() * 1).toFixed(1), 2)
                )
            })
            var story2c = [
                '.img-story-2-3', '.img-story-3-2', '.img-story-4-2'
            ];
            story2c.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        y: 50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 60, +(Math.random() * 1).toFixed(1), 2)
                )
            })

            gsap.fromTo('.story-3_1',
                // from
                {
                    x: 50,
                    opacity: 0,
                },
                // to
                toDefault('.story-3_1', 60, +(Math.random() * 1).toFixed(1), 2)
            )
            gsap.fromTo('.story-txt-3',
                // from
                {
                    x: -50,
                    opacity: 0,
                },
                // to
                toDefault('.story-txt-3', 60, +(Math.random() * 1).toFixed(1), 2)
            )
            gsap.fromTo('.story-4_1',
                // from
                {
                    x: 50,
                    opacity: 0,
                },
                // to
                toDefault('.story-4_1', 60, +(Math.random() * 1).toFixed(1), 2)
            )

            var story5 = [
                '.img-story-5-1', '.img-story-6-2'
            ];
            story5.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: 50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 60, +(Math.random() * 1).toFixed(1) + 1, 2)
                )
            })
            var story6 = [
                '.img-story-5-2', '.img-story-6-1'
            ];
            story6.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: -50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 60, +(Math.random() * 1).toFixed(1) + 1.5, 2)
                )
            })
        })
    
        return () => ctx.revert()
    }, [])

    return (
        <section className="section-story">
            <div className='story-1'>
                <div className='bg-img-story-1'>
                    <LazyImage src="/imgs/prewedding/DSC_9012.webp" alt="img-story-0" />
                </div>
                
                <div className='story-1-inside'>
                    <div className='story-half'>
                        <div className='img-story-1'>
                            <LazyImage src="/imgs/prewedding/DSC_0735_(2).webp" alt="img-story-1" viewOrigin={true} />
                        </div>
                        <div className='img-story-2'>
                            <LazyImage src="/imgs/prewedding/20261209_084641000_iOS.webp" alt="img-story-2" viewOrigin={true} />
                        </div>
                    </div>
                    <div className='story-half'>
                        <div className='img-story-3'>
                            <LazyImage src="/imgs/prewedding/20261207_045712000_iOS.webp" alt="img-story-3" viewOrigin={true} />
                        </div>
                        <div className='img-story-4'>
                            <LazyImage src="/imgs/prewedding/20261209_091045899_iOS.webp" alt="img-story-4" viewOrigin={true} />
                        </div>
                    </div>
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
                    <LazyImage src="/imgs/prewedding/2O4A8415.webp" alt="img-story-2-1" viewOrigin={true} />
                </div>
                <div>
                    <div className='img-story-2-2'>
                        <LazyImage src="/imgs/prewedding/20251116_095531000_iOS.webp" alt="img-story-2-2" viewOrigin={true} />
                    </div>
                    <div className='img-story-2-3'>
                        <LazyImage src="/imgs/prewedding/2.webp" alt="img-story-2-3" viewOrigin={true} />
                    </div>
                </div>
            </div>

            <div className='story-3'>
                <div className='img-story-3-1'>
                    <LazyImage src="/imgs/prewedding/20260521_094809620_iOS.webp" alt="img-story-3-1" viewOrigin={true} />
                </div>
                <div className='img-story-3-2'>
                    <LazyImage src="/imgs/prewedding/1.webp" alt="img-story-3-2" viewOrigin={true} />
                </div>
            </div>

            <div className='story-txt-3 ff-chukyyustine'>
                Nắm tay nhau qua những tháng năm
            </div>

            <div className='story-3_1'>
                <div className='img-story-3_1-1'>
                    <LazyImage src="/imgs/prewedding/1 2.webp" alt="img-story-3_1-1" viewOrigin={true} />
                </div>
            </div>

            <div className='story-4'>
                <div className='story-half'>
                    <div className='img-story-4-1'>
                        <LazyImage src="/imgs/prewedding/20231228_001101510_iOS.webp" alt="img-story-4-1" viewOrigin={true} />
                    </div>
                    <div className='img-story-4-2'>
                        <LazyImage src="/imgs/prewedding/20261209_083826000_iOS.webp" alt="img-story-4-2" viewOrigin={true} />
                    </div>
                    <div className='img-story-4-5'>
                        <LazyImage src="/imgs/prewedding/The Beginning.webp" alt="img-story-4-5" viewOrigin={true} />
                    </div>
                </div>
                <div className='story-half'>
                    <div className='img-story-4-3'>
                        <LazyImage src="/imgs/prewedding/20261207_050458000_iOS.webp" alt="img-story-4-3" viewOrigin={true} />
                    </div>
                    <div className='img-story-4-4'>
                        <LazyImage src="/imgs/prewedding/20261207_040108000_iOS 1.webp" alt="img-story-4-4" viewOrigin={true} />
                    </div>
                </div>
            </div>

            <div className='story-4_1'>
                <div className='img-story-4_1-1'>
                    <LazyImage src="/imgs/prewedding/d_.webp" alt="img-story-4_1-1" viewOrigin={true} />
                </div>
            </div>

            <div className='story-5'>
                <div className='img-story-5-1 story-half'>
                    <LazyImage src="/imgs/prewedding/20261206_154037000_iOS.webp" alt="img-story-5-1" viewOrigin={true} />
                </div>
                <div className='img-story-5-2 story-half'>
                    <LazyImage src="/imgs/prewedding/DSC_1436_(2).webp" alt="img-story-5-2" viewOrigin={true} />
                </div>
            </div>
            <div className='story-6'>
                <div className='img-story-6-1 story-half'>
                    <LazyImage src="/imgs/prewedding/DSC_9738_(2).webp" alt="img-story-6-1" viewOrigin={true} />
                </div>
                <div className='img-story-6-2 story-half'>
                    <LazyImage src="/imgs/prewedding/DSC_9811_(2).webp" alt="img-story-6-2" viewOrigin={true} />
                </div>
            </div>
        </section>
    )
}

export default StorySection;