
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

  const [tariffRate, setTariffRate] = useState('0');
  const [vatRate, setVatRate] = useState('10');
  const [customsFee, setCustomsFee] = useState('0');

  const num = value => Number(value) || 0;
  const qty = Math.max(1, num(quantity));

  const totalWeight = num(weight) * qty;

  const internationalShipping =
    (totalWeight / 1000) * num(shippingRate);

  const totalCNY =
    num(price) * qty +
    num(localShipping) +
    internationalShipping;

  const totalKRW = totalCNY * num(exchangeRate);
  const unitKRW = totalKRW / qty;

  // 예상 관세 및 수입 부가세
  const tariff = unitKRW * num(tariffRate) / 100;

  const importVAT =
    (unitKRW + tariff) * num(vatRate) / 100;

  // 통관비는 주문 전체 금액을 수량으로 나눔
  const unitCustomsFee = num(customsFee) / qty;

  // 상품 1개당 수입 후 원가
  const landedCost =
    unitKRW + tariff + importVAT + unitCustomsFee;

  // 국내 판매 비용
  const commission =
    num(sellingPrice) * num(commissionRate) / 100;

  const totalCost =
    landedCost + num(domesticShipping) + commission;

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
      <h1>AI 소싱 매니저</h1>
      <p>중국 수입 원가부터 국내 판매 순이익까지 계산합니다.</p>

      <h2>1. 중국 상품 비용</h2>

      {renderInput('상품 단가 (위안)', price, setPrice, '0.01')}
      {renderInput('구매 수량 (개)', quantity, setQuantity)}
      {renderInput('중국 현지 배송비 (위안)', localShipping, setLocalShipping, '0.01')}
      {renderInput('상품 1개 무게 (g)', weight, setWeight)}
      {renderInput('국제배송비 (위안/kg)', shippingRate, setShippingRate, '0.01')}
      {renderInput('위안 환율 (원)', exchangeRate, setExchangeRate)}

      <h2>2. 관세 및 통관 비용</h2>

      {renderInput('관세율 (%)', tariffRate, setTariffRate, '0.1')}
      {renderInput('수입 부가세율 (%)', vatRate, setVatRate, '0.1')}
      {renderInput('통관비 (주문 전체 원)', customsFee, setCustomsFee)}

      <h2>3. 국내 판매 비용</h2>

      {renderInput('예상 판매가격 (원)', sellingPrice, setSellingPrice)}
      {renderInput('쿠팡 판매 수수료율 (%)', commissionRate, setCommissionRate, '0.1')}
      {renderInput('국내 배송비 (원)', domesticShipping, setDomesticShipping)}

      <hr />

      <h2>4. 수입 원가 계산 결과</h2>

      <p>총 상품 무게: {totalWeight.toLocaleString()}g</p>
      <p>국제배송비: {internationalShipping.toFixed(2)}위안</p>
      <p>총 중국 비용: {totalCNY.toFixed(2)}위안</p>
      <p>상품 1개당 기본 수입 원가: {money(unitKRW)}원</p>
      <p>예상 관세: {money(tariff)}원</p>
      <p>예상 수입 부가세: {money(importVAT)}원</p>
      <p>상품 1개당 통관비: {money(unitCustomsFee)}원</p>

      <h3>상품 1개당 수입 후 원가: {money(landedCost)}원</h3>

      <hr />

      <h2>5. 최종 판매 수익</h2>

      <p>쿠팡 판매 수수료: {money(commission)}원</p>
      <p>국내 배송비: {money(domesticShipping)}원</p>
      <p>총 비용: {money(totalCost)}원</p>

      <h2>최종 예상 순이익</h2>

      <h1>{money(netProfit)}원</h1>
      <h3>예상 마진율: {margin.toFixed(1)}%</h3>

      <p style={{ color: '#777', fontSize: '12px' }}>
        ※ 관세율은 품목과 원산지 등에 따라 달라집니다.
        실제 세율을 확인해 입력하세요.
        수입 부가세 과세표준은 실제 신고 과세가격과 적용 세목에 따라 달라질 수 있습니다.
        이 계산은 단순 예상용이며 실제 세관 신고액과 다를 수 있습니다.
      </p>
    </div>
  );
}

export default CostCalculator;
