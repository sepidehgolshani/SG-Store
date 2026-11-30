import React, { useState, useEffect, useRef } from "react"; // Import necessary React hooks
import { motion } from "framer-motion"; // Import motion component for animations
import videoSrc from "../../assets/videos/ipad.mp4"; // Import the video source file
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; // Import FontAwesome icon component
import { faPause, faPlay } from "@fortawesome/free-solid-svg-icons"; // Import specific icons

const VideoComponent = () => {
  const [scale, setScale] = useState(1); // Initialize the state 'scale' to control video scaling, default to 1
  const [isPlaying, setIsPlaying] = useState(true); // Track the play/pause state of the video
  const videoContainerRef = useRef(null); // Reference to the video container for position calculations
  const videoRef = useRef(null); // Reference to the video element itself for play/pause control

  useEffect(() => {
    // useEffect hook runs when the component mounts to set up the scroll listener
    const handleScroll = () => {
      if (videoContainerRef.current) {
        const containerRect = videoContainerRef.current.getBoundingClientRect(); // Get the position and size of the container
        const factor = Math.min(
          // Calculate how much of the container is visible on the screen (0 = none, 1 = fully visible)
          Math.max(
            (window.innerHeight - containerRect.top) / window.innerHeight,
            0
          ), // Ensure factor is between 0 and 1
          1
        );
        const newScale = 1 - factor * 0.1; // Scale the video from 1 to 0.9 as the user scrolls
        setScale(newScale); // Update the scale state with the new value
      }
    };

    window.addEventListener("scroll", handleScroll); // Add the scroll event listener
    handleScroll(); // Immediately invoke handleScroll to adjust the initial scale
    return () => window.removeEventListener("scroll", handleScroll); // Clean up the event listener on component unmount
  }, []); // Empty dependency array ensures this effect runs once when the component mounts

  // Function to toggle between play and pause on the video
  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause(); // Pause the video if it's playing
      } else {
        videoRef.current.play(); // Play the video if it's paused
      }
      setIsPlaying(!isPlaying); // Toggle the play/pause state
    }
  };

  return (
    <div ref={videoContainerRef} className="video-container">
      {" "}
      {/* Wrap the video element in a container for positioning */}
      <motion.video
        ref={videoRef} // Link the video element with the videoRef for control
        src={videoSrc} // Set the video source
        autoPlay // Auto play the video when loaded
        loop // Loop the video continuously
        muted // Mute the video by default
        className="video-element" // Apply custom CSS styling to the video element
        animate={{ scale }} // Animate the scale property of the video
        transition={{ duration: 0.02, ease: "easeOut" }} // Smooth transition for scale changes
      />
      {/* Play/Pause Button */}
      <button onClick={togglePlayPause} className="play-pause-button">

        {/* Button to toggle play/pause */}
        <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
      </button>
    </div>
  );
};

export default VideoComponent; // Export the component to use it elsewhere
