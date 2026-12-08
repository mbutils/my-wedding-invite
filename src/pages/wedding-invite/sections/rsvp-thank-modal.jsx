import { Modal } from "antd";
import "../../../styles/pages/wedding-invite/sections/rvsp-thank-modal.css";

function RsvpThankModal(props) {
    const {visible, onClose} = props;

    return (
        <>
        <Modal
            title="Gửi lời chúc thành công"
            centered
            okText="Đóng"
            open={visible}
            onOk={onClose}
            onCancel={onClose}
            cancelButtonProps={{ style: { display: 'none' } }}
            className="rvsp-thank-modal"
        >
            <div className="thank-content-rsvp">
                <div className='thank-img'>
                    <img src="/imgs/prewedding/20261207_040108000_iOS 1.jpg" /> 
                </div>
                <div className="thank-msg">
                    Trân trọng từng lời chúc và hy vọng được đón bạn trong ngày hạnh phúc của chúng mình.
                </div>
            </div>
        </Modal>
        </>
    )
}

export default RsvpThankModal;
