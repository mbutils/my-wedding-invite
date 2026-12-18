import HeroSection from "./sections/hero-section";
import "../../styles/pages/wedding-invite/index.css";
import InvitationSection from "./sections/invitation-section";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import StorySection from "./sections/story-section";
import { FloatButton } from "antd";
import { SkinFilled } from "@ant-design/icons";
import RsvpSection from "./sections/rsvp-secion";
import GuestListService from "../../services/guestListService";
import { useSearchParams } from "react-router-dom";
import WeddingSeal from "../ui/ui-elements/wedding-seal";
import { hashString } from "../../utils/UIUtils";
import PetalEffect from "../ui/ui-elements/pedal-effect";

import weddingMusic1 from "../../assets/music/ngay-dau-tien.mp3";
import weddingMusic2 from "../../assets/music/em-oi-sau-nay.mp3";
import TimelineSection from "./sections/timeline-section";
import HeroNameSection from "./sections/hero-name-section";
import DeferredSection from "./sections/deferred-section";

function WeddingInvitePage() {
    const [searchParams] = useSearchParams();
    const [guestInfo, setGuestInfo] = useState({
        name: "Quý khách",
        attachment_invite_txt: null,
        relationship: 2,
    });
    const [theme, setTheme] = useState(0);
    const [sealVisible, setSealVisible] = useState(true);
    const [mute, setMute] = useState(true);
    const audioRef = useRef(null);

    useEffect(() => {
        init();
    },[]);
    useLayoutEffect(() => {
        playAudio();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSealVisible(false);
        }, 6000);

        return () => clearTimeout(timer); 
    }, []);

    
    const themes = [
        { key: 0, value: 'sage-and-ivory', icon: <SkinFilled style={{color: "#586B5A"}}/> },
        { key: 1, value: 'dusty-rose-and-ivory', icon: <SkinFilled style={{color: "#684C50"}}/> },
        { key: 2, value: 'powder-blue', icon: <SkinFilled style={{color: "#344B60"}}/> },
        { key: 3, value: 'burgundy-ivory', icon: <SkinFilled style={{color: "#790B13"}}/> },
    ]


    async function init() {
        const id = searchParams.get('id');
        const defaultId = searchParams.get('default');
        if (!id) {
            if (defaultId) {
                setGuestInfo({
                    ...guestInfo,
                    relationship: 1
                });
                changeTheme(themes[Math.floor(Math.random() * 4)]);
            } else {
                changeTheme(themes[3]);
            }
            return;
        }

        const guest = await GuestListService.getByLink(id);
        console.log('id', id, guest);
        setGuestInfo(guest);
        changeTheme(guest?.relationship === 1 ? themes[hashString(guest.name)] : themes[3]);
    }

    function playAudio() {
        const audio = audioRef.current;

        if (!audio) return;

        audio.volume = 0.5;
        audio.loop = true;

        audio.src = guestInfo?.relationship === 1 ? weddingMusic1 : weddingMusic2;
        console.log("music",audio.src);
        
        audio.load();

        audio.play()
            .then(() => setMute(false))
            .catch(() => {
                // Autoplay bị trình duyệt chặn
                setMute(true);
            });
    }

    const sections = [
        HeroSection,
        HeroNameSection,
        InvitationSection,
        TimelineSection,
        StorySection,
        RsvpSection,
    ]

    function changeTheme(t) {
        setTheme(t.key);
        console.log("theme",t);
        
        document.documentElement.setAttribute('data-theme', t.value);
    }

    async function toggleMute() {
        const currentMute = !mute;
        setMute(!mute);
        if (currentMute) {
            await audioRef.current?.pause();
        } else {
            await audioRef.current?.play();
        }
    }

    return (
        <>
        {sealVisible ? <WeddingSeal /> : null}
        <PetalEffect count={10} />
        <audio
            ref={audioRef}
            src={weddingMusic1}
            loop
            preload="auto"
        />
        <div className={'wedding-invite-page ' + (sealVisible ? 'seal-visible' : '')}>
            <FloatButton
                shape="circle"
                onClick={toggleMute}
                style={{ insetInlineEnd: 24 }}
                icon={!mute ? <img style={{width:"20px"}} src="/imgs/ui/wired-gradient-43-music-note-double-hover-bounce.gif" />
                        : <img style={{width:"20px"}} src="/imgs/ui/mute.webp" />}
            />
            <FloatButton.Group
                trigger="click"
                key="theme-select"
                placement="top"
                style={{ insetInlineEnd: 94 }}
                icon={themes[theme].icon}
            >
                {themes.map((t) => (
                    <FloatButton icon={t.icon} key={t.key} onClick={() => changeTheme(t)}/>
                ))}
            </FloatButton.Group>

            {sections.map((section, ind) => (
                <div className="section-wrapper" key={ind}>
                    {/* {section} */}
                    <DeferredSection
                        component={section}
                        minHeight={1200}
                        guestInfo={guestInfo}
                    />
                </div>
            ))}
        </div>
        </>
    );
}

export default WeddingInvitePage;