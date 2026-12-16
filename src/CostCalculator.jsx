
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

  const [targetProfit, setTargetProfit] = useState('2000');

  const num = value => Number(value) || 0;
  const qty = Math.max(1, num(quantity));
  const commission = num(commissionRate);
  const validCommission = commission >= 0 && commission < 100;

  const totalWeight = num(weight) * qty;

  const internationalShipping =
    (totalWeight / 1000) * num(shippingRate);

  const totalCNY =
    num(price) * qty +
    num(localShipping) +
    internationalShipping;

  const totalKRW = totalCNY * num(exchangeRate);
  const unitKRW = totalKRW / qty;

  const tariff = unitKRW * num(tariffRate) / 100;

  const importVAT =
    (unitKRW + tariff) * num(vatRate) / 100;

  const unitCustomsFee = num(customsFee) / qty;

  const landedCost =
    unitKRW + tariff + importVAT + unitCustomsFee;

  const commissionCost =
    num(sellingPrice) * commission / 100;

  const totalCost =
    landedCost + num(domesticShipping) + commissionCost;

  const netProfit = num(sellingPrice) - totalCost;

  const margin =
    num(sellingPrice) > 0
      ? netProfit / num(sellingPrice) * 100
      : 0;

  // 목표 순이익을 달성하기 위한 판매가격
  const requiredSellingPrice = validCommission
    ? Math.ceil(
        (landedCost + num(domesticShipping) + num(targetProfit)) /
        (1 - commission / 100)
      )
    : null;

  const requiredMargin =
    requiredSellingPrice > 0
      ? num(targetProfit) / requiredSellingPrice * 100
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
        min="0"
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
      <p>중국 수입 원가부터 판매가격과 예상 수익까지 계산합니다.</p>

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
      <p>상품 1개 기본 수입 원가: {money(unitKRW)}원</p>
      <p>예상 관세: {money(tariff)}원</p>
      <p>예상 수입 부가세: {money(importVAT)}원</p>
      <p>상품 1개당 통관비: {money(unitCustomsFee)}원</p>

      <h3>상품 1개당 수입 후 원가: {money(landedCost)}원</h3>

      <hr />

      <h2>5. 현재 판매가격 기준 수익</h2>

      <p>쿠팡 판매 수수료: {money(commissionCost)}원</p>
      <p>국내 배송비: {money(domesticShipping)}원</p>
      <p>총 비용: {money(totalCost)}원</p>
      <h3>예상 순이익: {money(netProfit)}원</h3>
      <h3>예상 마진율: {margin.toFixed(1)}%</h3>

      <hr />

      <h2>6. 목표 순이익으로 판매가격 역산</h2>

      {renderInput('원하는 상품 1개당 순이익 (원)', targetProfit, setTargetProfit)}

      {validCommission ? (
        <div>
          <h3>추천 판매가격</h3>
          <h1>{money(requiredSellingPrice)}원</h1>
          <p>목표 순이익: {money(targetProfit)}원</p>
          <p>예상 마진율: {requiredMargin.toFixed(1)}%</p>
        </div>
      ) : (
        <p>판매 수수료율은 0% 이상 100% 미만으로 입력해 주세요.</p>
      )}

      <p style={{ color: '#777', fontSize: '12px' }}>
        ※ 역산 결과는 입력한 비용을 기준으로 한 예상값입니다.
        광고비, 반품비, 기타 비용은 별도로 반영해야 합니다.
        관세와 부가세는 실제 통관 과세표준과 세율에 따라 달라질 수 있습니다.
      </p>
    </div>
  );
}

export default CostCalculator;
