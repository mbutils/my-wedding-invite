import HeroSection from "./sections/hero-section";
import "../../styles/pages/wedding-invite/index.css";
import InvitationSection from "./sections/invitation-section";
import { useEffect, useState } from "react";
import StorySection from "./sections/story-section";
import { FloatButton } from "antd";
import { CommentOutlined, CustomerServiceOutlined, MoonOutlined, SkinFilled, SunOutlined } from "@ant-design/icons";
import RsvpSection from "./sections/rsvp-secion";
import GuestListService from "../../services/guestListService";
import { useSearchParams } from "react-router-dom";


function WeddingInvitePage() {
    const [searchParams] = useSearchParams();
    const [guestInfo, setGuestInfo] = useState({
        name: "Quý khách",
        attachment_invite_txt: null,
        relationship: 1,
    });
    const [theme, setTheme] = useState(0);

    useEffect(() => {
        init();
    },[]);

    async function init() {
        const id = searchParams.get('id');
        if (!id) return;

        const guest = await GuestListService.getByLink(id);
        setGuestInfo(guest);
    }

    const sectionsOrder = [
        <HeroSection />,
        <InvitationSection guestInfo={guestInfo} />,
        <StorySection />,
        <RsvpSection guestInfo={guestInfo} />,
    ]

    const themes = [
        { key: 0, value: 'sage-and-ivory', icon: <SkinFilled style={{color: "#586B5A"}}/> },
        { key: 1, value: 'dusty-rose-and-ivory', icon: <SkinFilled style={{color: "#684C50"}}/> },
        { key: 2, value: 'powder-blue', icon: <SkinFilled style={{color: "#344B60"}}/> },
    ]

    function changeTheme(t) {
        setTheme(t.key);
        document.documentElement.setAttribute('data-theme', t.value);
    }

    return (
        <>
        <div className="wedding-invite-page">
            <FloatButton.Group
                trigger="click"
                key="theme-select"
                placement="top"
                style={{ insetInlineEnd: 24 }}
                icon={themes[theme].icon}
            >
                {themes.map((t) => (
                    <FloatButton icon={t.icon} key={t.key} onClick={() => changeTheme(t)}/>
                ))}
            </FloatButton.Group>

            {sectionsOrder.map((section, ind) => (
                <div className="section-wrapper" key={ind}>
                    {section}
                </div>
            ))}
        </div>
        </>
    );
}

export default WeddingInvitePage;