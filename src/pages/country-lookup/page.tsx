import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import Navigation from '../../components/base/Navigation';
import { groups, matches } from '../../mocks/worldcup-data';
import { useTimeZone } from '../../hooks/useTimeZone';

const CountryLookup = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const { formatDateTime, getTimeZoneInfo, currentTimeZone, changeTimeZone, availableTimeZones } = useTimeZone();
  
  const headerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // 全チームを取得
  const allTeams = Object.entries(groups).flatMap(([groupId, group]) => 
    group.teams.map(team => ({
      ...team,
      groupId,
      groupName: group.name
    }))
  );

  const filteredTeams = allTeams.filter(team => 
    team.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedTeamData = selectedCountry ? allTeams.find(team => team.id === selectedCountry) : null;
  const teamMatches = selectedCountry ? matches.filter(match => 
    match.homeTeam === selectedCountry || match.awayTeam === selectedCountry
  ) : [];

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
    }

    if (searchRef.current) {
      gsap.fromTo(searchRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.6, delay: 0.2, ease: "power2.out" }
      );
    }
  }, []);

  useEffect(() => {
    if (resultsRef.current) {
      const resultItems = resultsRef.current.querySelectorAll('.result-item');
      gsap.fromTo(resultItems,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.4, 
          stagger: 0.05,
          ease: "power2.out" 
        }
      );
    }
  }, [filteredTeams, selectedCountry]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headerRef} className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              国別検索
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              お気に入りの国を検索して、全試合スケジュールや最新情報をチェックしましょう
            </p>
          </div>

          <div ref={searchRef} className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center mb-6">
              <div className="flex-1 relative">
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder="国名を入力してください（例: Japan, Brazil, Germany）"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                />
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <i className="ri-time-line"></i>
                <span className="text-sm">表示:</span>
                <select
                  value={currentTimeZone}
                  onChange={(e) => changeTimeZone(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm cursor-pointer"
                >
                  {availableTimeZones.map((tz) => (
                    <option key={tz.zone} value={tz.zone}>{tz.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 検索結果 */}
            {searchTerm && (
              <div ref={resultsRef}>
                <h3 className="font-semibold text-gray-900 mb-4">検索結果 ({filteredTeams.length}件)</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {filteredTeams.map((team) => (
                    <button
                      key={team.id}
                      onClick={() => setSelectedCountry(team.id)}
                      className={`result-item p-3 border rounded-lg transition-all cursor-pointer ${
                        selectedCountry === team.id
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-2xl mb-2">{team.flag}</div>
                        <div className="text-sm font-medium">{team.name}</div>
                        <div className="text-xs text-gray-500">{team.groupName}</div>
                      </div>
                    </button>
                  ))}
                </div>
                
                {filteredTeams.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <i className="ri-search-line text-3xl mb-4"></i>
                    <p>該当する国が見つかりませんでした</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 選択した国の詳細情報 */}
          {selectedTeamData && (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* 国の基本情報 */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">{selectedTeamData.flag}</div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedTeamData.name}</h2>
                  <p className="text-emerald-600 font-medium">{selectedTeamData.groupName}</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">現在のポイント</span>
                    <span className="font-bold text-emerald-600">{selectedTeamData.points}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">試合数</span>
                    <span className="font-medium">{selectedTeamData.played}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">得失点差</span>
                    <span className={`font-medium ${selectedTeamData.gd > 0 ? 'text-emerald-600' : selectedTeamData.gd < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                      {selectedTeamData.gd > 0 ? '+' : ''}{selectedTeamData.gd}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <Link
                    to={`/group/${selectedTeamData.groupId}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <i className="ri-team-line"></i>
                    <span>グループ詳細</span>
                  </Link>
                  <Link
                    to={`/team/${selectedTeamData.id}`}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <i className="ri-user-star-line"></i>
                    <span>代表メンバー</span>
                  </Link>
                </div>
              </div>

              {/* 試合スケジュール */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-lg">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
                  <h3 className="text-xl font-bold text-white">試合スケジュール</h3>
                </div>
                <div className="p-6">
                  {teamMatches.length > 0 ? (
                    <div className="space-y-4">
                      {teamMatches.map((match) => {
                        const isHome = match.homeTeam === selectedCountry;
                        const opponent = isHome ? match.awayTeam : match.homeTeam;
                        const opponentData = allTeams.find(team => team.id === opponent);
                        
                        return (
                          <div key={match.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-4">
                                <div className={`flex items-center space-x-2 ${isHome ? 'font-semibold' : ''}`}>
                                  <span className="text-xl">{selectedTeamData.flag}</span>
                                  <span>{selectedTeamData.name}</span>
                                </div>
                                <span className="text-gray-500">vs</span>
                                <div className={`flex items-center space-x-2 ${!isHome ? 'font-semibold' : ''}`}>
                                  <span className="text-xl">{opponentData?.flag}</span>
                                  <span>{opponentData?.name}</span>
                                </div>
                              </div>
                              {match.homeScore !== null && match.awayScore !== null ? (
                                <div className="text-lg font-bold text-emerald-600">
                                  {isHome ? `${match.homeScore} - ${match.awayScore}` : `${match.awayScore} - ${match.homeScore}`}
                                </div>
                              ) : (
                                <div className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                                  予定
                                </div>
                              )}
                            </div>
                            <div className="flex items-center justify-between text-sm text-gray-500">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <i className="ri-calendar-line"></i>
                                  <span>{formatDateTime(match.date, match.time)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <i className="ri-map-pin-line"></i>
                                  <span>{match.venue}</span>
                                </div>
                              </div>
                              <div className="text-xs text-gray-400">
                                {getTimeZoneInfo().name}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <i className="ri-calendar-line text-3xl mb-4"></i>
                      <p>まだ試合が予定されていません</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 人気の国 */}
          {!selectedCountry && !searchTerm && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">人気の国</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
                {allTeams
                  .filter(team => ['JPN', 'BRA', 'GER', 'ARG', 'FRA', 'ESP', 'ENG', 'USA'].includes(team.id))
                  .map((team) => (
                  <button
                    key={team.id}
                    onClick={() => setSelectedCountry(team.id)}
                    className="p-3 border border-gray-200 rounded-lg hover:border-emerald-300 hover:bg-emerald-50 transition-colors cursor-pointer"
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{team.flag}</div>
                      <div className="text-sm font-medium">{team.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountryLookup;