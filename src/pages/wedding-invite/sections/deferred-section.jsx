
import {
  useEffect,
  useRef,
  useState,
  Suspense,
} from "react";

export default function DeferredSection({
  component: Component,
  minHeight = 500,
  rootMargin = "600px 0px",
  fallback = null,
  ...props
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      style={{
        minHeight: visible ? undefined : minHeight,
      }}
    >
      {visible && (
        <Suspense fallback={fallback}>
          <Component {...props} />
        </Suspense>
      )}
    </div>
  );
}
