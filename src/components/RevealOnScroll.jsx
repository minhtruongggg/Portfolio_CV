import { useEffect, useRef } from "react"

export const RevealOnScroll = ({ children}) => {
    const ref = useRef(null);
    useEffect(() => {
        const obsserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    ref.current.classList.add("visible");
                }
         },
         {threshold: 0.2, rootMargin: "0px 0px -50px 0px"}
    );
    if (ref.current) obsserver.observe(ref.current);

    return () => obsserver.disconnect();
});
    return (
        <div ref={ref} className="reveal">
            {children}
        </div>
    )
}