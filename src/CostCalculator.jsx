
import React, { useState } from 'react';

function CostCalculator() {
  const [price, setPrice] = useState('6.70');
  const [quantity, setQuantity] = useState('1');
  const [localShipping, setLocalShipping] = useState('4.80');
  const [weight, setWeight] = useState('15');
  const [shippingRate, setShippingRate] = useState('21.50');
  const [exchangeRate, setExchangeRate] = useState('200');
  const [sellingPrice, setSellingPrice] = useState('5000');

  const [commissionRate, setCommissionRate] = useState('10.8');
  const [domesticShipping, setDomesticShipping] = useState('3000');

  const num = value => Number(value) || 0;

  const totalWeight = num(weight) * num(quantity);

  const internationalShipping =
    (totalWeight / 1000) * num(shippingRate);

  const totalCNY =
    num(price) * num(quantity) +
    num(localShipping) +
    internationalShipping;

  const unitCNY =
    num(quantity) > 0 ? totalCNY / num(quantity) : 0;

  const unitKRW = unitCNY * num(exchangeRate);
  const totalKRW = totalCNY * num(exchangeRate);

  const commission =
    num(sellingPrice) * num(commissionRate) / 100;

  const totalCost =
    unitKRW + num(domesticShipping) + commission;

  const netProfit = num(sellingPrice) - totalCost;

  const margin =
    num(sellingPrice) > 0
      ? (netProfit / num(sellingPrice)) * 100
      : 0;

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
      <p>중국 상품의 원가부터 쿠팡 예상 순이익까지 계산합니다.</p>

      <h2>1. 중국 상품 비용</h2>

      {renderInput('상품 단가 (위안)', price, setPrice, '0.01')}
      {renderInput('구매 수량 (개)', quantity, setQuantity)}
      {renderInput('중국 현지 배송비 (위안)', localShipping, setLocalShipping, '0.01')}
      {renderInput('상품 1개 무게 (g)', weight, setWeight)}
      {renderInput('국제배송비 (위안/kg)', shippingRate, setShippingRate, '0.01')}
      {renderInput('위안 환율 (원)', exchangeRate, setExchangeRate)}

      <h2>2. 국내 판매 비용</h2>

      {renderInput('예상 판매가격 (원)', sellingPrice, setSellingPrice)}
      {renderInput('쿠팡 판매 수수료율 (%)', commissionRate, setCommissionRate, '0.1')}
      {renderInput('국내 배송비 (원)', domesticShipping, setDomesticShipping)}

      <hr />

      <h2>3. 계산 결과</h2>

      <p>총 상품 무게: {totalWeight.toLocaleString()}g</p>
      <p>국제배송비: {internationalShipping.toFixed(2)}위안</p>
      <p>총 중국 비용: {totalCNY.toFixed(2)}위안</p>
      <p>총 예상 수입 원가: {money(totalKRW)}원</p>
      <p>상품 1개당 수입 원가: {money(unitKRW)}원</p>

      <hr />

      <p>쿠팡 판매 수수료: {money(commission)}원</p>
      <p>국내 배송비: {money(domesticShipping)}원</p>
      <p>상품 1개 총 비용: {money(totalCost)}원</p>

      <h2>최종 예상 수익</h2>

      <h3>순이익: {money(netProfit)}원</h3>
      <h3>마진율: {margin.toFixed(1)}%</h3>

      <p style={{ color: '#777', fontSize: '12px' }}>
        ※ 수수료율은 직접 입력해 주세요.
        관세, 부가세, 통관비, 광고비 및 기타 비용은 아직 포함되지 않았습니다.
        실제 정산 금액과 차이가 날 수 있습니다.
      </p>
    </div>
  );
}

export default CostCalculator;
