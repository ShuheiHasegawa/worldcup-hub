import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface Player {
  name?: string;
  nameKey?: string;
  position: string;
  club: string;
  number: number;
  age?: number;
  height?: number;
  foot?: string;
}

interface Formation {
  system: string;
  lineup: { number: number; position: string }[];
}

interface FormationViewerProps {
  players: Player[];
  formation: Formation;
  teamName: string;
}

// フォーメーション設定（3-4-2-1）
const formationPositions: Record<string, { x: number; y: number }[]> = {
  "3-4-2-1": [
    // GK
    { x: 50, y: 95 },
    // DF (3人)
    { x: 20, y: 75 }, { x: 50, y: 75 }, { x: 80, y: 75 },
    // MF (4人)
    { x: 10, y: 50 }, { x: 35, y: 50 }, { x: 65, y: 50 }, { x: 90, y: 50 },
    // AMF (2人)
    { x: 30, y: 30 }, { x: 70, y: 30 },
    // FW (1人)
    { x: 50, y: 10 }
  ],
  "4-4-2": [
    // GK
    { x: 50, y: 95 },
    // DF (4人)
    { x: 15, y: 75 }, { x: 40, y: 75 }, { x: 60, y: 75 }, { x: 85, y: 75 },
    // MF (4人)
    { x: 15, y: 50 }, { x: 40, y: 50 }, { x: 60, y: 50 }, { x: 85, y: 50 },
    // FW (2人)
    { x: 35, y: 20 }, { x: 65, y: 20 }
  ],
  "4-3-3": [
    // GK
    { x: 50, y: 95 },
    // DF (4人)
    { x: 15, y: 75 }, { x: 40, y: 75 }, { x: 60, y: 75 }, { x: 85, y: 75 },
    // MF (3人)
    { x: 25, y: 50 }, { x: 50, y: 50 }, { x: 75, y: 50 },
    // FW (3人)
    { x: 20, y: 15 }, { x: 50, y: 15 }, { x: 80, y: 15 }
  ]
};

const FormationViewer = ({ players, formation, teamName }: FormationViewerProps) => {
  const { t } = useTranslation();
  const [selectedFormation, setSelectedFormation] = useState(formation.system);
  
  const getPlayerByNumber = (number: number): Player | undefined => {
    return players.find(p => p.number === number);
  };

  const getPlayerName = (player: Player | undefined): string => {
    if (!player) return '';
    if (player.nameKey) {
      return t(player.nameKey);
    }
    return player.name || '';
  };

  const positions = formationPositions[selectedFormation] || formationPositions["3-4-2-1"];
  const lineupPlayers = formation.lineup.map((lineupPlayer, index) => {
    const player = getPlayerByNumber(lineupPlayer.number);
    return { ...lineupPlayer, ...player, positionIndex: index };
  });

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">{teamName}のフォーメーション</h3>
        <select
          value={selectedFormation}
          onChange={(e) => setSelectedFormation(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
        >
          <option value="3-4-2-1">3-4-2-1</option>
          <option value="4-4-2">4-4-2</option>
          <option value="4-3-3">4-3-3</option>
        </select>
      </div>

      <div className="relative bg-gradient-to-b from-green-600 to-green-700 rounded-lg overflow-hidden" style={{ aspectRatio: '2/3', minHeight: '600px' }}>
        {/* フィールドのライン */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          {/* センターライン */}
          <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="white" strokeWidth="2" opacity="0.3" />
          {/* センターサークル */}
          <circle cx="50%" cy="50%" r="15%" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
          {/* ペナルティエリア */}
          <rect x="0%" y="75%" width="40%" height="25%" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
          <rect x="60%" y="75%" width="40%" height="25%" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
          {/* ゴールエリア */}
          <rect x="0%" y="85%" width="15%" height="15%" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
          <rect x="85%" y="85%" width="15%" height="15%" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
        </svg>

        {/* 選手カード */}
        {lineupPlayers.map((player, index) => {
          const playerName = getPlayerName(player);
          if (!playerName) return null;
          
          const pos = positions[index] || { x: 50, y: 50 };
          
          return (
            <div
              key={player.number}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
              }}
            >
              <div className="bg-white rounded-lg shadow-lg p-3 min-w-[140px] border-2 border-emerald-500 hover:border-emerald-600 transition-all hover:scale-105">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                    {player.position}
                  </span>
                  <span className="text-lg font-bold text-gray-900">#{player.number}</span>
                </div>
                <p className="font-semibold text-gray-900 text-sm mb-1">{playerName}</p>
                {player.age && player.height && (
                  <div className="text-xs text-gray-600 space-y-0.5">
                    <p>{player.age}歳 • {player.height}cm</p>
                    {player.foot && (
                      <p className="text-gray-500">{player.foot}利き</p>
                    )}
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-1 truncate">{player.club}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* フォーメーション説明 */}
      <div className="mt-4 text-sm text-gray-600 text-center">
        <p className="font-medium">{teamName} - {selectedFormation} フォーメーション</p>
      </div>
    </div>
  );
};

export default FormationViewer;

