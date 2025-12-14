import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Navigation from '../../components/base/Navigation';
import GroupCard from '../../components/base/GroupCard';
import { groups } from '../../mocks/worldcup-data';

const GroupSchedule = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
    }

    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.group-card');
      gsap.fromTo(cards,
        { opacity: 0, y: 50, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.6, 
          stagger: 0.1, 
          delay: 0.3,
          ease: "power2.out" 
        }
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headerRef} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              グループステージ
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              FIFA World Cup 2026の12グループの詳細な順位表と試合結果をご確認ください
            </p>
          </div>

          <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Object.entries(groups).map(([groupId, groupData], index) => (
              <div key={groupId} className="group-card">
                <GroupCard
                  groupId={groupId}
                  groupName={groupData.name}
                  teams={groupData.teams}
                  index={index}
                />
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              大会情報
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-calendar-line text-2xl text-emerald-600"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">開催期間</h3>
                <p className="text-gray-600">2026年6月12日 - 7月19日</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-map-pin-line text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">開催国</h3>
                <p className="text-gray-600">🇺🇸 アメリカ<br />🇨🇦 カナダ<br />🇲🇽 メキシコ</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-trophy-line text-2xl text-purple-600"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">参加チーム数</h3>
                <p className="text-gray-600">48チーム<br />（史上最大規模）</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupSchedule;