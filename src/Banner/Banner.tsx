import { useContext, useEffect, useRef, useState } from "react";
import { AuthorshipContext } from "../Authorship";
import "./Banner.css";

type BannerProps = Readonly<{
  title: string;
}>;

export const Banner = ({ title }: BannerProps) => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState(1);

  const { author, title: authorTitle, major } = useContext(AuthorshipContext);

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

  return (
    <header
      className="banner flex flex-col items-center content-stretch justify-center bg-gradient-to-br from-teal-800 to-teal-300 text-white"
      ref={bannerRef}
    >
      <div
        className="border-8 m-3 rounded-2xl p-10 max-w-0.8 bannerBackground"
        style={{ transition: "opacity 0.5s", opacity }}
      >
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg text-center">
          {title}
        </h1>
        <div className="flex-col gap-1">
          <p className="text-xl font-medium">{author}</p>
          <p className="font-medium">{authorTitle}</p>
          <p className="font-medium">{major}</p>
        </div>
      </div>
    </header>
  );
};
