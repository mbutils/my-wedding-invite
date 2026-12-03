import { Modal, Radio } from "antd";
import { useEffect, useState } from "react";
import "../../../styles/pages/wedding-invite/sections/qr-modal.css";
import { DownloadOutlined } from "@ant-design/icons";

function QRModal(props) {
    const {visible, onClose, defaultQr} = props;
    const grOptions = [
        {value: 0, label: "Chú rể", img: "/imgs/ui/qr_quoc_huy.jpeg"},
        {value: 1, label: "Cô dâu", img: "/imgs/ui/qr_phan_lan.jpeg"},
    ]
    const [qrChoose, setQrChoose] = useState(0);

    useEffect(() => {
        setQrChoose(defaultQr === 2 ? 1 : 0);
    }, [defaultQr]);

    return (
        <>
        <Modal
            title="Gia đình chúng em cảm ơn anh/chị rất nhiều vì món quà và những lời chúc tốt đẹp! ❤️"
            centered
            okText="Đóng"
            open={visible}
            onOk={onClose}
            onCancel={onClose}
            cancelButtonProps={{ style: { display: 'none' } }}
            className="qr-modal"
        >
            <div className='qr-img'>
                <img src={grOptions[qrChoose].img} />
                {/* <DownloadOutlined className="download-btn" onClick={downloadQr}/> */}
            </div>
            <div className="choose-qr">
                <span className="label">Gửi quà cho:</span>
                <Radio.Group
                    onChange={(e) => setQrChoose(e.target.value)}
                    value={qrChoose}
                    options={grOptions}
                ></Radio.Group>
            </div>
        </Modal>
        </>
    )
}

export default QRModal;
