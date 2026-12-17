import { Button, Input, Segmented, Spin } from "antd"
import { useEffect, useState } from "react";
import RsvpInfo from "./rsvp-info";
import "../../../styles/pages/admin-page/rsvp-list.css";
import { LeftOutlined, ReloadOutlined, RightOutlined } from "@ant-design/icons";
import RsvpListService from "../../../services/rsvpListService";
import RsvpDetail from "./rsvp-detail";


function RsvpList() {
    const [loading, setLoading] = useState(false);
    const [rsvpData, setRsvpData] = useState([]);
    const [showDetail, setShowDetail] = useState(false);
    const [dataDetail, setDataDetail] = useState(null);
    const [overviewData, setOverviewData] = useState({});
    const [searchName, setSearchName] = useState(null);
    const [searchInfo, setSearchInfo] = useState({
        name: null,
        relationship: 0,
        pageSize: 10,
        pageIndex: 1,
    });
    const menuFilterOp = [
        { value: 0, label: 'Tất cả' },
        { value: 2, label: 'Nhà gái' },
        { value: 1, label: 'Nhà trai' },
    ];

    useEffect(() => {
        reload();
    }, [searchInfo]);

    async function reload() {
        setLoading(true);
        const res = await RsvpListService.searchRsvp(searchInfo);
        console.log("search rsvp",res);
        setLoading(false);
        setRsvpData({
            ...res,
            totalPage: Math.ceil(res.total_record/searchInfo.pageSize),
        });

        const resOvv = await RsvpListService.rsvpOverview();
        setOverviewData(resOvv);
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchInfo({
                ...searchInfo,
                pageIndex: 1,
                name: searchName
            });
        }, 300); // delay
        return () => clearTimeout(timer);
    }, [searchName]);

    function changeFilterMenu(activeKey) {
        setSearchInfo({
            ...searchInfo,
            pageIndex: 1,
            relationship: activeKey,
        });
    }

    function onSearch(e) {
        setSearchName(e.target.value);
    }

    function pageNext() {
        setSearchInfo({
            ...searchInfo,
            pageIndex: searchInfo.pageIndex + 1,
        });
    }
    function pagePrev() {
        setSearchInfo({
            ...searchInfo,
            pageIndex: searchInfo.pageIndex - 1,
        });
    }
    
    return (
        <>
            <Spin spinning={loading}>
                <div className="rsvp-list-container">
                    <div className="rsvp-overview">
                        <div className="rsvp-title">
                            Xác nhận tham dự của khách
                        </div>
                        <div className="two-sides">
                            <div className="title">
                                <div className="item">Số người tham dự:</div>
                                <div className="item">Số phản hồi:</div>
                            </div>
                            <div className="bride">
                                <div className="attend">{overviewData.bride_attend || "N/A"}</div>
                                <div className="response">{overviewData.bride_response || "N/A"}</div>
                                <div className="name">NHÀ GÁI</div>
                            </div>
                            <div className="groom">
                                <div className="attend">{overviewData.groom_attend || "N/A"}</div>
                                <div className="response">{overviewData.groom_response || "N/A"}</div>
                                <div className="name">NHÀ TRAI</div>
                            </div>
                        </div>
                    </div>

                    <div className="menu-filter mt-3 mb-2">
                        <Segmented
                            options={menuFilterOp}
                            onChange={changeFilterMenu}
                        />
                    </div>
                    <div className="search-bar">
                        <Input
                            placeholder="Tên khách mời"
                            allowClear
                            size="middle"
                            className="me-2"
                            onChange={onSearch}
                        />
                        <Button icon={<ReloadOutlined />} loading={loading} onClick={reload} type="primary">
                            Reload
                        </Button>
                    </div>
                    <div className="rsvp-list mt-3">
                        {rsvpData?.data?.map((g, ind) => (
                            <RsvpInfo data={g}
                                key={ind}
                                onShowDetail={() => {
                                    setDataDetail(g);
                                    setShowDetail(true);
                                }}
                            />
                        ))} 
                    </div>
                    <div className="pagination">
                        <Button icon={<LeftOutlined />} disabled={searchInfo.pageIndex === 1} onClick={pagePrev}/>
                        <div className="mx-2 pagi-center">
                            <div className="page-ind">{searchInfo.pageIndex}/{rsvpData?.totalPage}</div>
                            <div className="total-rec">{rsvpData?.total_record} bản ghi</div>
                        </div>
                        <Button icon={<RightOutlined />} disabled={rsvpData && searchInfo.pageIndex >= rsvpData.totalPage} onClick={pageNext}/>
                    </div>
                </div>
            </Spin>


            <RsvpDetail
                visible={showDetail}
                data={dataDetail}
                onClose={() => setShowDetail(false)}
            />
        </>
    )
}

export default RsvpList