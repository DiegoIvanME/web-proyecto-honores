import { useEffect, useRef, useState } from "react";

type HidableProps = Readonly<{
  children: React.ReactNode;
}>;

export const Hidable = ({ children }: HidableProps) => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!bannerRef.current) return;
      const rect = bannerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // Fade out as the banner moves out of the top 60% of the viewport
      const fadeStart = windowHeight * 0.6;
      const fadeEnd = windowHeight * 0.1;
      let newOpacity = 1;
      if (rect.bottom < fadeStart) {
        newOpacity = Math.max(
          0,
          (rect.bottom - fadeEnd) / (fadeStart - fadeEnd)
        );
      }
      setOpacity(newOpacity);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <div style={{ transition: "opacity 0.5s", opacity }}>{children}</div>;
};
