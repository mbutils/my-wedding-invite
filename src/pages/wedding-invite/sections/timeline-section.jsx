import { useEffect, useState } from "react";
import "../../../styles/pages/wedding-invite/sections/timeline.css";
import * as UIUtils from "../../../utils/UIUtils";
import gsap from "gsap";
import LazyImage from "../../ui/ui-elements/lazy-image";


function TimelineSection(props) {
    const { guestInfo } = props;
    const [organizer, setOrganizer] = useState({});
    const [timer, setTimer] = useState({});

    useEffect(() => {
        init();
    }, [guestInfo]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            var flowers = [
                '.flower-1', '.flower-2', '.flower-3', '.flower-4',
                '.countdown-img'
            ];
            flowers.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        scale: 0,
                        rotation: -180,
                        opacity: 0,
                        transformOrigin: 'center center'
                    },
                    // to
                    {
                        scale: 1,
                        rotation: 0,
                        opacity: 1,
                        duration: 1.5,
                        delay: +(Math.random() * 2).toFixed(1),
                        ease: 'back.out(1.5)',
                        scrollTrigger: {
                            trigger: ref,
                            start: 'top 80%',
                            toggleActions: "play none none none",
                        }
                    }
                )
            })

            var scrollX = [
                '.flower-7','.butterfly-1','.countdown-timer .timer-hours'
            ];
            scrollX.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: 50,
                        opacity: 0,
                    },
                    // to
                    UIUtils.toDefault(ref, 80)
                )
            })
            var scrollX2 = [
                '.flower-9','.flower-8','.butterfly-2','.countdown-timer .title','.countdown-timer .timer-seconds',
                '.countdown-timer .timer-days', '.flower-9'
            ];
            scrollX2.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: -50,
                        opacity: 0,
                    },
                    // to
                    UIUtils.toDefault(ref, 75)
                )
            })

            gsap.fromTo(`.timeline`,
                // from
                {
                    y: 50,
                    opacity: 0,
                },
                // to
                UIUtils.toDefault(`.timeline`, 60, 1)
            )

            // for (let i = 0; i < 5; i++) {
            //     gsap.fromTo(`.timeline-item-${i} .timeline-time`,
            //         // from
            //         {
            //             x: -50,
            //             opacity: 0,
            //         },
            //         // to
            //         UIUtils.toDefault(`.timeline-item-${i} .timeline-time`, 60, 1 + 0.5*i)
            //     )

            //     gsap.fromTo(`.timeline-item-${i} .timeline-activity`,
            //         // from
            //         {
            //             x: 50,
            //             opacity: 0,
            //         },
            //         // to
            //         UIUtils.toDefault(`.timeline-item-${i} .timeline-activity`, 60, 1 + 0.5*i)
            //     )
            // }
        })
    
        return () => ctx.revert()
    }, [])

    function init() {
        setOrganizer(UIUtils.getFirstFamily(guestInfo.relationship));
    }

    const targetDate = '2026-12-27T10:00:00';

    useEffect(() => {
        const updateTimer = () => {
            setTimer(UIUtils.getCountdown(targetDate));
        };

        updateTimer();

        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className='timeline-section'>
            <div className='countdown'>
                <div className='countdown-img'>
                    <LazyImage src={`/imgs/ui/vintage frame black line_13022485.webp`} alt="Frame countdown" />
                </div>
                <div className='countdown-timer'>
                    <div className='title ff-seiston'>Còn lại</div>
                    <div className='timer-days ff-seiston'>{timer?.days} <span>Ngày</span></div>
                    <div className='timer-hours ff-seiston'>
                        {timer?.hours} <span>Giờ</span>
                        <span>{timer?.minutes}</span> <span>Phút</span>
                    </div>
                    <div className='timer-seconds ff-seiston'>
                        {timer?.seconds} <span>Giây</span>
                    </div>
                </div>
            </div>

            <div className='timeline'>
                {organizer?.timeline?.map((item, index) => (
                    <div className={`timeline-item ff-kedanty timeline-item-${index}`} key={index}>
                        <div className='timeline-time'>{item.time}</div>
                        <div className='timeline-activity'>
                            <LazyImage src={item.img} alt={item.activity} className={`timeline-img-${index}`} />
                            <div className='timeline-activity-text'>{item.activity}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className={`element flower-1`}>
                <LazyImage src={`/imgs/ui/flower-1.webp`} alt="Flower 1" />
            </div>
            <div className={`element flower-2`}>
                <LazyImage src={`/imgs/ui/flower-4.webp`} alt="Flower 2" />
            </div>
            <div className={`element flower-3`}>
                <LazyImage src={`/imgs/ui/flower-5.webp`} alt="Flower 3" />
            </div>
            <div className={`element flower-4`}>
                <LazyImage src={`/imgs/ui/flower-7.webp`} alt="Flower 4" />
            </div>

            <div className={`element flower-7`}>
                <LazyImage src={`/imgs/ui/grass-1.webp`} alt="Flower 7" />
            </div>
            <div className={`element flower-8`}>
                <LazyImage src={`/imgs/ui/grass-2.webp`} alt="Flower 8" />
            </div>
            <div className={`element flower-9`}>
                <LazyImage src={`/imgs/ui/grass-6.webp`} alt="Flower 9" />
            </div>

            <div className={`element butterfly-1`}>
                <LazyImage src={`/imgs/ui/butterfly-1.webp`} alt="Butterfly 1" />
            </div>
            <div className={`element butterfly-2`}>
                <LazyImage src={`/imgs/ui/butterfly-2.webp`} alt="Butterfly 2" />
            </div>
        </section>
    );
}

export default TimelineSection;