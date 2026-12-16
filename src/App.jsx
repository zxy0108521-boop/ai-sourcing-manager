
import React, { useState } from 'react';
import CostCalculator from './CostCalculator';
import ProductCompare from './ProductCompare';

function App() {
  const [page, setPage] = useState('dashboard');
  const [productUrl, setProductUrl] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [savedProducts, setSavedProducts] = useState([]);

  async function analyzeProduct() {
    const input = productUrl.trim();

    if (!input) {
      setMessage('상품 링크를 입력해 주세요.');
      return;
    }

    setLoading(true);
    setMessage('상품 정보를 조회하고 있어요...');
    setResult(null);

    try {
      const response = await fetch('/api/product', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: input })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(
          data.result?.msg ||
          data.message ||
          data.error ||
          '상품 조회에 실패했어요.'
        );
        setResult(data);
        return;
      }

      setResult(data);
      setMessage('상품 정보를 가져왔어요!');

      setSavedProducts(prev => [
        {
          id: Date.now(),
          platform: data.platform,
          url: input,
          date: new Date().toLocaleDateString('ko-KR'),
          product: data.product
        },
        ...prev
      ]);

    } catch (error) {
      setMessage('서버 연결에 실패했어요. 배포 상태를 확인해 주세요.');
    } finally {
      setLoading(false);
    }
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

        <button onClick={() => setPage('compare')}>
          상품 비교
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
              <h2>상품 자동 조회</h2>
              <p>
                핀둬둬 또는 1688 상품 링크를 입력하세요.
              </p>

              <input
                type="text"
                value={productUrl}
                onChange={e => setProductUrl(e.target.value)}
                placeholder="상품 링크 붙여넣기"
              />

              <button
                onClick={analyzeProduct}
                disabled={loading}
              >
                {loading ? '조회 중...' : '상품 정보 가져오기'}
              </button>

              {message && <p>{message}</p>}

              {result && (
                <div className="workspace">
                  <h3>조회 결과</h3>
                  <pre style={{
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                    fontSize: '12px'
                  }}>
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </div>
              )}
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
                <h3>상품 비교</h3>
                <p>여러 상품의 수익성 비교</p>
              </div>

              <div>
                <h3>상품 관리</h3>
                <p>저장한 소싱 상품 관리</p>
              </div>
            </section>
          </>
        )}

        {page === 'price' && (
          <section className="workspace">
            <h1>판매가격 및 원가 계산</h1>
            <CostCalculator />
          </section>
        )}

        {page === 'compare' && (
          <section className="workspace">
            <ProductCompare />
          </section>
        )}

        {page === 'manage' && (
          <section className="workspace">
            <h1>소싱 상품 관리</h1>

            {savedProducts.length === 0 ? (
              <p>저장된 상품이 없습니다.</p>
            ) : (
              savedProducts.map(item => (
                <div key={item.id}>
                  <h3>{item.platform}</h3>
                  <p>{item.date}</p>
                  <a
                    href={item.url}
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

        {page !== 'dashboard' &&
         page !== 'manage' &&
         page !== 'price' &&
         page !== 'compare' && (
          <section className="workspace">
            <h1>
              {page === 'popular' && '인기상품 발굴'}
              {page === 'translate' && '상품 번역'}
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
