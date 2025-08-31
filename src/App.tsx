import React, { useEffect, useState } from "react";
import { Home } from "./pages/Home";
import { Room } from "./pages/Room";
import { GameProvider } from "./contexts/GameContext";
import { ThemeProvider, useTheme, themes } from "./contexts/ThemeContext";
import { JoinRoomModal } from "./components/JoinRoomModal";
export function App() {
  const {
    theme
  } = useTheme();
  const currentTheme = themes[theme];
  const [currentPage, setCurrentPage] = useState("home");
  const [roomData, setRoomData] = useState(null);
  const [showJoinWithUsername, setShowJoinWithUsername] = useState(false);
  const [inviteCode, setInviteCode] = useState<string | null>(null);
  useEffect(() => {
    const path = window.location.pathname;
    const match = path.match(/\/room\/([A-Z0-9]{3}-[A-Z0-9]{3})/);
    if (match) {
      setInviteCode(match[1]);
      setShowJoinWithUsername(true);
      setCurrentPage("room");
    }
  }, []);
  const navigateToRoom = data => {
    setRoomData(data);
    setCurrentPage("room");
    window.history.pushState({}, "", `/room/${data.roomCode}`);
  };
  const navigateToHome = () => {
    setCurrentPage("home");
    window.history.pushState({}, "", "/");
  };
  const handleJoinWithUsername = (username: string) => {
    if (inviteCode) {
      setRoomData({
        roomCode: inviteCode,
        isHost: false
      });
      setShowJoinWithUsername(false);
    }
  };
  return <ThemeProvider>
      <GameProvider>
        <div className={`w-full min-h-screen ${theme === "light" ? "bg-gray-50" : "bg-gray-900"} ${currentTheme.text}`}>
          {currentPage === "home" && <Home onRoomJoin={navigateToRoom} onRoomCreate={navigateToRoom} />}
          {currentPage === "room" && <Room roomData={roomData} onExit={navigateToHome} />}
          {showJoinWithUsername && inviteCode && <JoinRoomModal onClose={() => {
          setShowJoinWithUsername(false);
          navigateToHome();
        }} onJoin={handleJoinWithUsername} mode="username" roomCode={inviteCode} />}
        </div>
      </GameProvider>
    </ThemeProvider>;
}