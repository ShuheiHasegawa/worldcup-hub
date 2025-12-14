import { useParams, Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useTranslation } from 'react-i18next';
import Navigation from '../../components/base/Navigation';
import { teamMembers, groups } from '../../mocks/worldcup-data';

const TeamMembers = () => {
  const { teamId } = useParams<{ teamId: string }>();
  const { t } = useTranslation();
  const headerRef = useRef<HTMLDivElement>(null);
  const squadRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const teamData = teamId ? teamMembers[teamId as keyof typeof teamMembers] : null;
  const groupInfo = Object.entries(groups).find(([, group]) => 
    group.teams.some(team => team.id === teamId)
  );

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
    }

    if (squadRef.current) {
      const playerCards = squadRef.current.querySelectorAll('.player-card');
      gsap.fromTo(playerCards,
        { opacity: 0, y: 30, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.6, 
          stagger: 0.05, 
          delay: 0.3,
          ease: "power2.out" 
        }
      );
    }
  }, []);

  if (!teamData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-6xl mb-4">🚧</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">代表メンバー情報準備中</h1>
            <p className="text-gray-600 mb-6">
              このチームの代表メンバー情報は現在準備中です。<br />
              大会開始前に更新予定です。
            </p>
            <div className="space-y-3">
              <Link 
                to="/country-lookup" 
                className="block bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-6 rounded-lg transition-colors cursor-pointer"
              >
                他の国を検索
              </Link>
              <Link 
                to="/groups" 
                className="block bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-6 rounded-lg transition-colors cursor-pointer"
              >
                グループ一覧に戻る
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const positionOrder = ['GK', 'DF', 'MF', 'FW'];
  const playersByPosition = teamData.players.reduce((acc, player) => {
    if (!acc[player.position]) acc[player.position] = [];
    acc[player.position].push(player);
    return acc;
  }, {} as Record<string, typeof teamData.players>);

  const getPositionColor = (position: string) => {
    switch (position) {
      case 'GK': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'DF': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'MF': return 'bg-green-100 text-green-800 border-green-200';
      case 'FW': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPositionName = (position: string) => {
    switch (position) {
      case 'GK': return 'ゴールキーパー';
      case 'DF': return 'ディフェンダー';
      case 'MF': return 'ミッドフィルダー';
      case 'FW': return 'フォワード';
      default: return position;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headerRef}>
            <nav className="mb-6">
              <Link 
                to="/country-lookup"
                className="text-emerald-600 hover:text-emerald-700 flex items-center space-x-2 cursor-pointer"
              >
                <i className="ri-arrow-left-line"></i>
                <span>国別検索に戻る</span>
              </Link>
            </nav>

            {/* 日本代表の特別なヘッダー */}
            {teamId === 'JPN' ? (
              <div className="relative mb-8 rounded-xl overflow-hidden shadow-2xl">
                {/* ローカル画像を試す */}
                <img
                  src="/japan/hero.jpg"
                  alt="SAMURAI BLUE"
                  className="absolute inset-0 w-full h-full object-cover"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => {
                    setImageError(true);
                    setImageLoaded(false);
                  }}
                  style={{ display: imageLoaded ? 'block' : 'none' }}
                />
                {/* フォールバック背景画像 */}
                <div 
                  className="relative h-64 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: imageError || !imageLoaded
                      ? `url('https://readdy.ai/api/search-image?query=Japan%20national%20football%20team%20SAMURAI%20BLUE%20players%20KUBO%20MITOMA%20stadium%20supporters%20flag%20celebration%20World%20Cup%20tournament%20atmosphere&width=1920&height=600&seq=team-members-JPN&orientation=landscape')`
                      : 'none'
                  }}
                >
                  {/* フォールバック背景色 */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-blue-800 to-blue-900"></div>
                </div>
                {/* 薄いオーバーレイ */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/40"></div>
                {/* コンテンツ */}
                <div className="relative h-full flex flex-col items-center justify-center text-white p-8">
                  <h1 className="text-4xl md:text-6xl font-black mb-2 drop-shadow-2xl" style={{
                    textShadow: '3px 3px 0px rgba(0,0,0,0.8), -1px -1px 0px rgba(220,38,38,0.5)',
                    letterSpacing: '0.05em',
                    transform: 'rotate(-1deg)'
                  }}>
                    <span className="text-red-500">2025</span>
                    <br />
                    <span className="text-blue-800">SAMURAI</span>
                    <br />
                    <span className="text-blue-800">BLUE</span>
                  </h1>
                  <div className="text-6xl mb-3 filter drop-shadow-lg">{teamData.flag}</div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4 drop-shadow-lg">
                    {teamData.name} NATIONAL TEAM
                  </h2>
                  {groupInfo && (
                    <div className="flex items-center justify-center space-x-4 text-lg">
                      <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full border-2 border-white/30">
                        {groupInfo[1].name}
                      </span>
                      <Link
                        to={`/group/${groupInfo[0]}`}
                        className="px-4 py-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full border-2 border-white/30 transition-colors cursor-pointer"
                      >
                        グループ詳細を見る
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center mb-8">
                <div className="text-8xl mb-4">{teamData.flag}</div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  {teamData.name}
                </h1>
                {groupInfo && (
                  <div className="flex items-center justify-center space-x-4 text-lg">
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full">
                      {groupInfo[1].name}
                    </span>
                    <Link
                      to={`/group/${groupInfo[0]}`}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors cursor-pointer"
                    >
                      グループ詳細を見る
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          <div ref={squadRef} className="space-y-8">
            {positionOrder.map((position) => {
              const players = playersByPosition[position] || [];
              if (players.length === 0) return null;

              return (
                <div key={position} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className={`px-6 py-4 ${getPositionColor(position)} border-b`}>
                    <h2 className="text-xl font-bold flex items-center space-x-3">
                      <span>{getPositionName(position)}</span>
                      <span className="text-sm font-medium opacity-75">({players.length}名)</span>
                    </h2>
                  </div>
                  
                  <div className="p-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {players
                        .sort((a, b) => a.number - b.number)
                        .map((player, index) => (
                        <div key={index} className="player-card group">
                          <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-all duration-300 group-hover:shadow-md">
                            <div className="flex items-center space-x-4">
                              <div className={`w-12 h-12 ${getPositionColor(position)} rounded-full flex items-center justify-center font-bold text-lg`}>
                                {player.number}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-gray-900 text-lg group-hover:text-emerald-600 transition-colors">
                                  {(player as any).nameKey ? t((player as any).nameKey) : (player as any).name}
                                </h3>
                                <p className="text-gray-600 text-sm truncate">{player.club}</p>
                                <p className={`text-xs font-medium px-2 py-1 rounded mt-1 inline-block ${getPositionColor(position)}`}>
                                  {player.position}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* チーム統計 */}
          <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">チーム統計</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-user-line text-2xl text-yellow-600"></i>
                </div>
                <div className="text-2xl font-bold text-gray-900">{playersByPosition['GK']?.length || 0}</div>
                <div className="text-gray-600">ゴールキーパー</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-shield-line text-2xl text-blue-600"></i>
                </div>
                <div className="text-2xl font-bold text-gray-900">{playersByPosition['DF']?.length || 0}</div>
                <div className="text-gray-600">ディフェンダー</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-compass-line text-2xl text-green-600"></i>
                </div>
                <div className="text-2xl font-bold text-gray-900">{playersByPosition['MF']?.length || 0}</div>
                <div className="text-gray-600">ミッドフィルダー</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-sword-line text-2xl text-red-600"></i>
                </div>
                <div className="text-2xl font-bold text-gray-900">{playersByPosition['FW']?.length || 0}</div>
                <div className="text-gray-600">フォワード</div>
              </div>
            </div>
          </div>

          {/* 関連リンク */}
          <div className="mt-8 bg-gradient-to-r from-emerald-600 to-teal-700 rounded-xl shadow-lg p-6 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">もっと詳しく</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={`/group/${groupInfo?.[0]}`}
                className="bg-white text-emerald-600 hover:text-emerald-700 font-medium py-3 px-6 rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
              >
                <i className="ri-team-line"></i>
                <span>グループ詳細</span>
              </Link>
              <Link
                to="/country-lookup"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-medium py-3 px-6 rounded-lg border-2 border-white/30 transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
              >
                <i className="ri-search-line"></i>
                <span>他の国を検索</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;