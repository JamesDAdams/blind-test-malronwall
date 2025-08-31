import React, { useCallback, useEffect, useState, Component } from "react";
import { ArrowLeft, Play, Pause, Square, Users, X, Settings, Copy, ThumbsUp, ThumbsDown, RefreshCw } from "lucide-react";
import { useGame } from "../contexts/GameContext";
import { PlayerList } from "../components/PlayerList";
import { VideoPlayer } from "../components/VideoPlayer";
import { Buzzer } from "../components/Buzzer";
import { extractYouTubeId } from "../utils/roomUtils";
import { SettingsModal } from "../components/SettingsModal";
import { CopyButton } from "../components/CopyButton";
import { useThemedComponent } from "../hooks/useThemedComponent";
import { useTheme, themes } from "../contexts/ThemeContext";
import { LoadVideoModal } from "../components/LoadVideoModal";
interface RoomProps {
  roomData: any;
  onExit: () => void;
}
export const Room: React.FC<RoomProps> = ({
  roomData,
  onExit
}) => {
  const {
    theme
  } = useTheme();
  const currentTheme = themes[theme];
  const {
    getClassName,
    getSecondaryClassName,
    getButtonClassName,
    getIconSecondaryClassName,
    getTertiaryClassName
  } = useThemedComponent();
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [adminPaused, setAdminPaused] = useState(false);
  const [showCopiedNotification, setShowCopiedNotification] = useState(false);
  const [showLoadVideoModal, setShowLoadVideoModal] = useState(false);
  const {
    username,
    roomCode,
    isHost,
    videoUrl,
    setVideoUrl,
    players,
    setPlayers,
    currentBuzzer,
    isVideoPlaying,
    setIsVideoPlaying,
    playVideo,
    pauseVideo,
    stopVideo,
    buzzerState,
    buzzerPressed,
    resetBuzzer,
    addPoint,
    buzzerHistory,
    validateBuzzer,
    clearBuzzerHistory
  } = useGame();
  const [inputUrl, setInputUrl] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [showPlayerList, setShowPlayerList] = useState(false);
  useEffect(() => {
    if (isHost && players.length === 1) {
      const demoPlayers = [{
        username: "Alice",
        isHost: false,
        status: "waiting"
      }, {
        username: "Bob",
        isHost: false,
        status: "waiting"
      }, {
        username: "Charlie",
        isHost: false,
        status: "waiting"
      }];
      setPlayers([...players, ...demoPlayers]);
      const defaultVideo = "https://www.youtube.com/watch?v=ced6f5yjHjI";
      const id = extractYouTubeId(defaultVideo);
      if (id) {
        setVideoUrl(defaultVideo);
        setVideoId(id);
        setIsVideoPlaying(false);
      }
    }
  }, [isHost, players.length, setPlayers]);
  useEffect(() => {
    if (!isHost && !videoId) {
      const defaultVideo = "https://www.youtube.com/watch?v=ced6f5yjHjI";
      const id = extractYouTubeId(defaultVideo);
      if (id) {
        setVideoUrl(defaultVideo);
        setVideoId(id);
        setIsVideoPlaying(false);
      }
    }
  }, [isHost, videoId]);
  const handleLoadVideo = () => {
    if (!inputUrl) return;
    const id = extractYouTubeId(inputUrl);
    if (id) {
      setVideoUrl(inputUrl);
      setVideoId(id);
      setIsVideoPlaying(true);
    }
  };
  const handleBuzzerClick = () => {
    if (buzzerState === "ready" && isVideoPlaying) {
      buzzerPressed(username);
    } else if (buzzerState === "pressed" && currentBuzzer === username) {
      resetBuzzer();
      setIsVideoPlaying(true);
    }
  };
  const handleCopyCode = async () => {
    try {
      const url = `${window.location.origin}/room/${roomCode}`;
      await navigator.clipboard.writeText(url);
      setShowCopiedNotification(true);
      setTimeout(() => setShowCopiedNotification(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };
  const handlePlayVideo = () => {
    playVideo();
    setIsVideoPlaying(true);
    setAdminPaused(false);
  };
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleBuzzerClick();
      }
    };
    window.addEventListener("keypress", handleKeyPress);
    return () => window.removeEventListener("keypress", handleKeyPress);
  }, [handleBuzzerClick]);
  const handleUrlKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleLoadVideo();
    }
  };
  const handlePauseVideo = () => {
    pauseVideo();
    setIsVideoPlaying(false);
    setAdminPaused(true);
  };
  const handleStopVideo = () => {
    stopVideo();
    setIsVideoPlaying(false);
    setAdminPaused(false);
  };
  return <div className={getClassName("flex flex-col min-h-screen p-4")}>
      <header className="flex md:hidden justify-between items-center mb-6">
        <button onClick={onExit} className={`flex items-center ${currentTheme.textAccent} hover:opacity-80 transition-colors`}>
          <ArrowLeft className="h-5 w-5 mr-1" />
          <span>Quitter</span>
        </button>
        <CopyButton textToCopy={`${window.location.origin}/room/${roomCode}`} displayText={roomCode} />
        <div className="flex items-center gap-3">
          <button onClick={() => setShowPlayerList(!showPlayerList)} className={getSecondaryClassName("text-gray-400 hover:text-white")}>
            <Users className="h-5 w-5" />
          </button>
          <button onClick={() => setShowSettingsModal(true)} className={getSecondaryClassName("text-gray-400 hover:text-white")}>
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </header>
      <header className="hidden md:flex justify-between items-center mb-6">
        <button onClick={onExit} className={`flex items-center ${currentTheme.textAccent} hover:opacity-80 transition-colors`}>
          <ArrowLeft className="h-5 w-5 mr-1" />
          <span>Quitter</span>
        </button>
        <div className="flex items-center">
          <span className="text-gray-300 mr-2">Code partie:</span>
          <CopyButton textToCopy={`${window.location.origin}/room/${roomCode}`} displayText={roomCode} />
        </div>
        <button onClick={() => setShowSettingsModal(true)} className={getSecondaryClassName("text-gray-400 hover:text-white")}>
          <Settings className="h-5 w-5" />
        </button>
      </header>
      <div className="flex flex-1 flex-col md:flex-row gap-4 min-h-0">
        <div className="flex-1 flex flex-col">
          {isHost && <div className="hidden md:block mb-6">
              <div className={getSecondaryClassName("rounded-lg p-4 shadow-lg")}>
                <h2 className={`text-lg font-medium mb-3 ${currentTheme.text}`}>
                  Charger une vidéo
                </h2>
                <div className="flex">
                  <input type="text" value={inputUrl} onChange={e => setInputUrl(e.target.value)} onKeyDown={handleUrlKeyDown} placeholder="URL YouTube" className={getTertiaryClassName("flex-1 px-4 py-2 rounded-l-lg text-inherit border border-gray-200 focus:outline-none") + ` ${currentTheme.focus}`} />
                  <button onClick={handleLoadVideo} className={getButtonClassName("px-4 py-2 text-white font-medium rounded-r-lg")}>
                    Charger
                  </button>
                </div>
              </div>
            </div>}
          {videoId && <div className="mb-6">
              <VideoPlayer videoId={videoId} isPlaying={isVideoPlaying} />
              {isHost && <>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-2">
                      <button onClick={handlePlayVideo} className="p-2 bg-green-600 hover:bg-green-700 rounded-lg" title="Play">
                        <Play className="h-5 w-5" />
                      </button>
                      <button onClick={handlePauseVideo} className="p-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg" title="Pause">
                        <Pause className="h-5 w-5" />
                      </button>
                      <button onClick={handleStopVideo} className="p-2 bg-red-600 hover:bg-red-700 rounded-lg" title="Stop">
                        <Square className="h-5 w-5" />
                      </button>
                    </div>
                    <button onClick={() => setShowLoadVideoModal(true)} className={`md:hidden p-2 rounded-lg ${getButtonClassName()}`} title="Charger une vidéo">
                      <RefreshCw className="h-5 w-5" />
                    </button>
                  </div>
                </>}
            </div>}
          <div className="flex justify-center">
            {!videoId && !isHost ? <p className={`text-xl font-bold ${currentTheme.textAccent}`}>
                En attente du choix vidéo...
              </p> : videoId && <Buzzer state={buzzerState} onClick={handleBuzzerClick} isMine={currentBuzzer === username} disabled={!isVideoPlaying && currentBuzzer !== username} />}
          </div>
          <div className="mt-4 flex flex-col h-[calc(30vh)]">
            {currentBuzzer && !buzzerHistory.some(b => b.username === currentBuzzer) && <div className="text-center mb-2">
                  <p className="text-lg">
                    <span className="font-bold text-green-400">
                      {currentBuzzer}
                    </span>
                    <span className="text-gray-300"> a buzzé !</span>
                  </p>
                </div>}
            {adminPaused && <div className="text-center mb-2">
                <p className="text-lg text-red-400">Admin a mis pause</p>
              </div>}
            <div className="flex-1 overflow-y-auto">
              <div className="space-y-4">
                {buzzerHistory.map((buzz, index) => <div key={buzz.timestamp} className="text-center">
                    <p className="text-lg">
                      <span className="font-bold text-green-400">
                        {buzz.username}
                      </span>
                      <span className="text-gray-300"> a buzzé !</span>
                    </p>
                    {isHost && buzz.validated === undefined && <div className="flex justify-center gap-4 mt-2">
                        <button onClick={() => validateBuzzer(buzz.username, true)} className="flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg">
                          <ThumbsUp className="h-5 w-5 mr-2" />
                          Correct
                        </button>
                        <button onClick={() => validateBuzzer(buzz.username, false)} className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg">
                          <ThumbsDown className="h-5 w-5 mr-2" />
                          Incorrect
                        </button>
                      </div>}
                  </div>)}
              </div>
            </div>
            {buzzerHistory.length > 0 && isHost && <div className="mt-2">
                <button onClick={clearBuzzerHistory} className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white">
                  Effacer l'historique
                </button>
              </div>}
          </div>
        </div>
        <div className="hidden md:flex flex-col w-64 bg-gray-800 rounded-lg overflow-hidden">
          <div className="flex items-center justify-between p-4">
            <h2 className={`text-lg font-medium ${currentTheme.text} flex items-center`}>
              <Users className={`h-5 w-5 mr-2 ${currentTheme.accent}`} />
              <span>Joueurs ({players.length})</span>
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <PlayerList players={players} currentUser={username} currentBuzzer={currentBuzzer} />
          </div>
        </div>
      </div>
      {showSettingsModal && <SettingsModal onClose={() => setShowSettingsModal(false)} />}
      {showPlayerList && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 md:hidden">
          <div className="bg-gray-800 rounded-lg w-full max-w-sm overflow-hidden">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
              <h2 className="text-lg font-medium text-white">
                Joueurs ({players.length})
              </h2>
              <button onClick={() => setShowPlayerList(false)} className="text-gray-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4">
              <PlayerList players={players} currentUser={username} currentBuzzer={currentBuzzer} />
            </div>
          </div>
        </div>}
      {showLoadVideoModal && <LoadVideoModal onClose={() => setShowLoadVideoModal(false)} onSubmit={handleLoadVideo} inputUrl={inputUrl} setInputUrl={setInputUrl} />}
    </div>;
};