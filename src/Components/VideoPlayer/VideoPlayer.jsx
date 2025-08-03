import React, { useRef } from 'react';
import './VideoPlayer.css';
import video from '../../assets/Video.mp4';

const VideoPlayer = ({ playState, setPlayState }) => {
  const playerRef = useRef(null);
  const videoRef = useRef(null);

  const closePlayer = (e) => {
    // Close the video player only if the clicked area is not the video
    if (e.target === playerRef.current) {
      setPlayState(false);
    }
  };

  const togglePlayPause = (e) => {
    // Prevent the event from bubbling up to the parent div
    e.stopPropagation();

    // Toggle play/pause
    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  return (
    <div
      className={`video-player ${playState ? '' : 'hide'}`}
      ref={playerRef}
      onClick={closePlayer}
    >
      <video
        src={video}
        ref={videoRef}
        autoPlay
        muted
        controls
        onClick={togglePlayPause}
      ></video>
    </div>
  );
};

export default VideoPlayer;
