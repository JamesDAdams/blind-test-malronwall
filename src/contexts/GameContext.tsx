import React, { useEffect, useState, useRef, createContext, useContext } from "react";
import { generateRoomCode } from "../utils/roomUtils";
interface BuzzerHistory {
  username: string;
  timestamp: number;
  validated?: boolean;
}
interface GameContextType {
  username: string;
  setUsername: (name: string) => void;
  isHost: boolean;
  setIsHost: (isHost: boolean) => void;
  roomCode: string;
  setRoomCode: (code: string) => void;
  players: Player[];
  setPlayers: (players: Player[]) => void;
  videoUrl: string;
  setVideoUrl: (url: string) => void;
  buzzerState: BuzzerState;
  setBuzzerState: (state: BuzzerState) => void;
  buzzerPressed: (username: string) => void;
  resetBuzzer: () => void;
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  isVideoPlaying: boolean;
  setIsVideoPlaying: (isPlaying: boolean) => void;
  currentBuzzer: string | null;
  setCurrentBuzzer: (username: string | null) => void;
  scores: Record<string, number>;
  addPoint: (username: string) => void;
  removePoint: (username: string) => void;
  setPoints: (username: string, points: number) => void;
  buzzerHistory: BuzzerHistory[];
  clearBuzzerHistory: () => void;
  validateBuzzer: (username: string, isCorrect: boolean) => void;
  removePlayer: (username: string) => void;
}
export interface Player {
  username: string;
  isHost: boolean;
  status: "waiting" | "buzzed" | "disabled";
  score: number;
}
export type BuzzerState = "ready" | "pressed" | "disabled";
const GameContext = createContext<GameContextType>({
  username: "",
  setUsername: () => {},
  isHost: false,
  setIsHost: () => {},
  roomCode: "",
  setRoomCode: () => {},
  players: [],
  setPlayers: () => {},
  videoUrl: "",
  setVideoUrl: () => {},
  buzzerState: "ready",
  setBuzzerState: () => {},
  buzzerPressed: () => {},
  resetBuzzer: () => {},
  playVideo: () => {},
  pauseVideo: () => {},
  stopVideo: () => {},
  isVideoPlaying: false,
  setIsVideoPlaying: () => {},
  currentBuzzer: null,
  setCurrentBuzzer: () => {},
  scores: {},
  addPoint: () => {},
  removePoint: () => {},
  setPoints: () => {},
  buzzerHistory: [],
  clearBuzzerHistory: () => {},
  validateBuzzer: () => {},
  removePlayer: () => {}
});
export const GameProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [username, setUsername] = useState("");
  const [isHost, setIsHost] = useState(false);
  const [roomCode, setRoomCode] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [videoUrl, setVideoUrl] = useState("");
  const [buzzerState, setBuzzerState] = useState<BuzzerState>("ready");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentBuzzer, setCurrentBuzzer] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [buzzerHistory, setBuzzerHistory] = useState<BuzzerHistory[]>([]);
  const playerRef = useRef<any>(null);
  useEffect(() => {
    if (roomCode) {
      console.log(`Connected to room: ${roomCode}`);
      return () => {
        console.log(`Disconnected from room: ${roomCode}`);
      };
    }
  }, [roomCode]);
  const validateBuzzer = (username: string, isCorrect: boolean) => {
    setBuzzerHistory(prev => prev.filter(buzz => buzz.username !== username));
    if (isCorrect) {
      addPoint(username);
    }
  };
  const clearBuzzerHistory = () => {
    setBuzzerHistory([]);
    resetBuzzer();
  };
  const buzzerPressed = (username: string) => {
    if (buzzerState === "ready" && isVideoPlaying) {
      setCurrentBuzzer(username);
      setBuzzerState("pressed");
      setIsVideoPlaying(false);
      setBuzzerHistory(prev => {
        if (prev.some(b => b.username === username)) {
          return prev;
        }
        return [{
          username,
          timestamp: Date.now(),
          validated: undefined
        }, ...prev];
      });
      setPlayers(players.map(player => ({
        ...player,
        status: player.username === username ? "buzzed" : "disabled"
      })));
    }
  };
  const resetBuzzer = () => {
    setBuzzerState("ready");
    setCurrentBuzzer(null);
    setPlayers(players.map(player => ({
      ...player,
      status: "waiting"
    })));
  };
  const playVideo = () => {
    const player = (window as any).player;
    if (player?.playVideo) {
      player.playVideo();
      setIsVideoPlaying(true);
      resetBuzzer();
    }
  };
  const pauseVideo = () => {
    const player = (window as any).player;
    if (player?.pauseVideo) {
      player.pauseVideo();
      setIsVideoPlaying(false);
      setPlayers(players.map(player => ({
        ...player,
        status: "disabled"
      })));
    }
  };
  const stopVideo = () => {
    const player = (window as any).player;
    if (player?.stopVideo && player?.seekTo) {
      player.seekTo(0, true);
      player.stopVideo();
      setIsVideoPlaying(false);
      resetBuzzer();
    }
  };
  const addPoint = (username: string) => {
    setScores(prev => ({
      ...prev,
      [username]: (prev[username] || 0) + 1
    }));
  };
  const removePoint = (username: string) => {
    setScores(prev => ({
      ...prev,
      [username]: Math.max(0, (prev[username] || 0) - 1)
    }));
  };
  const setPoints = (username: string, points: number) => {
    setScores(prev => ({
      ...prev,
      [username]: Math.max(0, points)
    }));
  };
  const removePlayer = (username: string) => {
    setPlayers(currentPlayers => currentPlayers.filter(player => player.username !== username));
    setScores(currentScores => {
      const {
        [username]: _,
        ...remainingScores
      } = currentScores;
      return remainingScores;
    });
  };
  return <GameContext.Provider value={{
    username,
    setUsername,
    isHost,
    setIsHost,
    roomCode,
    setRoomCode,
    players,
    setPlayers,
    videoUrl,
    setVideoUrl,
    buzzerState,
    setBuzzerState,
    buzzerPressed,
    resetBuzzer,
    playVideo,
    pauseVideo,
    stopVideo,
    isVideoPlaying,
    setIsVideoPlaying,
    currentBuzzer,
    setCurrentBuzzer,
    scores,
    addPoint,
    removePoint,
    setPoints,
    buzzerHistory,
    clearBuzzerHistory,
    validateBuzzer,
    removePlayer
  }}>
      {children}
    </GameContext.Provider>;
};
export const useGame = () => useContext(GameContext);