import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import Navigation from "../../components/base/Navigation";
import { useGSAP, fadeInUp, scaleIn } from "../../hooks/useGSAP";
import { groups } from "../../mocks/worldcup-data";

// PC版ホームコンポーネント
const DesktopHome = () => {
  const heroRef = useGSAP(fadeInUp);
  const groupsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (groupsRef.current) {
      const groupCards = groupsRef.current.querySelectorAll(".group-card");
      gsap.fromTo(
        groupCards,
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    }

    if (statsRef.current) {
      const statItems = statsRef.current.querySelectorAll(".stat-item");
      gsap.fromTo(
        statItems,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          delay: 0.5,
          ease: "back.out(1.7)",
        }
      );
    }
  }, []);

  const groupsData = [
    {
      id: "A",
      name: "Group A",
      color: "from-red-500 to-red-700",
      teams: groups.A.teams,
    },
    {
      id: "B",
      name: "Group B",
      color: "from-blue-500 to-blue-700",
      teams: groups.B.teams,
    },
    {
      id: "C",
      name: "Group C",
      color: "from-green-500 to-green-700",
      teams: groups.C.teams,
    },
    {
      id: "D",
      name: "Group D",
      color: "from-yellow-500 to-yellow-700",
      teams: groups.D.teams,
    },
    {
      id: "E",
      name: "Group E",
      color: "from-indigo-500 to-indigo-700",
      teams: groups.E.teams,
    },
    {
      id: "F",
      name: "Group F",
      color: "from-pink-500 to-pink-700",
      teams: groups.F.teams,
    },
    {
      id: "G",
      name: "Group G",
      color: "from-teal-500 to-teal-700",
      teams: groups.G.teams,
    },
    {
      id: "H",
      name: "Group H",
      color: "from-orange-500 to-orange-700",
      teams: groups.H.teams,
    },
    {
      id: "I",
      name: "Group I",
      color: "from-cyan-500 to-cyan-700",
      teams: groups.I.teams,
    },
    {
      id: "J",
      name: "Group J",
      color: "from-lime-500 to-lime-700",
      teams: groups.J.teams,
    },
    {
      id: "K",
      name: "Group K",
      color: "from-amber-500 to-amber-700",
      teams: groups.K.teams,
    },
    {
      id: "L",
      name: "Group L",
      color: "from-rose-500 to-rose-700",
      teams: groups.L.teams,
    },
  ];

  const stats = [
    { number: "48", label: "参加国", icon: "ri-flag-line" },
    { number: "104", label: "試合数", icon: "ri-football-line" },
    { number: "16", label: "開催都市", icon: "ri-map-pin-line" },
    { number: "3", label: "開催国", icon: "ri-earth-line" },
  ];

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden flex flex-col">
      <Navigation />

      {/* ヒーローセクション */}
      <section className="pt-16 pb-8 relative flex-shrink-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=FIFA%20World%20Cup%202026%20stadium%20atmosphere%20with%20North%20America%20continent%20silhouette%20modern%20design%20colorful%20tournament%20energy&width=1920&height=300&seq=hero-desktop-v2&orientation=landscape')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>
        </div>

        <div
          ref={heroRef}
          className="relative h-full flex items-center max-w-7xl mx-auto px-6 min-h-[120px]"
        >
          <div className="w-3/5">
            <h1 className="text-5xl font-bold text-white mb-2 transform -rotate-1">
              FIFA WORLD CUP 2026
            </h1>
            <p className="text-xl text-gray-200">
              カナダ・メキシコ・アメリカ共催
            </p>
          </div>
          <div className="w-2/5 flex justify-end space-x-4">
            <div className="w-16 h-16 rounded-full overflow-hidden shadow-xl border-4 border-white/20">
              <img
                src="https://flagcdn.com/ca.svg"
                alt="Canada"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-16 h-16 rounded-full overflow-hidden shadow-xl border-4 border-white/20 -mt-2">
              <img
                src="https://flagcdn.com/mx.svg"
                alt="Mexico"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-16 h-16 rounded-full overflow-hidden shadow-xl border-4 border-white/20">
              <img
                src="https://flagcdn.com/us.svg"
                alt="USA"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-green-600"></div>
      </section>

      {/* メインコンテンツ */}
      <section className="flex-1 px-6 py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto h-full flex gap-6">
          {/* 左カラム - 大会情報 */}
          <div className="w-1/5 bg-gradient-to-b from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700">
            <div className="flex items-center mb-6">
              <h2 className="text-lg font-bold text-white">TOURNAMENT INFO</h2>
              <div className="ml-2 h-0.5 bg-yellow-400 flex-1"></div>
            </div>
            <div ref={statsRef} className="space-y-6">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item text-center">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center">
                      <i className={`${stat.icon} text-xl text-green-400`}></i>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white">
                        {stat.number}
                      </div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 中央カラム - グループ */}
          <div className="w-3/5">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white">GROUP STAGE</h2>
            </div>
            <div
              ref={groupsRef}
              className="grid grid-cols-4 gap-3 h-full max-h-[560px] overflow-y-auto"
            >
              {groupsData.map((group) => (
                <Link
                  key={group.id}
                  to={`/group/${group.id}`}
                  className="group-card group block cursor-pointer"
                >
                  <div
                    className={`bg-gradient-to-b ${group.color} rounded-lg p-2.5 h-[160px] transform transition-all duration-300 hover:scale-105 hover:shadow-xl relative overflow-hidden flex flex-col`}
                  >
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                    <div className="relative z-10 flex flex-col h-full">
                      <h3 className="text-xs font-bold text-white mb-1.5 text-center">
                        {group.name}
                      </h3>
                      <div className="flex-1 space-y-0.5">
                        {group.teams.slice(0, 4).map((team) => (
                          <div
                            key={team.id}
                            className="flex items-center space-x-2 bg-white/10 rounded px-2 py-1"
                          >
                            <span className="text-sm">{team.flag}</span>
                            <span className="text-xs text-white font-medium truncate">
                              {team.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 右カラム - 直近試合 */}
          <div className="w-1/4 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <h2 className="text-lg font-bold text-white mb-6">
              UPCOMING MATCHES
            </h2>
            <div className="space-y-4">
              {[
                {
                  home: "mx",
                  away: "za",
                  date: "2026-06-11",
                  venue: "Mexico City",
                },
                {
                  home: "kr",
                  away: "tg",
                  date: "2026-06-11",
                  venue: "Guadalajara",
                },
                {
                  home: "ca",
                  away: "qa",
                  date: "2026-06-12",
                  venue: "Toronto",
                },
                {
                  home: "ch",
                  away: "no",
                  date: "2026-06-12",
                  venue: "Vancouver",
                },
                {
                  home: "br",
                  away: "ma",
                  date: "2026-06-13",
                  venue: "New York",
                },
              ].map((match, index) => (
                <div
                  key={index}
                  className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-6">
                      <img
                        src={`https://flagcdn.com/${match.home}.svg`}
                        alt="Home"
                        className="w-full h-full object-cover rounded-sm"
                      />
                    </div>
                    <span className="text-xs text-white font-bold">VS</span>
                    <div className="w-8 h-6">
                      <img
                        src={`https://flagcdn.com/${match.away}.svg`}
                        alt="Away"
                        className="w-full h-full object-cover rounded-sm"
                      />
                    </div>
                  </div>
                  <div className="text-xs text-gray-300 text-center">
                    {match.date}
                  </div>
                  <div className="text-xs text-gray-400 text-center">
                    {match.venue}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="flex-shrink-0 bg-black flex items-center justify-between px-6 py-4">
        <div className="text-white text-sm">FIFA World Cup 2026™</div>
        <div className="flex space-x-4">
          <button className="text-white hover:text-green-400 transition-colors">
            <i className="ri-global-line text-lg"></i>
          </button>
          <button className="text-white hover:text-green-400 transition-colors">
            <i className="ri-moon-line text-lg"></i>
          </button>
        </div>
      </footer>
    </div>
  );
};

// モバイル版ホームコンポーネント
const MobileHome = () => {
  const [activeTab, setActiveTab] = useState("GROUPS");
  const tabRef = useRef<HTMLDivElement>(null);

  const tabs = ["INFO", "GROUPS", "MATCHES"];

  const stats = [
    { number: "48", label: "参加国", icon: "ri-flag-line" },
    { number: "104", label: "試合数", icon: "ri-football-line" },
    { number: "16", label: "開催都市", icon: "ri-map-pin-line" },
    { number: "3", label: "開催国", icon: "ri-earth-line" },
  ];

  const groupsData = [
    {
      id: "A",
      name: "Group A",
      color: "from-red-500 to-red-700",
      teams: groups.A.teams,
    },
    {
      id: "B",
      name: "Group B",
      color: "from-blue-500 to-blue-700",
      teams: groups.B.teams,
    },
    {
      id: "C",
      name: "Group C",
      color: "from-green-500 to-green-700",
      teams: groups.C.teams,
    },
    {
      id: "D",
      name: "Group D",
      color: "from-yellow-500 to-yellow-700",
      teams: groups.D.teams,
    },
    {
      id: "E",
      name: "Group E",
      color: "from-indigo-500 to-indigo-700",
      teams: groups.E.teams,
    },
    {
      id: "F",
      name: "Group F",
      color: "from-pink-500 to-pink-700",
      teams: groups.F.teams,
    },
    {
      id: "G",
      name: "Group G",
      color: "from-teal-500 to-teal-700",
      teams: groups.G.teams,
    },
    {
      id: "H",
      name: "Group H",
      color: "from-orange-500 to-orange-700",
      teams: groups.H.teams,
    },
    {
      id: "I",
      name: "Group I",
      color: "from-cyan-500 to-cyan-700",
      teams: groups.I.teams,
    },
    {
      id: "J",
      name: "Group J",
      color: "from-lime-500 to-lime-700",
      teams: groups.J.teams,
    },
    {
      id: "K",
      name: "Group K",
      color: "from-amber-500 to-amber-700",
      teams: groups.K.teams,
    },
    {
      id: "L",
      name: "Group L",
      color: "from-rose-500 to-rose-700",
      teams: groups.L.teams,
    },
  ];

  useEffect(() => {
    if (tabRef.current) {
      gsap.fromTo(
        tabRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    }
  }, [activeTab]);

  return (
    <div className="h-screen bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden flex flex-col">
      <Navigation />

      {/* ヘッダー */}
      <section className="pt-16 pb-4 bg-gradient-to-r from-slate-800 to-slate-900 flex-shrink-0">
        <div className="text-center px-4">
          <h1 className="text-2xl font-bold text-white mb-2">
            FIFA WORLD CUP 2026
          </h1>
          <div className="flex justify-center space-x-2">
            <img
              src="https://flagcdn.com/ca.svg"
              alt="Canada"
              className="w-8 h-6 rounded"
            />
            <img
              src="https://flagcdn.com/mx.svg"
              alt="Mexico"
              className="w-8 h-6 rounded"
            />
            <img
              src="https://flagcdn.com/us.svg"
              alt="USA"
              className="w-8 h-6 rounded"
            />
          </div>
        </div>
      </section>

      {/* タブナビゲーション */}
      <div className="bg-slate-800 px-4 py-2 sticky top-16 z-10 flex-shrink-0">
        <div className="flex space-x-1 bg-slate-700 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-green-500 text-white"
                  : "text-gray-300 hover:text-white hover:bg-slate-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 px-4 py-6 overflow-y-auto">
        <div ref={tabRef}>
          {activeTab === "INFO" && (
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-slate-800 rounded-lg p-4 text-center border border-slate-700"
                >
                  <i
                    className={`${stat.icon} text-3xl text-green-400 mb-2`}
                  ></i>
                  <div className="text-2xl font-bold text-white">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "GROUPS" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {groupsData.map((group) => (
                  <Link
                    key={group.id}
                    to={`/group/${group.id}`}
                    className="block cursor-pointer"
                  >
                    <div
                      className={`bg-gradient-to-b ${group.color} rounded-lg p-4 transform transition-all duration-300 hover:scale-105 relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="relative z-10">
                        <h3 className="text-sm font-bold text-white mb-3 text-center">
                          {group.name}
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          {group.teams.slice(0, 4).map((team) => (
                            <div
                              key={team.id}
                              className="flex items-center space-x-1 bg-white/10 rounded p-1"
                            >
                              <span className="text-xs">{team.flag}</span>
                              <span className="text-xs text-white font-medium truncate">
                                {team.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {activeTab === "MATCHES" && (
            <div className="space-y-4">
              {[
                {
                  home: "mx",
                  away: "za",
                  homeTeam: "Mexico",
                  awayTeam: "South Africa",
                  date: "2026-06-11",
                  venue: "Mexico City",
                },
                {
                  home: "kr",
                  away: "tg",
                  homeTeam: "Korea Rep.",
                  awayTeam: "Togo",
                  date: "2026-06-11",
                  venue: "Guadalajara",
                },
                {
                  home: "ca",
                  away: "qa",
                  homeTeam: "Canada",
                  awayTeam: "Qatar",
                  date: "2026-06-12",
                  venue: "Toronto",
                },
                {
                  home: "ch",
                  away: "no",
                  homeTeam: "Switzerland",
                  awayTeam: "Norway",
                  date: "2026-06-12",
                  venue: "Vancouver",
                },
                {
                  home: "br",
                  away: "ma",
                  homeTeam: "Brazil",
                  awayTeam: "Morocco",
                  date: "2026-06-13",
                  venue: "New York",
                },
              ].map((match, index) => (
                <div
                  key={index}
                  className="bg-slate-800 rounded-lg p-4 border border-slate-700"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <img
                        src={`https://flagcdn.com/${match.home}.svg`}
                        alt={match.homeTeam}
                        className="w-8 h-6 rounded"
                      />
                      <span className="text-white font-medium text-sm">
                        {match.homeTeam}
                      </span>
                    </div>
                    <span className="text-gray-400 text-sm">VS</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-medium text-sm">
                        {match.awayTeam}
                      </span>
                      <img
                        src={`https://flagcdn.com/${match.away}.svg`}
                        alt={match.awayTeam}
                        className="w-8 h-6 rounded"
                      />
                    </div>
                  </div>
                  <div className="text-sm text-gray-400 text-center">
                    {match.date} 15:00
                  </div>
                  <div className="text-xs text-gray-500 text-center mt-1">
                    {match.venue} Stadium
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile ? <MobileHome /> : <DesktopHome />;
};

export default Home;
