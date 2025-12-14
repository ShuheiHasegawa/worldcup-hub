
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

interface Team {
  id: string;
  name: string;
  flag: string;
  points: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
}

interface GroupCardProps {
  groupId: string;
  groupName: string;
  teams: Team[];
  index?: number;
}

const GroupCard = ({ groupId, groupName, teams, index = 0 }: GroupCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 30, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.6, 
          delay: index * 0.1,
          ease: "power2.out" 
        }
      );
    }
  }, [index]);

  const handleCardHover = (isEntering: boolean) => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: isEntering ? 1.02 : 1,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  };

  return (
    <div 
      ref={cardRef}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
      onMouseEnter={() => handleCardHover(true)}
      onMouseLeave={() => handleCardHover(false)}
    >
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4">
        <h3 className="text-white text-xl font-bold">{groupName}</h3>
      </div>
      
      <div className="p-6">
        <div className="space-y-3">
          {teams.map((team, teamIndex) => (
            <Link
              key={team.id}
              to={`/country/${team.id}`}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-emerald-50 hover:shadow-md transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl group-hover:scale-110 transition-transform">{team.flag}</span>
                <div>
                  <p className="font-medium text-gray-900 group-hover:text-emerald-700 transition-colors">{team.name}</p>
                  <p className="text-sm text-gray-500">
                    {team.played > 0 ? `${team.played}試合 ${team.points}ポイント` : '未開始'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-emerald-600 group-hover:text-emerald-700">{team.points}</p>
                <p className="text-xs text-gray-500">ポイント</p>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <i className="ri-arrow-right-line text-emerald-600"></i>
              </div>
            </Link>
          ))}
        </div>
        
        <Link
          to={`/group/${groupId}`}
          className="mt-6 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
        >
          <span>グループ詳細</span>
          <i className="ri-arrow-right-line"></i>
        </Link>
      </div>
    </div>
  );
};

export default GroupCard;
