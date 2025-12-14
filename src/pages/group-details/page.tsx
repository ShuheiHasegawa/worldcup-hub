
import { useParams, Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Navigation from '../../components/base/Navigation';
import { groups, matches } from '../../mocks/worldcup-data';
import { useTimeZone } from '../../hooks/useTimeZone';

const GroupDetails = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const { formatDateTime, getTimeZoneInfo, currentTimeZone, changeTimeZone, availableTimeZones } = useTimeZone();
  const headerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const matchesRef = useRef<HTMLDivElement>(null);

  const group = groupId ? groups[groupId.toUpperCase() as keyof typeof groups] : null;
  const groupMatches = matches.filter(match => match.group === groupId?.toUpperCase());

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
    }

    if (tableRef.current) {
      gsap.fromTo(tableRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.8, delay: 0.2, ease: "power2.out" }
      );
    }

    if (matchesRef.current) {
      const matchCards = matchesRef.current.querySelectorAll('.match-card');
      gsap.fromTo(matchCards,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1, 
          delay: 0.4,
          ease: "power2.out" 
        }
      );
    }
  }, []);

  if (!group) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">グループが見つかりません</h1>
          <Link to="/groups" className="text-emerald-600 hover:text-emerald-700 cursor-pointer">
            グループ一覧に戻る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headerRef} className="mb-6">
            <nav className="mb-4">
              <Link 
                to="/"
                className="text-emerald-600 hover:text-emerald-700 flex items-center space-x-2 cursor-pointer text-sm"
              >
                <i className="ri-arrow-left-line"></i>
                <span>ホームに戻る</span>
              </Link>
            </nav>
            
            <div className="flex items-center justify-between">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {group.name}
              </h1>
              
              <div className="flex items-center space-x-3 text-sm">
                <span className="text-gray-600">表示時間:</span>
                <select
                  value={currentTimeZone}
                  onChange={(e) => changeTimeZone(e.target.value as any)}
                  className="px-2 py-1 border border-gray-300 rounded text-xs bg-white cursor-pointer"
                >
                  {availableTimeZones.map((tz) => (
                    <option key={tz.zone} value={tz.zone}>{tz.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* 順位表 */}
            <div ref={tableRef} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3">
                <h2 className="text-lg font-bold text-white">順位表</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr className="text-xs text-gray-600">
                      <th className="px-3 py-2 text-left">順位</th>
                      <th className="px-3 py-2 text-left">チーム</th>
                      <th className="px-3 py-2 text-center">試合</th>
                      <th className="px-3 py-2 text-center">勝</th>
                      <th className="px-3 py-2 text-center">分</th>
                      <th className="px-3 py-2 text-center">負</th>
                      <th className="px-3 py-2 text-center">得失点差</th>
                      <th className="px-3 py-2 text-center">ポイント</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.teams
                      .sort((a, b) => b.points - a.points || b.gd - a.gd)
                      .map((team, index) => (
                      <tr key={team.id} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="px-3 py-3">
                          <span className="inline-flex items-center justify-center w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full text-xs font-semibold">
                            {index + 1}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <Link
                            to={`/country/${team.id}`}
                            className="flex items-center space-x-2 hover:text-emerald-600 transition-colors cursor-pointer"
                          >
                            <span className="text-lg">{team.flag}</span>
                            <span className="font-medium text-gray-900 text-sm">{team.name}</span>
                          </Link>
                        </td>
                        <td className="px-3 py-3 text-center text-sm">{team.played}</td>
                        <td className="px-3 py-3 text-center text-sm">{team.won}</td>
                        <td className="px-3 py-3 text-center text-sm">{team.drawn}</td>
                        <td className="px-3 py-3 text-center text-sm">{team.lost}</td>
                        <td className="px-3 py-3 text-center text-sm">
                          <span className={team.gd > 0 ? 'text-emerald-600' : team.gd < 0 ? 'text-red-600' : 'text-gray-600'}>
                            {team.gd > 0 ? '+' : ''}{team.gd}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className="font-bold text-emerald-600">{team.points}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 試合日程・結果 */}
            <div ref={matchesRef} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3">
                <h2 className="text-lg font-bold text-white">試合日程</h2>
              </div>
              <div className="p-4">
                {groupMatches.length > 0 ? (
                  <div className="space-y-3">
                    {groupMatches.map((match) => (
                      <div key={match.id} className="match-card p-3 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">
                                {groups[match.group as keyof typeof groups].teams.find(t => t.id === match.homeTeam)?.flag}
                              </span>
                              <span className="font-medium text-sm">
                                {groups[match.group as keyof typeof groups].teams.find(t => t.id === match.homeTeam)?.name}
                              </span>
                            </div>
                            <span className="text-gray-500 text-xs">vs</span>
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">
                                {groups[match.group as keyof typeof groups].teams.find(t => t.id === match.awayTeam)?.flag}
                              </span>
                              <span className="font-medium text-sm">
                                {groups[match.group as keyof typeof groups].teams.find(t => t.id === match.awayTeam)?.name}
                              </span>
                            </div>
                          </div>
                          {match.homeScore !== null && match.awayScore !== null ? (
                            <div className="text-base font-bold text-emerald-600">
                              {match.homeScore} - {match.awayScore}
                            </div>
                          ) : (
                            <div className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                              予定
                            </div>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1">
                              <i className="ri-calendar-line"></i>
                              <span>{formatDateTime(match.date, match.time)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <i className="ri-map-pin-line"></i>
                              <span>{match.venue}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-500">
                    <i className="ri-calendar-line text-2xl mb-2"></i>
                    <p className="text-sm">試合日程準備中</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* チーム詳細リンク */}
          <div className="mt-6 bg-white rounded-xl shadow-lg p-4">
            <h3 className="text-lg font-bold text-gray-900 mb-3">チーム詳細</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {group.teams.map((team) => (
                <Link
                  key={team.id}
                  to={`/country/${team.id}`}
                  className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 transition-colors cursor-pointer"
                >
                  <span className="text-xl">{team.flag}</span>
                  <div>
                    <p className="font-medium text-sm">{team.name}</p>
                    <p className="text-xs text-gray-500">チーム情報</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupDetails;
