import React, { useState } from 'react';
function App() {
  const [page, setPage] = useState('dashboard');
  const [productUrl, setProductUrl] = useState('');
  const [message, setMessage] = useState('');
  const [savedProducts, setSavedProducts] = useState([]);
  const marketplaces = [
    { name: '핀둬둬', domains: ['yangkeduo.com', 'pinduoduo.com'] },
    { name: '1688', domains: ['1688.com'] },
    { name: '타오바오', domains: ['taobao.com'] },
    { name: '티몰', domains: ['tmall.com'] },
    { name: '알리바바', domains: ['alibaba.com'] },
    { name: '징둥', domains: ['jd.com', 'jd.hk'] }
  ];
  function analyzeProduct() {
    const input = productUrl.trim();
    if (!input) {
      setMessage('상품 링크를 입력해 주세요.');
      return;
    }
    let url;
    try {
      url = new URL(
        input.startsWith('http') ? input : `https://${input}`
      );
    } catch {
      setMessage('올바른 상품 링크를 입력해 주세요.');
      return;
    }
    const hostname = url.hostname.toLowerCase();
    const marketplace = marketplaces.find(item =>
      item.domains.some(domain =>
        hostname === domain || hostname.endsWith('.' + domain)
      )
    );
    if (!marketplace) {
      setMessage('지원하지 않는 쇼핑몰 링크입니다.');
      return;
    }
    const product = {
      id: Date.now(),
      name: marketplace.name + ' 상품',
      platform: marketplace.name,
      url: url.href,
      date: new Date().toLocaleDateString('ko-KR')
    };
    setSavedProducts(prev => [product, ...prev]);
    setMessage(
      `${marketplace.name} 링크를 확인했어요. 상품 정보 자동 조회는 API 연결 후 이용할 수 있어요.`
    );
    setProductUrl('');
  }
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>AI SOURCING</h2>
        <p>소싱 매니저</p>
        <button onClick={() => setPage('dashboard')}>
          대시보드
        </button>
        <button onClick={() => setPage('popular')}>
          인기상품 발굴
        </button>
        <button onClick={() => setPage('translate')}>
          상품 번역
        </button>
        <button onClick={() => setPage('price')}>
          판매가격 계산
        </button>
        <button onClick={() => setPage('detail')}>
          상세페이지 제작
        </button>
        <button onClick={() => setPage('manage')}>
          소싱 상품 관리
        </button>
      </aside>
      <main className="main">
        {page === 'dashboard' && (
          <>
            <section className="welcome">
              <h1>해외상품 소싱</h1>
              <p>
                중국 쇼핑몰 상품을 쉽고 편리하게 관리하세요.
              </p>
            </section>
            <section className="workspace">
              <h2>상품 링크 분석</h2>
              <p>
                핀둬둬, 1688, 타오바오 등 상품 링크를 입력하세요.
              </p>
              <input
                type="text"
                value={productUrl}
                onChange={e => setProductUrl(e.target.value)}
                placeholder="중국 쇼핑몰 상품 링크 붙여넣기"
              />
              <button onClick={analyzeProduct}>
                상품 링크 확인하기
              </button>
              {message && <p>{message}</p>}
            </section>
            <section className="feature-grid">
              <div>
                <h3>상품 발굴</h3>
                <p>중국 인기상품 찾기</p>
              </div>
              <div>
                <h3>상품 번역</h3>
                <p>중국어 상품정보 한국어 번역</p>
              </div>
              <div>
                <h3>가격 계산</h3>
                <p>원가와 판매가격 계산</p>
              </div>
              <div>
                <h3>상품 관리</h3>
                <p>저장한 소싱 상품 관리</p>
              </div>
            </section>
          </>
        )}
        {page === 'manage' && (
          <section className="workspace">
            <h1>소싱 상품 관리</h1>
            {savedProducts.length === 0 ? (
              <p>저장된 상품이 없습니다.</p>
            ) : (
              savedProducts.map(product => (
                <div key={product.id}>
                  <h3>{product.platform}</h3>
                  <p>{product.name}</p>
                  <p>{product.date}</p>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    상품 링크 열기
                  </a>
                </div>
              ))
            )}
          </section>
        )}
        {page !== 'dashboard' && page !== 'manage' && (
          <section className="workspace">
            <h1>
              {page === 'popular' && '인기상품 발굴'}
              {page === 'translate' && '상품 번역'}
              {page === 'price' && '판매가격 계산'}
              {page === 'detail' && '상세페이지 제작'}
            </h1>
            <p>기능을 준비하고 있어요.</p>
          </section>
        )}
      </main>
    </div>
  );
}
export default App;
