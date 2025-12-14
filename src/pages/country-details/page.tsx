import { useParams, Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useTranslation } from "react-i18next";
import Navigation from "../../components/base/Navigation";
import FormationViewer from "../../components/FormationViewer";
import { groups, matches, teamMembers } from "../../mocks/worldcup-data";
import { useTimeZone } from "../../hooks/useTimeZone";

const CountryDetails = () => {
  const { countryId } = useParams<{ countryId: string }>();
  const { formatDateTime } = useTimeZone();
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const matchesRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // 国の情報を取得
  const getCountryInfo = () => {
    for (const [groupKey, group] of Object.entries(groups)) {
      const team = group.teams.find((t) => t.id === countryId);
      if (team) {
        return { ...team, groupId: groupKey };
      }
    }
    return null;
  };

  const countryInfo = getCountryInfo();

  // 国の全試合を取得
  const countryMatches = matches.filter(
    (match) => match.homeTeam === countryId || match.awayTeam === countryId
  );

  // 国のメンバー情報を取得
  const members = teamMembers[countryId as keyof typeof teamMembers];

  // チームごとの背景画像URLを取得
  const getTeamBackgroundImage = () => {
    if (!countryId) return "";
    // 日本代表の場合は特別な画像
    if (countryId === "JPN") {
      return "/japan/background.png";
    }
    // その他のチームは外部APIから取得
    return `https://readdy.ai/api/search-image?query=${encodeURIComponent(
      countryInfo?.name || ""
    )}%20national%20football%20team%20players%20stadium%20pattern%20texture%20background&width=1920&height=1200&seq=team-bg-${countryId}&orientation=landscape`;
  };

  // 日本代表のヒーロー画像URLを取得
  const getJapanHeroImage = () => {
    return "/japan/hero.png";
  };

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
      );
    }

    if (statsRef.current) {
      const statCards = statsRef.current.querySelectorAll(".stat-card");
      gsap.fromTo(
        statCards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.3,
          ease: "power2.out",
        }
      );
    }

    if (matchesRef.current) {
      gsap.fromTo(
        matchesRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.8, delay: 0.5, ease: "power2.out" }
      );
    }
  }, []);

  if (!countryInfo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            国が見つかりません
          </h1>
          <Link
            to="/"
            className="text-emerald-600 hover:text-emerald-700 cursor-pointer"
          >
            ホームに戻る
          </Link>
        </div>
      </div>
    );
  }

  const stats = [
    {
      label: "総試合数",
      value: countryInfo.played,
      icon: "ri-football-line",
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "勝利数",
      value: countryInfo.won,
      icon: "ri-trophy-line",
      color: "from-green-500 to-green-600",
    },
    {
      label: "得点数",
      value: countryInfo.gf,
      icon: "ri-target-line",
      color: "from-orange-500 to-orange-600",
    },
    {
      label: "失点数",
      value: countryInfo.ga,
      icon: "ri-shield-line",
      color: "from-red-500 to-red-600",
    },
    {
      label: "勝点",
      value: countryInfo.points,
      icon: "ri-star-line",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      label: "得失点差",
      value: countryInfo.gd,
      icon: "ri-equalizer-line",
      color: "from-indigo-500 to-indigo-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="pt-16">
        {/* ヒーローセクション */}
        <section className="relative h-96 overflow-hidden">
          {/* 背景画像レイヤー */}
          {countryId === "JPN" ? (
            <>
              {/* ローカル画像を試す */}
              <img
                src={getJapanHeroImage()}
                alt="SAMURAI BLUE"
                className="absolute inset-0 w-full h-full object-cover z-10"
                onLoad={() => {
                  setImageLoaded(true);
                  setImageError(false);
                }}
                onError={() => {
                  setImageError(true);
                  setImageLoaded(false);
                }}
                style={{
                  display: imageLoaded && !imageError ? "block" : "none",
                }}
              />
              {/* フォールバック背景画像 - 常に表示 */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
                style={{
                  backgroundImage: `url('https://readdy.ai/api/search-image?query=Japan%20national%20football%20team%20SAMURAI%20BLUE%20players%20KUBO%20MITOMA%20stadium%20supporters%20flag%20celebration%20World%20Cup%20tournament%20atmosphere&width=1920&height=800&seq=country-hero-JPN&orientation=landscape')`,
                }}
              >
                {/* フォールバック背景色 */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-blue-800 to-blue-900"></div>
              </div>
            </>
          ) : (
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('https://readdy.ai/api/search-image?query=$%7BcountryInfo.name%7D%20national%20football%20team%20stadium%20supporters%20flag%20celebration%20World%20Cup%20tournament%20atmosphere&width=1920&height=800&seq=country-hero-${countryId}&orientation=landscape')`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black"></div>
            </div>
          )}
          {/* オーバーレイ - 日本代表の場合は薄く */}
          <div
            className={`absolute inset-0 ${
              countryId === "JPN"
                ? "bg-gradient-to-b from-transparent via-black/10 to-black/40"
                : "bg-gradient-to-b from-black/60 via-black/40 to-black/70"
            }`}
          ></div>

          <div
            ref={heroRef}
            className="relative h-full flex items-center justify-center"
          >
            <div
              className={`text-center ${
                countryId === "JPN" ? "text-white" : "text-white"
              }`}
            >
              {countryId === "JPN" ? (
                <>
                  <div className="mb-4">
                    <h1
                      className="text-5xl md:text-7xl font-black mb-2 drop-shadow-2xl"
                      style={{
                        textShadow:
                          "4px 4px 0px rgba(0,0,0,0.8), -2px -2px 0px rgba(220,38,38,0.5)",
                        letterSpacing: "0.05em",
                        transform: "rotate(-2deg)",
                      }}
                    >
                      <span className="text-red-600">2025</span>
                      <br />
                      <span className="text-blue-900">SAMURAI</span>
                      <br />
                      <span className="text-blue-900">BLUE</span>
                    </h1>
                  </div>
                  <div className="text-6xl mb-4 filter drop-shadow-lg">
                    {countryInfo.flag}
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                    {countryInfo.name} NATIONAL TEAM
                  </h2>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 inline-block border-2 border-white/30">
                    <p className="text-lg font-semibold">
                      Group {countryInfo.groupId} • {countryInfo.points} Points
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-8xl mb-4 filter drop-shadow-lg">
                    {countryInfo.flag}
                  </div>
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                    {countryInfo.name}
                  </h1>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 inline-block">
                    <p className="text-lg">
                      Group {countryInfo.groupId} • {countryInfo.points} Points
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <div className="relative min-h-screen bg-gray-50">
          {/* 背景画像レイヤー - 薄く表示 */}
          {countryId === "JPN" ? (
            <>
              {/* 日本代表の背景画像 */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url('/japan/background.png'), url('https://readdy.ai/api/search-image?query=Japan%20national%20football%20team%20SAMURAI%20BLUE%20players%20pattern%20texture%20background&width=1920&height=1200&seq=team-bg-JPN&orientation=landscape')`,
                  backgroundAttachment: "fixed",
                  opacity: 0.05,
                  filter: "blur(30px) saturate(0.6)",
                }}
              >
                {/* グラデーションオーバーレイでさらに薄く */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-gray-50/98 to-gray-50"></div>
              </div>
              {/* パターン効果のための追加レイヤー */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `url('/japan/background.png'), url('https://readdy.ai/api/search-image?query=Japan%20national%20football%20team%20SAMURAI%20BLUE%20players%20pattern%20texture%20background&width=1920&height=1200&seq=team-bg-JPN-2&orientation=landscape')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  mixBlendMode: "multiply",
                }}
              ></div>
            </>
          ) : (
            <>
              {/* その他のチームの背景画像 */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url('${getTeamBackgroundImage()}')`,
                  backgroundAttachment: "fixed",
                  opacity: 0.03,
                  filter: "blur(40px) saturate(0.5)",
                }}
              >
                {/* グラデーションオーバーレイでさらに薄く */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-gray-50/95 to-gray-50"></div>
              </div>
              {/* パターン効果のための追加レイヤー */}
              <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                  backgroundImage: `url('${getTeamBackgroundImage()}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  mixBlendMode: "multiply",
                }}
              ></div>
            </>
          )}

          {/* コンテンツ */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* ナビゲーション */}
            <nav className="mb-8">
              <div className="flex items-center space-x-4 text-sm">
                <Link
                  to="/"
                  className="text-emerald-600 hover:text-emerald-700 flex items-center space-x-1 cursor-pointer"
                >
                  <i className="ri-home-line"></i>
                  <span>ホーム</span>
                </Link>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
                <Link
                  to={`/group/${countryInfo.groupId}`}
                  className="text-emerald-600 hover:text-emerald-700 cursor-pointer"
                >
                  Group {countryInfo.groupId}
                </Link>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
                <span className="text-gray-600">{countryInfo.name}</span>
              </div>
            </nav>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* 統計情報 */}
              <div className="lg:col-span-2">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    チーム統計
                  </h2>
                  <div
                    ref={statsRef}
                    className="grid grid-cols-2 md:grid-cols-3 gap-4"
                  >
                    {stats.map((stat, index) => (
                      <div
                        key={index}
                        className={`stat-card bg-gradient-to-br ${stat.color} rounded-xl p-6 text-white transform hover:scale-105 transition-transform`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <i className={`${stat.icon} text-2xl opacity-80`}></i>
                          <div className="text-3xl font-bold">{stat.value}</div>
                        </div>
                        <div className="text-sm opacity-90">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* フォーメーション */}
                {members && members.formation && (
                  <div className="mb-8">
                    <FormationViewer
                      players={members.players}
                      formation={members.formation}
                      teamName={members.name}
                    />
                  </div>
                )}

                {/* 過去のW杯成績 */}
                {members && members.worldCupHistory && (
                  <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      過去のW杯成績
                    </h3>
                    {members.bestResult && (
                      <div className="mb-4 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                        <p className="text-sm text-emerald-800 font-medium mb-1">
                          過去最高成績
                        </p>
                        <p className="text-lg font-bold text-emerald-900">
                          {members.bestResult}
                        </p>
                      </div>
                    )}
                    <div className="overflow-x-auto">
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 min-w-[600px]">
                        {members.worldCupHistory.map((record) => {
                          const isParticipated =
                            !record.result.includes("不参加") &&
                            !record.result.includes("予選敗退");
                          const isBestResult =
                            record.result.includes("準優勝") ||
                            record.result.includes("優勝") ||
                            record.result.includes("3位") ||
                            record.result.includes("4位");

                          return (
                            <div
                              key={record.year}
                              className={`p-3 rounded-lg border-2 transition-all ${
                                isBestResult
                                  ? "bg-yellow-50 border-yellow-300"
                                  : isParticipated
                                  ? "bg-blue-50 border-blue-200"
                                  : "bg-gray-50 border-gray-200"
                              }`}
                            >
                              <div className="text-xs font-semibold text-gray-600 mb-1">
                                {record.year}年
                              </div>
                              <div
                                className={`text-sm font-medium ${
                                  isBestResult
                                    ? "text-yellow-800"
                                    : isParticipated
                                    ? "text-blue-800"
                                    : "text-gray-600"
                                }`}
                              >
                                {record.result}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* 代表メンバー */}
                {members && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">
                      代表メンバー
                    </h3>
                    <div className="grid gap-4">
                      {members.players.map((player, index) => {
                        const playerName = (player as any).nameKey
                          ? t((player as any).nameKey)
                          : (player as any).name;
                        return (
                          <div
                            key={index}
                            className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-emerald-50 transition-colors"
                          >
                            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                              <span className="font-bold text-emerald-600">
                                {player.number}
                              </span>
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">
                                {playerName}
                              </p>
                              <p className="text-sm text-gray-500">
                                {player.position} • {player.club}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 試合スケジュール */}
              <div className="lg:col-span-1">
                <div
                  ref={matchesRef}
                  className="bg-white rounded-xl shadow-lg overflow-hidden sticky top-24"
                >
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3">
                    <h2 className="text-lg font-bold text-white">
                      試合スケジュール
                    </h2>
                  </div>
                  <div className="p-6">
                    {countryMatches.length > 0 ? (
                      <div className="space-y-4">
                        {countryMatches.map((match) => {
                          const isHome = match.homeTeam === countryId;
                          const opponent = isHome
                            ? match.awayTeam
                            : match.homeTeam;
                          const opponentInfo = Object.values(groups)
                            .flatMap((g) => g.teams)
                            .find((t) => t.id === opponent);

                          return (
                            <div
                              key={match.id}
                              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                            >
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <span className="text-2xl">
                                    {countryInfo.flag}
                                  </span>
                                  <span className="text-sm text-gray-500">
                                    vs
                                  </span>
                                  <span className="text-2xl">
                                    {opponentInfo?.flag}
                                  </span>
                                </div>
                                {match.homeScore !== null &&
                                match.awayScore !== null ? (
                                  <div className="text-lg font-bold text-emerald-600">
                                    {isHome ? match.homeScore : match.awayScore}{" "}
                                    -{" "}
                                    {isHome ? match.awayScore : match.homeScore}
                                  </div>
                                ) : (
                                  <div className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                                    予定
                                  </div>
                                )}
                              </div>

                              <div className="space-y-1 text-sm text-gray-600">
                                <div className="flex items-center space-x-2">
                                  <i className="ri-calendar-line"></i>
                                  <span>
                                    {formatDateTime(match.date, match.time)}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <i className="ri-map-pin-line"></i>
                                  <span>{match.venue}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <i className="ri-team-line"></i>
                                  <span>Group {match.group}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <i className="ri-calendar-line text-3xl mb-4"></i>
                        <p>試合スケジュールはまだ発表されていません</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
