
import React, { useState } from 'react';

function CostCalculator() {
  const [price, setPrice] = useState('6.70');
  const [quantity, setQuantity] = useState('1');
  const [localShipping, setLocalShipping] = useState('4.80');
  const [weight, setWeight] = useState('15');
  const [shippingRate, setShippingRate] = useState('21.50');
  const [exchangeRate, setExchangeRate] = useState('200');
  const [sellingPrice, setSellingPrice] = useState('5000');

  const number = value => Number(value) || 0;

  const totalWeight = number(weight) * number(quantity);
  const internationalShipping =
    (totalWeight / 1000) * number(shippingRate);

  const totalCNY =
    number(price) * number(quantity) +
    number(localShipping) +
    internationalShipping;

  const unitCNY =
    number(quantity) > 0 ? totalCNY / number(quantity) : 0;

  const unitKRW = unitCNY * number(exchangeRate);
  const totalKRW = totalCNY * number(exchangeRate);
  const profit = number(sellingPrice) - unitKRW;

  const money = value =>
    Math.round(value).toLocaleString('ko-KR');

  const inputStyle = {
    display: 'block',
    width: '100%',
    padding: '10px',
    margin: '6px 0 16px',
    boxSizing: 'border-box'
  };

  const renderInput = (label, value, setter, step = '1') => (
    <div>
      <label>{label}</label>
      <input
        type="number"
        step={step}
        value={value}
        style={inputStyle}
        onFocus={e => e.target.select()}
        onChange={e => setter(e.target.value)}
      />
    </div>
  );

  return (
    <div className="workspace">
      <h1>판매가격 계산</h1>
      <p>중국 상품의 구매 원가와 예상 수익을 계산합니다.</p>

      {renderInput('중국 상품 단가 (위안)', price, setPrice, '0.01')}
      {renderInput('구매 수량 (개)', quantity, setQuantity)}
      {renderInput('중국 현지 배송비 (위안)', localShipping, setLocalShipping, '0.01')}
      {renderInput('상품 1개 무게 (g)', weight, setWeight)}
      {renderInput('한국 국제배송비 (위안/kg)', shippingRate, setShippingRate, '0.01')}
      {renderInput('위안 환율 (원)', exchangeRate, setExchangeRate)}
      {renderInput('예상 판매가격 (원)', sellingPrice, setSellingPrice)}

      <hr />

      <h2>계산 결과</h2>

      <p>총 상품 무게: {totalWeight.toLocaleString()}g</p>
      <p>국제배송비: {internationalShipping.toFixed(2)}위안</p>
      <p>총 중국 비용: {totalCNY.toFixed(2)}위안</p>
      <p>총 예상 원가: {money(totalKRW)}원</p>
      <p>상품 1개당 예상 원가: {money(unitKRW)}원</p>
      <p>예상 판매가격: {money(sellingPrice)}원</p>

      <h3>예상 차액: {money(profit)}원</h3>

      <p style={{ color: '#777', fontSize: '12px' }}>
        ※ 관세, 부가세, 통관비, 포장비, 플랫폼 수수료 및 국내 배송비는
        포함되지 않았습니다.
      </p>
    </div>
  );
}

export default CostCalculator;
