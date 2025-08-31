import React, { useState, Component } from "react";
import { MusicIcon, UsersIcon, Settings } from "lucide-react";
import { useGame } from "../contexts/GameContext";
import { generateRoomCode } from "../utils/roomUtils";
import { JoinRoomModal } from "../components/JoinRoomModal";
import { SettingsModal } from "../components/SettingsModal";
import { useThemedComponent } from "../hooks/useThemedComponent";
import { useTheme, themes } from "../contexts/ThemeContext";
interface HomeProps {
  onRoomJoin: (data: any) => void;
  onRoomCreate: (data: any) => void;
}
export const Home: React.FC<HomeProps> = ({
  onRoomJoin,
  onRoomCreate
}) => {
  const {
    theme
  } = useTheme();
  const currentTheme = themes[theme];
  const {
    getButtonClassName,
    getSecondaryClassName,
    getTertiaryClassName,
    getIconClassName
  } = useThemedComponent();
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const {
    username,
    setUsername,
    setIsHost,
    setRoomCode,
    setPlayers
  } = useGame();
  const [error, setError] = useState("");
  const handleCreateRoom = () => {
    if (!username.trim()) {
      setError("Veuillez entrer un pseudo");
      return;
    }
    setError("");
    const code = generateRoomCode();
    setRoomCode(code);
    setIsHost(true);
    setPlayers([{
      username,
      isHost: true,
      status: "waiting"
    }]);
    onRoomCreate({
      roomCode: code,
      isHost: true
    });
  };
  const handleJoinRoom = (code: string) => {
    if (!username.trim()) {
      setError("Veuillez entrer un pseudo");
      return;
    }
    if (!code) {
      return;
    }
    setError("");
    setRoomCode(code);
    setIsHost(false);
    setPlayers(prev => [...prev, {
      username,
      isHost: false,
      status: "waiting"
    }]);
    onRoomJoin({
      roomCode: code,
      isHost: false
    });
  };
  return <div className={`flex flex-col items-center justify-center h-[100dvh] h-[100vh] ${theme === "light" ? "bg-gradient-to-b from-gray-100 to-white" : "bg-gradient-to-b from-gray-900 to-gray-800"}`}>
      <div className="w-full max-w-md relative px-4">
        <button onClick={() => setShowSettingsModal(true)} className={getIconClassName("absolute top-0 right-4 p-1 transition-colors")} aria-label="Paramètres">
          <Settings className="h-5 w-5" />
        </button>
        <div className="text-center mb-4">
          <div className="flex justify-center mb-2">
            <MusicIcon className={`h-10 w-10 ${currentTheme.accent}`} />
          </div>
          <h1 className={`text-2xl font-bold ${currentTheme.text} mb-1`}>
            Blind Test
          </h1>
          <p className={`${currentTheme.textSecondary} text-xs`}>
            Qui reconnaitra la chanson en premier ?
          </p>
        </div>
        <div className={getSecondaryClassName("rounded-lg p-3 shadow-lg")}>
          <div className="mb-3">
            <label className="block text-gray-300 mb-1 text-xs font-medium" htmlFor="username">
              Pseudo
            </label>
            <input id="username" type="text" value={username} onChange={e => setUsername(e.target.value)} className={getTertiaryClassName(`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${theme === "light" ? "text-gray-900 border-gray-200 placeholder-gray-500" : "text-white border-gray-600 placeholder-gray-400"}`) + ` ${currentTheme.focus}`} placeholder="Entrez votre pseudo" />
            {error && <p className="text-red-500 mt-1 text-xs">{error}</p>}
          </div>
          <div className="grid grid-cols-1 gap-2">
            <button onClick={handleCreateRoom} className={getButtonClassName("flex items-center justify-center px-3 py-2 rounded-lg text-white text-sm font-medium")}>
              <UsersIcon className="mr-2 h-4 w-4" />
              Créer une room
            </button>
            <button onClick={() => setShowJoinModal(true)} className={getTertiaryClassName(`flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium hover:bg-opacity-90 ${theme === "light" ? "text-gray-900" : "text-white"}`)}>
              Rejoindre une room
            </button>
          </div>
        </div>
      </div>
      {showJoinModal && <JoinRoomModal onClose={() => setShowJoinModal(false)} onJoin={handleJoinRoom} />}
      {showSettingsModal && <SettingsModal onClose={() => setShowSettingsModal(false)} />}
    </div>;
};