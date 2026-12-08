import { Button, Drawer, Form, Input, Space } from "antd";
import { useEffect } from "react";


function OnlineInviteModal(props) {
    const {visible, onClose, guestInfo, messageApi} = props;
    const [form] = Form.useForm();
    // const linkTemplate = 'http://localhost:5173?id=';
    const linkTemplate = 'https://huylanwedding.vercel.app?id=';
    // const linkTemplate = 'https://quochuyphanlan.online?id=';

    useEffect(() => {
        if (visible) {
            loadAll();
        }
    }, [visible, guestInfo]);

    function loadAll() {
        console.log("loadAll", guestInfo);
        const linkInvite = linkTemplate + (guestInfo?.invite_link || "");
        form.setFieldsValue({
            inviteMsg: `💌 THƯ MỜI DỰ TIỆC CƯỚI

Chào ${guestInfo?.name || 'bạn'}!

Sau một hành trình yêu thương, chúng mình quyết định cùng nhau bước sang một chặng đường mới. ❤️

Chúng mình rất vui khi được chia sẻ khoảnh khắc đặc biệt này cùng bạn/anh/chị. Trân trọng kính mời bạn/anh/chị đến chung vui trong ngày cưới của chúng mình.

📅 Thời gian: [Chủ nhật, ngày 27/12/2026]
⏰ Giờ đón khách: 09 giờ 00 phút
📍 Địa điểm: Tư gia ${guestInfo?.relationship === 1 ? "Nhà trai" : "Nhà gái"}

💌 Thiệp cưới online: ${linkInvite}

Sự hiện diện của bạn/anh/chị sẽ là niềm vui và là món quà ý nghĩa đối với chúng mình trong ngày trọng đại này.

Rất mong được đón tiếp và cùng bạn/anh/chị lưu giữ những khoảnh khắc đáng nhớ! ❤️`,
            link: linkInvite,
        });

        console.log(form.getFieldValue("inviteMsg"));
        console.log(form.getFieldValue("link"));
    }

    function copyMsg() {
        const inviteMsg = form.getFieldValue("inviteMsg");
        if (inviteMsg) {
            navigator.clipboard.writeText(inviteMsg);
            messageApi.open({
                type: 'success',
                content: 'Đã copy tin nhắn mời!',
            });
        }
    }
    function copyLink() {
        const link = form.getFieldValue("link");
        if (link) {
            navigator.clipboard.writeText(link);
            messageApi.open({
                type: 'success',
                content: 'Đã copy link thiệp mời!',
            });
        }
    }

    function openLink() {
        const link = form.getFieldValue("link");
        if (link) {
            window.open(link, '_blank');
        }
    }

    return (
        <>
            <Drawer
                title={guestInfo?.name ? "Thiệp mời: " + guestInfo.name : "Thiệp mời"}
                placement="bottom"
                closable={{ placement: 'end' }}
                open={visible}
                onClose={onClose}
                size={520}
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="inviteMsg" label="Tin nhắn mời" className="mb-1">
                        <Input.TextArea placeholder="Anh Chị Kiều Linh" rows={6} allowClear/>
                    </Form.Item>
                    <Button onClick={copyMsg}>Copy</Button>
                    
                    <Form.Item name="link" label="Thiệp online" className="mt-4 mb-1">
                        <Input placeholder={linkTemplate} allowClear/>
                    </Form.Item>
                    <Space>
                        <Button onClick={copyLink}>Copy</Button>
                        <Button onClick={openLink}>Mở link</Button>
                    </Space>
                </Form>

                <div className="form-row mt-5">
                    <Button type="primary" onClick={onClose} className="form-btn-row">Đóng</Button>
                </div>
            </Drawer>
        </>
    );
}

export default OnlineInviteModal;