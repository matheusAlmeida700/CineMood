import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import FancyButton from "../components/FancyButton";
import { useNavigate } from "react-router-dom";

const VideoIntro = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      const handleVideoEnd = () => {
        setShowButton(true);
      };

      video.addEventListener("ended", handleVideoEnd);

      return () => {
        video.removeEventListener("ended", handleVideoEnd);
      };
    }
  }, []);

  useEffect(() => {
    if (showButton && buttonRef.current) {
      // GSAP animation for button appearance
      gsap.fromTo(
        buttonRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "back.out(1.7)",
        }
      );
    }
  }, [showButton]);

  const handleTicketClick = () => {
    navigate("/home");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        playsInline
      >
        <source src="/CineMood-Logo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Button Container */}
      {showButton && (
        <div
          ref={buttonRef}
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-10"
        >
          <FancyButton onClick={handleTicketClick}>Começar</FancyButton>
        </div>
      )}
    </div>
  );
};

export default VideoIntro;
