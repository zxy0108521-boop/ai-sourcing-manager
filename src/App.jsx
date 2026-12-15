
import React, { useState } from 'react';
import {
  Search, Languages, Calculator, FileImage,
  TrendingUp, Package, ChevronRight, Globe,
  ShoppingBag, Sparkles
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [productUrl, setProductUrl] = useState('');
  const [message, setMessage] = useState('');
  const [savedProducts, setSavedProducts] = useState([]);

  const menu = [
    { id: 'home', name: '대시보드', icon: ShoppingBag },
    { id: 'search', name: '인기상품 발굴', icon: TrendingUp },
    { id: 'translate', name: '상품 번역', icon: Languages },
    { id: 'price', name: '판매가격 계산', icon: Calculator },
    { id: 'detail', name: '상세페이지 제작', icon: FileImage },
    { id: 'manage', name: '소싱 상품 관리', icon: Package }
  ];

  function analyzeProduct() {
    const url = productUrl.trim();

    if (!url) {
      setMessage('1688 상품 링크를 먼저 입력해 주세요.');
      return;
    }

    if (!/^https?:\/\/.+/i.test(url) ||
        !/1688\.com/i.test(url)) {
      setMessage('올바른 1688 상품 링크를 입력해 주세요.');
      return;
    }

    setSavedProducts(prev => {
      if (prev.some(item => item.url === url)) return prev;
      return [...prev, { url, date: new Date().toLocaleDateString('ko-KR') }];
    });

    setMessage('상품 링크가 저장됐어요. 실제 상품 정보 분석은 API 연결 후 사용할 수 있어요.');
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Sparkles /></div>
          <div>
            <h2>AI 소싱 매니저</h2>
            <span>OVERSEAS SOURCING</span>
          </div>
        </div>

        <nav>
          {menu.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={activeTab === item.id ? 'active' : ''}
                onClick={() => {
                  setActiveTab(item.id);
                  setMessage('');
                }}
              >
                <Icon size={19} />
                {item.name}
                <ChevronRight size={15} />
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <Globe size={17} /> 한국어 · KRW
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <span className="eyebrow">SMART SOURCING ASSISTANT</span>
            <h1>{menu.find(m => m.id === activeTab)?.name}</h1>
          </div>
          <div className="version">VERSION 1.1</div>
        </header>

        {activeTab === 'home' && (
          <>
            <section className="welcome">
              <span className="welcome-tag">AI PRODUCT ASSISTANT</span>
              <h2>해외상품 소싱,<br />이제 AI와 함께 시작하세요.</h2>
              <p>상품 발굴부터 번역, 가격 분석, 상세페이지까지 한곳에서.</p>

              <div className="search-box">
                <Search size={21} />
                <input
                  value={productUrl}
                  onChange={e => {
                    setProductUrl(e.target.value);
                    setMessage('');
                  }}
                  placeholder="1688 상품 링크를 입력하세요"
                />
                <button onClick={analyzeProduct}>분석 시작</button>
              </div>
              {message && <p role="status">{message}</p>}
            </section>

            <h3 className="section-title">주요 기능</h3>
            <section className="feature-grid">
              {menu.slice(1).map(item => {
                const Icon = item.icon;
                return (
                  <button
                    className="feature"
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                  >
                    <div className="feature-icon"><Icon size={23} /></div>
                    <strong>{item.name}</strong>
                    <span>AI 도구 바로가기</span>
                    <ChevronRight size={17} />
                  </button>
                );
              })}
            </section>
          </>
        )}

        {activeTab !== 'home' && (
          <section className="workspace">
            <div className="workspace-icon">
              {React.createElement(menu.find(m => m.id === activeTab).icon, { size: 32 })}
            </div>
            <h2>{menu.find(m => m.id === activeTab).name}</h2>

            {activeTab === 'manage' ? (
              <>
                <p>저장한 소싱 상품 링크</p>
                {savedProducts.length === 0 ? (
                  <p>아직 저장된 상품이 없습니다.</p>
                ) : (
                  savedProducts.map((item, index) => (
                    <div key={index}>
                      <p>{item.url}</p>
                      <small>저장일: {item.date}</small>
                    </div>
                  ))
                )}
              </>
            ) : (
              <>
                <p>이 기능은 다음 개발 단계에서 연결할 예정입니다.</p>
                <div className="input-area">
                  <label>상품 링크 또는 상품 정보</label>
                  <input
                    value={productUrl}
                    onChange={e => setProductUrl(e.target.value)}
                    placeholder="상품 주소를 입력하세요"
                  />
                  <button onClick={analyzeProduct}>
                    <Sparkles size={17} /> 상품 링크 확인
                  </button>
                  {message && <p role="status">{message}</p>}
                </div>
              </>
            )}
          </section>
        )}

        <footer>AI SOURCING MANAGER · 2026</footer>
      </main>
    </div>
  );
}
