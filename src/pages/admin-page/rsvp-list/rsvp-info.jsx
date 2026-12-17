
import { Badge, Tag, Tooltip } from "antd";
import "../../../styles/pages/admin-page/rsvp-list.css";
import { ExclamationCircleTwoTone, MailFilled, SafetyCertificateTwoTone, TeamOutlined } from "@ant-design/icons";

function RsvpInfo(props) {
    const {data, onShowDetail} = props;

    return (
        <div className="rsvp-info-container" onClick={onShowDetail}>
            <div className="top-info">
                <div className="guest-name">
                    <div className="name">{data?.guest_name}</div>

                    {data.is_attend
                    ? (<Tooltip title={"Tham dự: " + data.num_attend}>
                            <SafetyCertificateTwoTone twoToneColor="#52c41a" style={{fontSize: '16px'}} className="ms-1"/>
                            <Tag variant="filled" style={{color: '#49ad17'}} className="me-1"><TeamOutlined /> {data.num_attend}</Tag>
                        </Tooltip>)
                    : (
                        /* icon từ chối */
                        data.response_id
                        ? (<Tooltip title="Không tham dự được">
                                <ExclamationCircleTwoTone twoToneColor="#f32929" style={{fontSize: '16px'}} className="ms-1"/>
                            </Tooltip>)
                        : null
                    )}

                    <div className="more-info">
                        {data.total_invite
                        ? (<Tag variant="filled" className="me-1"><TeamOutlined /> {data.total_invite}</Tag>)
                        : null}
                        <Tag variant="filled" color="blue" className="me-1">{data.group_name_txt || "Ẩn danh"}</Tag>
                        {data.sub_group
                        ? (<Tag variant="outlined" className="me-1">{data.sub_group}</Tag>)
                        : null}
                        <Tag variant="filled" color={data.relationship === 2 ? 'magenta' : "geekblue"}  className="me-1">
                            {data.relationship === 2 ? "CD" : "CR"}
                        </Tag>
                    </div>
                </div>
                <div className="right-action">
                    {/* <Badge dot={true} size="small">
                        <MailFilled shape="square" style={{color: "#3c8196"}} />
                    </Badge> */}
                </div>
            </div>
            <div className="date">
                {data.created_at}
            </div>
            <div className="guest-message mt-2">
                {data?.wish_message}
            </div>
        </div>
    )
}

export default RsvpInfo;