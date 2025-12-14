import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Navigation from '../../components/base/Navigation';
import { useTimeZone } from '../../hooks/useTimeZone';
import { useTranslation } from 'react-i18next';

const Settings = () => {
  const { i18n } = useTranslation();
  const { currentTimeZone, changeTimeZone, availableTimeZones, getTimeZoneInfo } = useTimeZone();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  
  const headerRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
    }

    if (settingsRef.current) {
      const settingCards = settingsRef.current.querySelectorAll('.setting-card');
      gsap.fromTo(settingCards,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1, 
          delay: 0.3,
          ease: "power2.out" 
        }
      );
    }

    // Load saved preferences
    const savedNotifications = localStorage.getItem('worldcup-notifications');
    const savedDarkMode = localStorage.getItem('worldcup-dark-mode');
    
    if (savedNotifications) setNotifications(JSON.parse(savedNotifications));
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode));
  }, []);

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
    localStorage.setItem('worldcup-language', language);
  };

  const handleNotificationChange = (enabled: boolean) => {
    setNotifications(enabled);
    localStorage.setItem('worldcup-notifications', JSON.stringify(enabled));
  };

  const handleDarkModeChange = (enabled: boolean) => {
    setDarkMode(enabled);
    localStorage.setItem('worldcup-dark-mode', JSON.stringify(enabled));
  };

  const languages = [
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headerRef} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              設定
            </h1>
            <p className="text-xl text-gray-600">
              アプリの表示設定やお好みをカスタマイズできます
            </p>
          </div>

          <div ref={settingsRef} className="space-y-6">
            {/* タイムゾーン設定 */}
            <div className="setting-card bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <i className="ri-time-line text-2xl text-emerald-600"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">タイムゾーン設定</h2>
                  <p className="text-gray-600">試合時間の表示形式を選択してください</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {availableTimeZones.map((tz) => (
                  <label key={tz.zone} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="timezone"
                      value={tz.zone}
                      checked={currentTimeZone === tz.zone}
                      onChange={(e) => changeTimeZone(e.target.value as any)}
                      className="w-4 h-4 text-emerald-600"
                    />
                    <div>
                      <p className="font-medium text-gray-900">{tz.name}</p>
                      <p className="text-sm text-gray-500">{tz.identifier}</p>
                    </div>
                  </label>
                ))}
              </div>
              
              <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
                <p className="text-sm text-emerald-700">
                  <i className="ri-information-line mr-2"></i>
                  現在の設定: <strong>{getTimeZoneInfo().name}</strong>
                </p>
              </div>
            </div>

            {/* 言語設定 */}
            <div className="setting-card bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i className="ri-global-line text-2xl text-blue-600"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">言語設定</h2>
                  <p className="text-gray-600">アプリの表示言語を変更できます</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`flex items-center space-x-3 p-3 border rounded-lg transition-colors cursor-pointer ${
                      i18n.language === lang.code
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-xl">{lang.flag}</span>
                    <span className="font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 通知設定 */}
            <div className="setting-card bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i className="ri-notification-line text-2xl text-purple-600"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">通知設定</h2>
                  <p className="text-gray-600">試合開始や結果更新の通知設定</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">試合開始通知</p>
                    <p className="text-sm text-gray-500">お気に入りチームの試合開始15分前に通知</p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications}
                      onChange={(e) => handleNotificationChange(e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      notifications ? 'bg-emerald-600' : 'bg-gray-200'
                    }`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* 表示設定 */}
            <div className="setting-card bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-palette-line text-2xl text-orange-600"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">表示設定</h2>
                  <p className="text-gray-600">アプリの見た目をカスタマイズ</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">ダークモード</p>
                    <p className="text-sm text-gray-500">暗い背景でアプリを表示（開発中）</p>
                  </div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={darkMode}
                      onChange={(e) => handleDarkModeChange(e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      darkMode ? 'bg-emerald-600' : 'bg-gray-200'
                    }`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        darkMode ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* アプリ情報 */}
            <div className="setting-card bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <i className="ri-information-line text-2xl text-gray-600"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">アプリ情報</h2>
                  <p className="text-gray-600">バージョンやサポート情報</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">バージョン</span>
                  <span className="font-medium text-gray-900">1.0.0</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">最終更新</span>
                  <span className="font-medium text-gray-900">2024年1月</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">開発者</span>
                  <span className="font-medium text-gray-900">FIFA 2026 Team</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;