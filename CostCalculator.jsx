
import React, { useState } from "react";

export default function CostCalculator() {
  const [price, setPrice] = useState(6.70);
  const [quantity, setQuantity] = useState(1);
  const [localShipping, setLocalShipping] = useState(4.80);
  const [weight, setWeight] = useState(15);
  const [shippingRate, setShippingRate] = useState(21.50);
  const [exchangeRate, setExchangeRate] = useState(200);
  const [sellingPrice, setSellingPrice] = useState(5000);

  const totalWeight = weight * quantity;
  const internationalShipping =
    (totalWeight / 1000) * shippingRate;

  const totalCNY =
    price * quantity +
    localShipping +
    internationalShipping;

  const unitCNY = totalCNY / quantity;
  const unitKRW = unitCNY * exchangeRate;
  const totalKRW = totalCNY * exchangeRate;

  const profit = sellingPrice - unitKRW;

  return (
    <div style={{
      padding: 24,
      borderRadius: 16,
      background: "#fff",
      color: "#222",
      maxWidth: 600,
      margin: "20px auto"
    }}>
      <h2>📦 AI 상품 원가 계산기</h2>

      <label>상품 단가 (위안)</label>
      <input type="number" value={price}
        onChange={e => setPrice(Number(e.target.value))} />

      <label>구매 수량 (개)</label>
      <input type="number" min="1" value={quantity}
        onChange={e => setQuantity(Math.max(1, Number(e.target.value)))} />

      <label>중국 현지 배송비 (위안)</label>
      <input type="number" value={localShipping}
        onChange={e => setLocalShipping(Number(e.target.value))} />

      <label>상품 1개 무게 (g)</label>
      <input type="number" value={weight}
        onChange={e => setWeight(Number(e.target.value))} />

      <label>한국 국제배송비 (위안/kg)</label>
      <input type="number" value={shippingRate}
        onChange={e => setShippingRate(Number(e.target.value))} />

      <label>환율 (원/위안)</label>
      <input type="number" value={exchangeRate}
        onChange={e => setExchangeRate(Number(e.target.value))} />

      <label>예상 판매가 (원)</label>
      <input type="number" value={sellingPrice}
        onChange={e => setSellingPrice(Number(e.target.value))} />

      <hr />

      <h3>계산 결과</h3>
      <p>총 무게: {totalWeight.toFixed(1)}g</p>
      <p>국제배송비: ¥{internationalShipping.toFixed(4)}</p>
      <p>총 매입금액: ¥{totalCNY.toFixed(4)}</p>
      <h3>개당 원가: ₩{unitKRW.toLocaleString("ko-KR", {maximumFractionDigits: 0})}</h3>
      <p>전체 예상 원가: ₩{totalKRW.toLocaleString("ko-KR", {maximumFractionDigits: 0})}</p>
      <h3>판매가 기준 차액: ₩{profit.toLocaleString("ko-KR", {maximumFractionDigits: 0})}</h3>
      <small>※ 판매 수수료, 세금, 통관비, 국내 배송비 제외</small>
    </div>
  );
}
