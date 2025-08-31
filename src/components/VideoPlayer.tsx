import React, { useEffect, useRef, createElement } from "react";
import { useGame } from "../contexts/GameContext";
interface VideoPlayerProps {
  videoId: string;
  isPlaying: boolean;
}
declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}
export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoId,
  isPlaying
}) => {
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    isHost
  } = useGame();
  const initializePlayer = () => {
    if (!containerRef.current) return;
    try {
      playerRef.current = new window.YT.Player(containerRef.current, {
        height: "200",
        width: "100%",
        videoId: videoId,
        playerVars: {
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          showinfo: 0,
          modestbranding: 1,
          playsinline: 1,
          enablejsapi: 1,
          iv_load_policy: 3,
          origin: window.location.origin,
          cc_load_policy: 0,
          autohide: 1,
          loop: 0,
          playlist: videoId
        },
        events: {
          onReady: (event: any) => {
            if (isHost) {
              (window as any).player = event.target;
            }
            event.target.pauseVideo();
            event.target.getIframe().style.pointerEvents = "none";
          },
          onStateChange: (event: any) => {
            if (!isHost && event.data === window.YT.PlayerState.PLAYING) {
              event.target.pauseVideo();
            }
          }
        }
      });
    } catch (error) {
      console.error("Error initializing YouTube player:", error);
    }
  };
  useEffect(() => {
    if (window.YT) {
      initializePlayer();
      return;
    }
    const loadYouTubeAPI = () => {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      } else {
        document.head.appendChild(tag);
      }
    };
    window.onYouTubeIframeAPIReady = initializePlayer;
    loadYouTubeAPI();
    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (error) {
          console.error("Error destroying YouTube player:", error);
        }
      }
    };
  }, [videoId]);
  useEffect(() => {
    if (!playerRef.current?.playVideo) return;
    try {
      if (isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch (error) {
      console.error("Error controlling YouTube player:", error);
    }
  }, [isPlaying]);
  return <div className="bg-black rounded-lg overflow-hidden relative">
      <div ref={containerRef} className="aspect-video w-full max-w-md mx-auto" />
      <div className="absolute inset-0 bg-transparent" style={{
      pointerEvents: "all",
      cursor: "not-allowed"
    }} />
    </div>;
};