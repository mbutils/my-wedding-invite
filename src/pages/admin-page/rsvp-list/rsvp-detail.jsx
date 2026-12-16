import { Button, Drawer } from "antd";
import "../../../styles/pages/admin-page/rsvp-list.css";


function RsvpDetail(props) {
    const {visible, data, onClose} = props;

    return (
        <>
            <Drawer
                title={data?.guest_name || "Lời chúc ẩn danh"}
                placement="bottom"
                closable={{ placement: 'end' }}
                open={visible}
                onClose={onClose}
                size={500}
                className="rsvp-message-detail"
            >
                <div className="message-detail-container ff-roycou-sef">
                    {data?.wish_message}
                </div>
                <div className="form-row mt-2">
                    <Button type="primary" onClick={onClose} className="form-btn-row">Đóng</Button>
                </div>
            </Drawer>
        </>
    )
}

export default RsvpDetail