import { useEffect, useState } from 'react'
import gsap from 'gsap'
import "../../../styles/pages/wedding-invite/sections/invitation.css";
import * as UIUtils from "../../../utils/UIUtils";
import { Button } from 'antd';
import { EnvironmentOutlined } from '@ant-design/icons';
import Leaf1Ele from '../../ui/ui-elements/leaf-1';
import PolaroidImg from '../../ui/ui-elements/polaroid-img';
import FilmStrip from '../../ui/ui-elements/film-strip';
import LazyImage from '../../ui/ui-elements/lazy-image';

function InvitationSection(props) {
    const { guestInfo } = props;
    const [family1, setFamily1] = useState({});
    const [family2, setFamily2] = useState({});
    const [name1, setName1] = useState({});
    const [name2, setName2] = useState({});
    const [organizer, setOrganizer] = useState({});

    useEffect(() => {
        init();
    }, [guestInfo]);

    function init() {
        setFamily1(UIUtils.getFirstFamily(guestInfo.relationship).family);
        setFamily2(UIUtils.getSecondFamily(guestInfo.relationship).family);

        setName1(UIUtils.getFirstFamily(guestInfo.relationship).name);
        setName2(UIUtils.getSecondFamily(guestInfo.relationship).name);

        setOrganizer(UIUtils.getFirstFamily(guestInfo.relationship));
    }

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.section-invitation',
                // from
                {
                    y: 50,
                    opacity: 0,
                },
                // to
                UIUtils.toDefault('.section-invitation', 70)
            )

            var scrollY = ['.welcome','.attend',
                 '.address', '.family-address', '.address-family',
                '.program-time'
            ];
            scrollY.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        y: 50,
                        opacity: 0,
                    },
                    // to
                    UIUtils.toDefault(ref)
                )
            })
            var scrollY2 = ['.attend',
                 '.address', '.family-address', '.guest-name','.lunar-time',
                '.program-time'
            ];
            scrollY2.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        y: -50,
                        opacity: 0,
                    },
                    // to
                    UIUtils.toDefault(ref)
                )
            })

            var scrollX1 = [
                '.family-first', '.polaroid-1', '.organize-at','.couple-images .name-1', '.navi-btn'
            ];
            scrollX1.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: -50,
                        opacity: 0,
                    },
                    // to
                    UIUtils.toDefault(ref)
                )
            })
            
            var scrollX2 = [
                '.family-second', '.greeting .announce-title', '.polaroid-2'
            ];
            scrollX2.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: 50,
                        opacity: 0,
                    },
                    // to
                    UIUtils.toDefault(ref)
                )
            })

            gsap.fromTo('.couple-images .name-2',
                // from
                {
                    opacity: 0,
                },
                // to
                UIUtils.toVisible('.couple-images .name-2', 80)
            )
            gsap.fromTo('.film-strip',
                // from
                {
                    opacity: 0,
                },
                // to
                UIUtils.toVisible('.film-strip', 80)
            )



            gsap.fromTo('.invite-logo',
                // from
                {
                    y: -100,
                    opacity: 0,
                },
                // to
                UIUtils.toDefault('.invite-logo', 60)
            )
            var flowers = ['.iv-element.iv-flower-1',
                '.iv-element.iv-flower-2', '.iv-element.iv-flower-3', '.iv-element.iv-flower-4'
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
        })
    
        return () => ctx.revert()
    }, [])

    function openMap() {
        window.open(family1.location, '_blank', 'noopener,noreferrer');
    }

    return (
        <section className="section-invitation">
            <div className='family-info ff-roycou-sef'>
                <div className='family family-first'>
                    <div className='family--title ff-qastars'>{family1?.title}</div>
                    <div className='father'>Ông {family1?.father}</div>
                    <div className='father'>Bà {family1?.mother}</div>
                    <div className='address-family ff-kedanty'>{family1?.address2}</div>
                </div>
                <div className='family family-second'>
                    <div className='family--title ff-qastars'>{family2?.title}</div>
                    <div className='father'>Ông {family2?.father}</div>
                    <div className='father'>Bà {family2?.mother}</div>
                    <div className='address-family ff-kedanty'>{family1?.address2}</div>
                </div>
            </div>
            <div className='greeting'>
                <div className='announce-title ff-roycou'>Trân trọng báo tin {organizer?.event} của</div>
                <div className='couple-images ff-camaro'>
                    <div className='name-1'>
                        <div className='title ff-chukyyustine'>{name1?.title}</div>
                        <div>{name1?.fullName}</div>
                    </div>
                    <div className={`iv-element iv-flower-1`}>
                        <LazyImage src={`/imgs/ui/grass-1.webp`} alt="Flower iv 1" />
                    </div>
                    <PolaroidImg img={name2?.img} classname="polaroid-1" />
                    <PolaroidImg img={name1?.img} classname="polaroid-2" />
                    <div className='name-2'>
                        <div className='title ff-chukyyustine'>{name2?.title}</div>
                        <div>{name2?.fullName}</div>
                    </div>
                    <div className={`iv-element iv-flower-2`}>
                        <LazyImage src={`/imgs/ui/grass-3.webp`} alt="Flower iv 2" />
                    </div>
                </div>
            </div>
            <FilmStrip classname="film-strip"/>
            <div className='invite-guest'>
                <div className="invite-logo">
                    <LazyImage src={`/imgs/ui/IMG_1492.webp`} alt="Logo 2" />
                </div>
                <div className='welcome ff-utmencore'>
                    Trân trọng kính mời
                </div>
                <div className='guest-name ff-spen'>
                    {guestInfo.name}
                    {guestInfo.attachment_invite_txt
                    ? (<span> và {guestInfo.attachment_invite_txt}</span>)
                    : null}
                </div>
                <div className='attend ff-roycou-sef'>
                    <div>Đến dự bữa cơm thân mật chung vui</div>
                    <div>cùng gia đình chúng tôi</div>
                </div>
                <div className={`iv-element iv-flower-3`}>
                    <LazyImage src={`/imgs/ui/flower-6.webp`} alt="Flower iv 3" />
                </div>
                <div className={`iv-element iv-flower-4`}>
                    <LazyImage src={`/imgs/ui/flower-8.webp`} alt="Flower iv 4" />
                </div>
            </div>
            <div className='wedding-program ff-roycou-sef'>
                <div className='organize-at'>Được tổ chức tại</div>
                <div className='address ff-roycou-scr'>Tư gia {organizer?.family?.title}</div>
                <div className='family-address'>{organizer?.family?.address}</div>
                <Button className='navi-btn' type='primary' onClick={openMap} icon={<EnvironmentOutlined />}>Chỉ đường</Button>
                <div className='program-time'>
                    <div className='time'>
                        <div className='value ff-camaro'>
                            <span>{organizer?.weddingTime?.at}</span>
                        </div>
                        <div className='title'>Vào lúc</div>
                    </div>
                    <div className='separator'>/</div>
                    <div className='day'>
                        <div className='value ff-camaro'>
                            {organizer?.weddingTime?.day}.{organizer?.weddingTime?.month}.{organizer?.weddingTime?.year}
                        </div>
                        <div className='title'>{organizer?.weddingTime?.on}</div>
                    </div>
                </div>
                <div className='lunar-time'>(Nhằm ngày {organizer?.weddingTime?.lunar})</div>
            </div>
        </section>
    )
}

export default InvitationSection;