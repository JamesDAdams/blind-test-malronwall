import React, { useState, Component } from "react";
import { X, XCircle } from "lucide-react";
import { useThemedComponent } from "../hooks/useThemedComponent";
import { useTheme, themes } from "../contexts/ThemeContext";
import { useGame } from "../contexts/GameContext";
interface JoinRoomModalProps {
  onClose: () => void;
  onJoin: (value: string) => void;
  mode?: "code" | "username";
  roomCode?: string;
}
export const JoinRoomModal: React.FC<JoinRoomModalProps> = ({
  onClose,
  onJoin,
  mode = "code",
  roomCode
}) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const {
    getSecondaryClassName,
    getButtonClassName,
    getTertiaryClassName,
    getIconClassName
  } = useThemedComponent();
  const {
    theme
  } = useTheme();
  const currentTheme = themes[theme];
  const {
    setUsername,
    setIsHost,
    setRoomCode,
    setPlayers
  } = useGame();
  const formatAndValidateCode = (code: string) => {
    const cleaned = code.replace(/[^A-Z0-9]/g, "");
    const limited = cleaned.slice(0, 6);
    if (limited.length > 3) {
      return `${limited.slice(0, 3)}-${limited.slice(3)}`;
    }
    return limited;
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = mode === "code" ? e.target.value.toUpperCase() : e.target.value;
    setValue(mode === "code" ? formatAndValidateCode(newValue) : newValue);
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };
  const clearValue = () => {
    setValue("");
    setError("");
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) {
      setError(mode === "code" ? "Veuillez entrer un code de partie" : "Veuillez entrer un pseudo");
      return;
    }
    if (mode === "code") {
      const codeRegex = /^[A-Z0-9]{3}-[A-Z0-9]{3}$/;
      if (!codeRegex.test(value)) {
        setError("Format invalide. Utilisez le format XXX-XXX");
        return;
      }
    }
    if (mode === "username") {
      setUsername(value);
      setIsHost(false);
      setRoomCode(roomCode!);
      setPlayers(prev => [...prev, {
        username: value,
        isHost: false,
        status: "waiting"
      }]);
    }
    onJoin(value);
  };
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={getSecondaryClassName("rounded-lg p-6 max-w-sm w-full shadow-lg")}>
        <div className="flex justify-between items-center mb-4">
          <h2 className={`text-xl font-bold ${currentTheme.text}`}>
            {mode === "code" ? "Rejoindre une partie" : "Entrez votre pseudo"}
          </h2>
          <button onClick={onClose} className={`${currentTheme.iconSecondary} hover:${currentTheme.text}`}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className={`block ${currentTheme.textSecondary} mb-2 text-sm font-medium`}>
              {mode === "code" ? "Code partie :" : "Pseudo"}
            </label>
            <div className="relative">
              <input type="text" value={value} onChange={handleChange} onKeyDown={handleKeyDown} className={getTertiaryClassName(`w-full px-4 py-3 rounded-lg border ${currentTheme.text} focus:outline-none pr-10`) + ` ${currentTheme.focus}`} placeholder={mode === "code" ? "XXX-XXX" : "Entrez votre pseudo"} maxLength={mode === "code" ? 7 : undefined} />
              {value && <button type="button" onClick={clearValue} className={`absolute right-3 top-1/2 -translate-y-1/2 ${currentTheme.iconSecondary} hover:${currentTheme.text}`}>
                  <XCircle className="h-5 w-5" />
                </button>}
            </div>
            {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
          </div>
          <button type="submit" className={getButtonClassName("w-full px-4 py-3 rounded-lg text-white font-medium")}>
            {mode === "code" ? "Rejoindre" : "Commencer"}
          </button>
        </form>
      </div>
    </div>;
};