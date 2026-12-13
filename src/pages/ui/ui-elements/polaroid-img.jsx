import "../../../styles/ui/polaroid-img.css";
import LazyImage from "./lazy-image";


function PolaroidImg({img, classname = ""}) {
    return (
        <>
            <div className={'polaroid-img ' + classname}>
                <LazyImage src={img} />
            </div>
        </>
    )
}

export default PolaroidImg