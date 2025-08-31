import React, { useState, Component } from "react";
import { X, Minus, Plus, UserX } from "lucide-react";
import { useGame } from "../contexts/GameContext";
import { useThemedComponent } from "../hooks/useThemedComponent";
import { useTheme, themes } from "../contexts/ThemeContext";
export const PlayerModal: React.FC<PlayerModalProps> = ({
  username,
  score,
  onClose,
  onKick
}) => {
  const {
    setPoints
  } = useGame();
  const [currentScore, setCurrentScore] = useState(score);
  const {
    getSecondaryClassName,
    getButtonClassName,
    getDangerClassName
  } = useThemedComponent();
  const {
    theme
  } = useTheme();
  const currentTheme = themes[theme];
  const handleScoreChange = (delta: number) => {
    const newScore = Math.max(0, currentScore + delta);
    setCurrentScore(newScore);
    setPoints(username, newScore);
  };
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={getSecondaryClassName("rounded-lg p-6 max-w-sm w-full shadow-lg")}>
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-xl font-bold ${currentTheme.text}`}>
            {username}
          </h2>
          <button onClick={onClose} className={`${currentTheme.iconSecondary} hover:${currentTheme.text}`}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className={currentTheme.textSecondary}>Score:</span>
            <div className="flex items-center gap-3">
              <button onClick={() => handleScoreChange(-1)} className={getSecondaryClassName("p-2 hover:bg-opacity-90 rounded-lg")}>
                <Minus className={`h-4 w-4 ${currentTheme.textSecondary}`} />
              </button>
              <span className={`text-xl font-bold ${currentTheme.text} min-w-[2ch] text-center`}>
                {currentScore}
              </span>
              <button onClick={() => handleScoreChange(1)} className={getSecondaryClassName("p-2 hover:bg-opacity-90 rounded-lg")}>
                <Plus className={`h-4 w-4 ${currentTheme.textSecondary}`} />
              </button>
            </div>
          </div>
          {onKick && <button onClick={onKick} className={getDangerClassName("w-full flex items-center justify-center px-4 py-2 rounded-lg text-white")}>
              <UserX className="h-5 w-5 mr-2" />
              Éjecter le joueur
            </button>}
        </div>
      </div>
    </div>;
};