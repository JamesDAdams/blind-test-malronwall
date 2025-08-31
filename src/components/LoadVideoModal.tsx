import React, { Component } from "react";
import { X } from "lucide-react";
import { useThemedComponent } from "../hooks/useThemedComponent";
import { useTheme, themes } from "../contexts/ThemeContext";
interface LoadVideoModalProps {
  onClose: () => void;
  onSubmit: (url: string) => void;
  inputUrl: string;
  setInputUrl: (url: string) => void;
}
export const LoadVideoModal: React.FC<LoadVideoModalProps> = ({
  onClose,
  onSubmit,
  inputUrl,
  setInputUrl
}) => {
  const {
    getSecondaryClassName,
    getButtonClassName,
    getTertiaryClassName
  } = useThemedComponent();
  const {
    theme
  } = useTheme();
  const currentTheme = themes[theme];
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(inputUrl);
    onClose();
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit(e);
    }
  };
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={getSecondaryClassName("rounded-lg w-full max-w-sm overflow-hidden")}>
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
          <h2 className={`text-lg font-medium ${currentTheme.text}`}>
            Charger une vidéo
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4">
          <input type="text" value={inputUrl} onChange={e => setInputUrl(e.target.value)} onKeyDown={handleKeyDown} placeholder="URL YouTube" className={getTertiaryClassName("w-full px-4 py-3 rounded-lg text-inherit border border-gray-600 focus:outline-none mb-4") + ` ${currentTheme.focus}`} />
          <button type="submit" className={getButtonClassName("w-full px-4 py-3 rounded-lg text-white font-medium")}>
            Charger
          </button>
        </form>
      </div>
    </div>;
};