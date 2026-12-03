import "../../../styles/ui/polaroid-img.css";


function PolaroidImg({img, classname = ""}) {
    return (
        <>
            <div className={'polaroid-img ' + classname}>
                <img src={img} />
            </div>
        </>
    )
}

export default PolaroidImg