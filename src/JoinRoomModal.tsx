import React, { Component } from "react";
// ... imports existants
export const JoinRoomModal: React.FC<JoinRoomModalProps> = ({
  onClose,
  onJoin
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
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={getSecondaryClassName("rounded-lg p-6 max-w-sm w-full shadow-lg")}>
        <div className="flex justify-between items-center mb-4">
          <h2 className={`text-xl font-bold ${currentTheme.text}`}>
            Rejoindre une partie
          </h2>
          <button onClick={onClose} className={`${currentTheme.iconSecondary} hover:${currentTheme.text}`}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className={`block ${currentTheme.textSecondary} mb-2 text-sm font-medium`}>
              Code partie :
            </label>
            <div className="relative">
              <input type="text" value={roomCode} onChange={handleChange} onKeyDown={handleKeyDown} className={getTertiaryClassName(`w-full px-4 py-3 rounded-lg border ${currentTheme.text} focus:outline-none pr-10`) + ` ${currentTheme.focus}`} placeholder="XXX-XXX" maxLength={7} />
              {roomCode && <button type="button" onClick={clearCode} className={`absolute right-3 top-1/2 -translate-y-1/2 ${currentTheme.iconSecondary} hover:${currentTheme.text}`}>
                  <XCircle className="h-5 w-5" />
                </button>}
            </div>
            {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
          </div>
          <button type="submit" className={getButtonClassName("w-full px-4 py-3 rounded-lg text-white font-medium")}>
            Rejoindre
          </button>
        </form>
      </div>
    </div>;
};