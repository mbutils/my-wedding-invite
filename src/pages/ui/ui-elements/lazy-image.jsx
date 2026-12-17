import { Modal } from "antd";
import { useState } from "react";
import "../../../styles/ui/lazy-image.css";

export default function LazyImage({
  src,
  alt = "",
  className = "",
  priority = false,
  viewOrigin = false,
  ...props
}) {
  const [open, setOpen] = useState(false);
  const [originSrc, setOriginSrc] = useState(null);

  function openOrigin() {
    if (viewOrigin) {
      setOriginSrc(src
        .replace('/imgs/', '/imgs/origins/')
        .replace(/\.webp$/i, '.jpg'));
      setOpen(true);
    }
  }

  return (
    <>
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onClick={openOrigin}
      {...props}
    />

    <Modal
        open={open}
        footer={null}
        onCancel={() => setOpen(false)}
        centered
        width="auto"
        className="image-modal"
    >
        <img
            src={originSrc}
            style={{
                maxWidth: '95vw',
                maxHeight: '80vh',
                objectFit: 'contain'
            }}
            alt={alt}
        />
    </Modal>
    </>
  );
}
