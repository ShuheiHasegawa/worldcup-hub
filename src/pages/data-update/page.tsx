import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/base/Navigation';
import { groups } from '../../mocks/worldcup-data';
import { getGekisakaSearchUrl, getCountrySearchInfo } from '../../utils/getGekisakaUrl';

const DataUpdate = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  // 全チームを取得
  const allTeams = Object.entries(groups).flatMap(([groupId, group]) => 
    group.teams.map(team => ({
      ...team,
      groupId,
      groupName: group.name
    }))
  );

  const handleOpenSearch = (countryId: string) => {
    const url = getGekisakaSearchUrl(countryId);
    if (url) {
      window.open(url, '_blank');
    }
  };

  const selectedCountryInfo = selectedCountry ? getCountrySearchInfo(selectedCountry) : null;
  const searchUrl = selectedCountry ? getGekisakaSearchUrl(selectedCountry) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              データ更新ツール
            </h1>
            <p className="text-gray-600">
              ゲキサカから各国代表の最新メンバー情報を取得して更新できます
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">使い方</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>下のリストから更新したい国を選択</li>
              <li>「ゲキサカで検索」ボタンをクリックしてGoogle検索を開く</li>
              <li>検索結果から最新のメンバーリスト記事を開く</li>
              <li>記事の内容を確認して、<code className="bg-gray-100 px-2 py-1 rounded text-sm">src/mocks/worldcup-data.ts</code>を更新</li>
            </ol>
          </div>

          {/* 国選択 */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">国を選択</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {allTeams.map((team) => {
                const countryInfo = getCountrySearchInfo(team.id);
                const hasSearchUrl = getGekisakaSearchUrl(team.id) !== null;
                
                return (
                  <button
                    key={team.id}
                    onClick={() => setSelectedCountry(team.id)}
                    className={`p-4 border-2 rounded-lg transition-all cursor-pointer ${
                      selectedCountry === team.id
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300 hover:bg-gray-50'
                    } ${!hasSearchUrl ? 'opacity-50' : ''}`}
                    disabled={!hasSearchUrl}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-2xl">{team.flag}</span>
                      <span className="font-medium text-gray-900">{team.name}</span>
                    </div>
                    {countryInfo && (
                      <p className="text-xs text-gray-500">検索: {countryInfo.searchQuery}</p>
                    )}
                    {!hasSearchUrl && (
                      <p className="text-xs text-red-500 mt-1">検索URL未設定</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 選択された国の詳細 */}
          {selectedCountry && selectedCountryInfo && searchUrl && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {selectedCountryInfo.countryName}代表の情報更新
              </h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">検索クエリ:</p>
                  <p className="font-medium text-gray-900">{selectedCountryInfo.searchQuery}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">検索URL:</p>
                  <div className="flex items-center space-x-2">
                    <a
                      href={searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 underline break-all"
                    >
                      {searchUrl}
                    </a>
                    <button
                      onClick={() => handleOpenSearch(selectedCountry)}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-external-link-line mr-2"></i>
                      ゲキサカで検索
                    </button>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-bold text-blue-900 mb-2">更新手順</h3>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                    <li>上記の「ゲキサカで検索」ボタンをクリック</li>
                    <li>検索結果から最新のメンバーリスト記事を開く</li>
                    <li>記事内のメンバー情報を確認</li>
                    <li>
                      <code className="bg-blue-100 px-1 py-0.5 rounded">
                        src/mocks/worldcup-data.ts
                      </code>
                      の該当チームのデータを更新
                    </li>
                    <li>必要に応じて翻訳ファイル（
                      <code className="bg-blue-100 px-1 py-0.5 rounded">
                        src/i18n/local/ja/players.ts
                      </code>
                      と
                      <code className="bg-blue-100 px-1 py-0.5 rounded">
                        src/i18n/local/en/players.ts
                      </code>
                      ）も更新
                    </li>
                  </ol>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-bold text-yellow-900 mb-2">注意事項</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800">
                    <li>ゲキサカの利用規約を遵守してください</li>
                    <li>情報の正確性を確認してから更新してください</li>
                    <li>最新のメンバーリストを確認してください</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataUpdate;

