import React, { useRef } from "react";

export default function VideoPlayer() {
  const videoRef = useRef(null);

  const handlePlay = () => {
    videoRef.current.play();
  };

  const handlePause = () => {
    videoRef.current.pause();
  };

  const handleRewind = () => {
    videoRef.current.currentTime -= 5;
  };

  const handleForward = () => {
    videoRef.current.currentTime += 5;
  };

  const handleFullscreen = () => {
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) { 
      // Safari
      videoRef.current.webkitRequestFullscreen();
    } else if (videoRef.current.msRequestFullscreen) { 
      // IE11
      videoRef.current.msRequestFullscreen();
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <video
        ref={videoRef}
        width="640"
        height="360"
        controls={false}
        style={{ borderRadius: "8px", border: "2px solid #333" }}
      >
        <source
          src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      <div style={{ marginTop: "10px" }}>
        <button onClick={handlePlay}>▶ Play</button>
        <button onClick={handlePause}>⏸ Pause</button>
        <button onClick={handleRewind}>⏪ Rewind 5s</button>
        <button onClick={handleForward}>⏩ Forward 5s</button>
        <button onClick={handleFullscreen}>⛶ Fullscreen</button>
      </div>
    </div>
  );
}
