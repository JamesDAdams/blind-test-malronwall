import React, { useState, Component } from "react";
import { User, Crown } from "lucide-react";
import { Player, useGame } from "../contexts/GameContext";
import { PlayerModal } from "./PlayerModal";
import { useTheme, themes } from "../contexts/ThemeContext";
import { useThemedComponent } from "../hooks/useThemedComponent";
interface PlayerListProps {
  players: Player[];
  currentUser: string;
  currentBuzzer: string | null;
}
export const PlayerList: React.FC<PlayerListProps> = ({
  players,
  currentUser,
  currentBuzzer
}) => {
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const {
    scores,
    isHost,
    removePlayer
  } = useGame();
  const {
    theme
  } = useTheme();
  const currentTheme = themes[theme];
  const {
    getSecondaryClassName
  } = useThemedComponent();
  const sortedPlayers = [...players].sort((a, b) => {
    if (a.username === currentUser) return -1;
    if (b.username === currentUser) return 1;
    return (scores[b.username] || 0) - (scores[a.username] || 0);
  });
  const ranks = sortedPlayers.reduce<Record<string, number>>((acc, player, i) => {
    if (i === 0 || player.username === currentUser) {
      acc[player.username] = 1;
    } else {
      const prevScore = scores[sortedPlayers[i - 1].username] || 0;
      const currentScore = scores[player.username] || 0;
      acc[player.username] = currentScore === prevScore ? acc[sortedPlayers[i - 1].username] : i + 1;
    }
    return acc;
  }, {});
  return <>
      <ul className="space-y-2 h-full">
        {sortedPlayers.map(player => <li key={player.username} onClick={() => isHost && player.username !== currentUser && setSelectedPlayer(player.username)} className={`
              flex items-center justify-between px-3 py-2 rounded-lg
              ${theme === "light" ? "bg-gray-100" : "bg-gray-700"}
              ${theme === "light" ? "text-gray-900" : "text-gray-300"}
              ${isHost && player.username !== currentUser ? "cursor-pointer hover:bg-opacity-80" : ""}
            `}>
            <div className="flex items-center">
              <span className={`text-sm ${theme === "light" ? "text-gray-500" : "text-gray-400"} mr-2`}>
                {ranks[player.username]}.
              </span>
              {player.isHost ? <Crown className="h-4 w-4 mr-2 text-yellow-400" /> : <User className={`h-4 w-4 mr-2 ${currentTheme.iconSecondary}`} />}
              <span>
                {player.username}
                {player.username === currentUser && " (vous)"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
                ({scores[player.username] || 0})
              </span>
              <div className={`h-2 w-2 rounded-full ${player.username === currentBuzzer ? "bg-green-400" : currentBuzzer ? "bg-yellow-400" : theme === "light" ? "bg-gray-300" : "bg-gray-400"}`} />
            </div>
          </li>)}
      </ul>
      {selectedPlayer && <PlayerModal username={selectedPlayer} score={scores[selectedPlayer] || 0} onClose={() => setSelectedPlayer(null)} onKick={() => {
      removePlayer(selectedPlayer);
      setSelectedPlayer(null);
    }} />}
    </>;
};