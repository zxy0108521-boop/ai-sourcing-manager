
import React, { useState } from 'react';

function ProductCompare() {
  const [exchangeRate, setExchangeRate] = useState('200');
  const [shippingRate, setShippingRate] = useState('21.50');
  const [commissionRate, setCommissionRate] = useState('10.8');
  const [domesticShipping, setDomesticShipping] = useState('3000');

  const [products, setProducts] = useState([
    {
      id: 1,
      name: '상품 A',
      price: '6.70',
      weight: '15',
      localShipping: '4.80',
      sellingPrice: '8522'
    },
    {
      id: 2,
      name: '상품 B',
      price: '8',
      weight: '20',
      localShipping: '4',
      sellingPrice: '9000'
    }
  ]);

  const num = value => Number(value) || 0;

  const updateProduct = (id, field, value) => {
    setProducts(prev =>
      prev.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addProduct = () => {
    setProducts(prev => [
      ...prev,
      {
        id: Date.now(),
        name: `상품 ${String.fromCharCode(65 + prev.length)}`,
        price: '0',
        weight: '0',
        localShipping: '0',
        sellingPrice: '0'
      }
    ]);
  };

  const removeProduct = id => {
    setProducts(prev => prev.filter(item => item.id !== id));
  };

  const calculate = item => {
    const internationalShipping =
      num(item.weight) / 1000 * num(shippingRate);

    const totalCNY =
      num(item.price) +
      num(item.localShipping) +
      internationalShipping;

    const importCost = totalCNY * num(exchangeRate);

    const commission =
      num(item.sellingPrice) * num(commissionRate) / 100;

    const totalCost =
      importCost +
      commission +
      num(domesticShipping);

    const profit = num(item.sellingPrice) - totalCost;

    const margin = num(item.sellingPrice) > 0
      ? profit / num(item.sellingPrice) * 100
      : 0;

    return { importCost, totalCost, profit, margin };
  };

  const money = value =>
    Math.round(value).toLocaleString('ko-KR');

  const inputStyle = {
    width: '100%',
    padding: '9px',
    boxSizing: 'border-box',
    marginTop: '5px',
    marginBottom: '10px'
  };

  const field = (label, value, setter) => (
    <div style={{ marginBottom: '8px' }}>
      <label>{label}</label>
      <input
        type="number"
        value={value}
        style={inputStyle}
        onFocus={e => e.target.select()}
        onChange={e => setter(e.target.value)}
      />
    </div>
  );

  return (
    <div className="workspace">
      <h1>상품 비교 분석</h1>
      <p>여러 중국 상품의 원가와 예상 수익을 비교하세요.</p>

      <h2>공통 설정</h2>

      {field('위안 환율 (원)', exchangeRate, setExchangeRate)}
      {field('국제배송비 (위안/kg)', shippingRate, setShippingRate)}
      {field('쿠팡 수수료율 (%)', commissionRate, setCommissionRate)}
      {field('국내 배송비 (원)', domesticShipping, setDomesticShipping)}

      <hr />

      <h2>비교 상품 목록</h2>

      {products.map((item, index) => {
        const result = calculate(item);

        return (
          <div
            key={item.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '10px',
              padding: '14px',
              marginBottom: '18px'
            }}
          >
            <h3>상품 {index + 1}</h3>

            <label>상품 이름</label>
            <input
              type="text"
              value={item.name}
              style={inputStyle}
              onChange={e =>
                updateProduct(item.id, 'name', e.target.value)
              }
            />

            {field('상품 단가 (위안)', item.price,
              value => updateProduct(item.id, 'price', value))}

            {field('상품 무게 (g)', item.weight,
              value => updateProduct(item.id, 'weight', value))}

            {field('중국 현지 배송비 (위안)', item.localShipping,
              value => updateProduct(item.id, 'localShipping', value))}

            {field('예상 판매가격 (원)', item.sellingPrice,
              value => updateProduct(item.id, 'sellingPrice', value))}

            <div style={{
              background: '#f3f3f3',
              padding: '12px',
              borderRadius: '8px'
            }}>
              <p>상품 수입 원가: {money(result.importCost)}원</p>
              <p>총 예상 비용: {money(result.totalCost)}원</p>
              <h3>예상 순이익: {money(result.profit)}원</h3>
              <p>예상 마진율: {result.margin.toFixed(1)}%</p>
            </div>

            <button
              onClick={() => removeProduct(item.id)}
              style={{ marginTop: '10px' }}
            >
              상품 삭제
            </button>
          </div>
        );
      })}

      <button onClick={addProduct}>
        + 비교 상품 추가
      </button>

      <p style={{ color: '#777', fontSize: '12px' }}>
        ※ 비교용 예상 계산입니다. 관세, 수입 부가세, 통관비,
        광고비 및 기타 비용은 포함하지 않았습니다.
      </p>
    </div>
  );
}

export default ProductCompare;
