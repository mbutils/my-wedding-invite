import { useEffect, useState } from 'react'
import gsap from 'gsap'
import "../../../styles/pages/wedding-invite/sections/hero.css";
import { Button, Input, InputNumber, Radio } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import "../../../styles/pages/wedding-invite/sections/rsvp.css";
import QRModal from './qr-modal';
import { toDefault } from '../../../utils/UIUtils';
import RsvpService from '../../../services/rsvpService';
import RsvpThankModal from './rsvp-thank-modal';

function RsvpSection(props) {
    const {guestInfo} = props;
    const [guestName, setGuestName] = useState(null);
    const [guestOf, setGuestOf] = useState(1);
    const [isAttend, setIsAttend] = useState(1);
    const [wishMessage, setWishMessage] = useState(null);
    const [numAttend, setNumAttend] = useState(1);
    const [openQR, setOpenQR] = useState(false);
    const [openThank, setOpenThank] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setGuestOf(guestInfo?.relationship || 1);
    }, [guestInfo]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            var scrollY = [
                '.rsvp-title',
                '.rsvp-content'
            ];
            scrollY.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        y: 50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref)
                )
            })

            var scrollX1 = [
                '.gift-content'
            ];
            scrollX1.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        x: -50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref)
                )
            })

            gsap.fromTo('.thank-img',
                // from
                {
                    x: 100,
                    opacity: 0,
                },
                // to
                toDefault('.thank-img', 80)
            )
            var scrollX1 = [
                '.thank-title', '.thank-msg'
            ];
            scrollX1.forEach(ref => {
                gsap.fromTo(ref,
                    // from
                    {
                        y: 50,
                        opacity: 0,
                    },
                    // to
                    toDefault(ref, 110, 1)
                )
            })
        })
    
        return () => ctx.revert()
    }, []);

    async function confirm() {
        const req = {
            guest_id: guestInfo?.id || -1,
            relationship_anonymous: guestInfo?.id ? null : guestOf,
            guest_name: guestName,
            is_attend: isAttend,
            num_attend: numAttend,
            wish_message: wishMessage,
        }
        setLoading(true);
        try {
            const rsvpId = await RsvpService.insertRsvp(req);
            setLoading(false);
            if (rsvpId) {
                setOpenThank(true);
            }
        } catch(er) {
            setLoading(false);
        }
    }

    return (
        <section className="section-rsvp">
            <div className='rsvp-title'>
                <div className='bg-img'>
                    <img src="/imgs/prewedding/20261207_073640054_iOS.webp" alt="rsvp-title" />
                </div>
                <div className='img-title ff-elegantwoman'>Vui lòng xác nhận tham dự<div>để chúng mình chuẩn bị được chu đáo và trọn vẹn.</div><div>Trân trọng!</div></div>
            </div>
            <div className='rsvp-content ff-roycou-sef'>
                <div className='title ff-parispro'>Xác nhận tham dự</div>
                {!guestInfo?.id ? (<>
                    <div className='rsvp-group'>
                        <div className='label'>Tên của bạn:</div>
                        <Input
                            placeholder='Anh chị...'
                            value={guestName}
                            onChange={e => setGuestName(e.target.value)}
                        />
                    </div>
                    <div className='rsvp-group'>
                        <div className='label'>Bạn là khách của:</div>
                        <Radio.Group
                            onChange={(e) => setGuestOf(e.target.value)}
                            value={guestOf}
                            className='anonymous-guest-of'
                            options={[
                                {value: 1, label: "Chú rể"},
                                {value: 2, label: "Cô dâu"},
                            ]}
                        ></Radio.Group>
                    </div>
                </>) : null}
                <div className='rsvp-group'>
                    <div className='label'>Bạn sẽ tham dự chứ?</div>
                    <Radio.Group
                        vertical
                        options={[
                            { value: 1, label: 'Có, tôi sẽ tham dự' },
                            { value: 0, label: 'Tôi bận, rất tiếc không thể tham dự' },
                        ]}
                        value={isAttend}
                        onChange={e => setIsAttend(e.target.value)}
                    >
                    </Radio.Group>
                </div>
                <div className='rsvp-group'>
                    <div className='label'>Số người tham dự (tính cả bạn):</div>
                    <InputNumber mode="spinner"
                        value={numAttend}
                        min={1}
                        max={10}
                        onChange={v => setNumAttend(v)}
                        style={{ width: 150 }}
                    />
                </div>
                <div className='rsvp-group'>
                    <div className='label'>Lời chúc phúc:</div>
                    <TextArea autoSize={{ minRows: 2, maxRows: 6 }}
                        placeholder='Trăm năm hạnh phúc'
                        maxLength={2000}
                        value={wishMessage}
                        onChange={e => setWishMessage(e.target.value)}
                    />
                </div>
                <div className='rsvp-group rsvp-btn'>
                    <Button type='primary' onClick={confirm} loading={loading}>Xác nhận</Button>
                </div>
            </div>
            <div className='gift-content' onClick={() => setOpenQR(true)}>
                <div className='gift-icon'>
                    <img src="/imgs/ui/wired-lineal-412-gift-hover-squeeze.gif" />
                </div>
                <div className='gift-text ff-roycou'>
                    Gửi Quà Mừng
                </div>
            </div>
            <div className='thank-content'>
                <div className='thank-img'>
                    <img src="/imgs/prewedding/2O4A8335.webp" alt="thank-img" />
                </div>
                <div className='thank-title ff-fzmadinahauthentic'>Lời cảm ơn</div>
                <div className='thank-msg ff-fzthetricksterdisplay'>Trân trọng cảm ơn Quý khách đã dành thời gian đến chung vui và chúc phúc cho chúng tôi. 
                    Sự hiện diện của Quý vị là niềm vinh hạnh và hạnh phúc lớn lao của gia đình chúng tôi.</div>
            </div>

            <QRModal visible={openQR}
                onClose={() => setOpenQR(false)}
                defaultQr={guestInfo?.relationship}
            />

            <RsvpThankModal 
                visible={openThank}
                onClose={() => setOpenThank(false)}
            />
        </section>
    )
}

export default RsvpSection;