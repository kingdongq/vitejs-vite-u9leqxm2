import React, { useState } from 'react';

// --- 自带美颜 CSS 样式 (无需配置，复制即用) ---
const styles = `
  :root {
    --primary: #4f46e5;
    --primary-light: #e0e7ff;
    --success: #10b981;
    --success-light: #d1fae5;
    --danger: #e11d48;
    --danger-light: #ffe4e6;
    --warning: #f59e0b;
    --warning-light: #fef3c7;
    --slate-50: #f8fafc;
    --slate-100: #f1f5f9;
    --slate-400: #94a3b8;
    --slate-600: #475569;
    --slate-800: #1e293b;
    --white: #ffffff;
  }

  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background-color: var(--slate-50);
    color: var(--slate-800);
    padding-bottom: 80px; /* 为底部导航留空 */
  }

  .app-container {
    max-width: 480px;
    margin: 0 auto;
    padding: 16px;
  }

  /* 顶部栏 */
  .header {
    background: var(--white);
    border-bottom: 1px solid var(--slate-100);
    position: sticky;
    top: 0;
    z-index: 10;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    font-weight: 800;
    box-shadow: 0 1px 2px rgba(0,0,0,0.02);
  }

  /* 卡片 */
  .card {
    background: var(--white);
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
    border: 1px solid var(--slate-100);
  }

  /* 输入框组 */
  .input-group {
    margin-bottom: 16px;
  }
  .input-label {
    display: block;
    font-size: 12px;
    font-weight: 700;
    color: var(--slate-400);
    text-transform: uppercase;
    margin-bottom: 6px;
    letter-spacing: 0.5px;
  }
  .input-wrapper {
    position: relative;
  }
  .input-prefix, .input-suffix {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    color: var(--slate-400);
    font-weight: 600;
    font-size: 14px;
  }
  .input-prefix { left: 14px; }
  .input-suffix { right: 14px; }
  
  .input-field {
    width: 100%;
    background: var(--slate-50);
    border: 2px solid transparent;
    border-radius: 12px;
    padding: 14px 16px;
    font-size: 18px;
    font-weight: 600;
    color: var(--slate-800);
    outline: none;
    transition: all 0.2s;
  }
  .input-field:focus {
    background: var(--white);
    border-color: var(--primary);
    box-shadow: 0 0 0 4px var(--primary-light);
  }
  .input-field.has-prefix { padding-left: 36px; }
  .input-field.has-suffix { padding-right: 36px; }

  /* 结果卡片 */
  .result-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .result-card {
    padding: 16px;
    border-radius: 12px;
    background: var(--slate-50);
    border: 1px solid var(--slate-100);
  }
  .result-label {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    opacity: 0.7;
    margin-bottom: 4px;
  }
  .result-value {
    font-size: 24px;
    font-weight: 800;
    line-height: 1.2;
  }
  .result-sub {
    font-size: 11px;
    margin-top: 6px;
    opacity: 0.8;
    line-height: 1.4;
  }

  /* 颜色变种 */
  .text-success { color: var(--success); }
  .text-danger { color: var(--danger); }
  .text-warning { color: var(--warning); }
  .bg-success-light { background: var(--success-light); color: #065f46; border-color: #a7f3d0; }
  .bg-danger-light { background: var(--danger-light); color: #9f1239; border-color: #fecdd3; }
  .bg-warning-light { background: var(--warning-light); color: #92400e; border-color: #fde68a; }
  
  /* 底部导航 */
  .bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background: var(--white);
    border-top: 1px solid var(--slate-100);
    display: flex;
    justify-content: space-around;
    padding: 8px 0;
    padding-bottom: max(8px, env(safe-area-inset-bottom));
    z-index: 50;
  }
  .nav-item {
    background: none;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    color: var(--slate-400);
    font-size: 10px;
    font-weight: 600;
    padding: 4px 12px;
    transition: all 0.2s;
  }
  .nav-item.active {
    color: var(--primary);
  }
  .nav-icon {
    font-size: 24px;
    margin-bottom: 2px;
    transition: transform 0.2s;
  }
  .nav-item.active .nav-icon {
    transform: translateY(-2px) scale(1.1);
  }

  /* 提示框 */
  .alert {
    background: var(--warning-light);
    border: 1px solid #fcd34d;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 20px;
    color: #92400e;
    font-size: 14px;
    line-height: 1.5;
    display: flex;
    gap: 10px;
  }
  .alert-danger {
    background: var(--danger);
    color: white;
    border: none;
    box-shadow: 0 4px 12px rgba(225, 29, 72, 0.3);
  }
  
  .total-profit-box {
    background: var(--slate-800);
    color: white;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 16px;
  }
  .flex-between {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .text-center { text-align: center; }
  
  .animate-in {
    animation: fadeIn 0.3s ease-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// --- 组件部分 ---

const Header = () => (
  <div className="header">
    <span style={{marginRight: '8px', fontSize: '24px'}}>🏪</span> 零售老板通
  </div>
);

const InputGroup = ({ label, value, onChange, prefix, suffix, type = "number", placeholder, readOnly }) => (
  <div className="input-group">
    <label className="input-label">{label}</label>
    <div className="input-wrapper">
      {prefix && <span className="input-prefix">{prefix}</span>}
      <input
        type={type}
        value={value}
        onChange={(e) => !readOnly && onChange(e.target.value)}
        readOnly={readOnly}
        className={`input-field ${prefix ? 'has-prefix' : ''} ${suffix ? 'has-suffix' : ''}`}
        placeholder={placeholder}
        style={readOnly ? {opacity: 0.7, background: '#f1f5f9'} : {}}
      />
      {suffix && <span className="input-suffix">{suffix}</span>}
    </div>
  </div>
);

const ResultCard = ({ label, value, subtext, type = "neutral" }) => {
  let className = "result-card";
  if (type === "success") className += " bg-success-light";
  if (type === "danger") className += " bg-danger-light";
  if (type === "warning") className += " bg-warning-light";

  return (
    <div className={className}>
      <div className="result-label">{label}</div>
      <div className="result-value">{value}</div>
      {subtext && <div className="result-sub">{subtext}</div>}
    </div>
  );
};

const BottomNav = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'discount', label: '避坑', icon: '⚡' },
    { id: 'simple', label: '速算', icon: '🧮' },
    { id: 'budget', label: '规划', icon: '💰' },
  ];

  return (
    <div className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
        >
          <div className="nav-icon">{tab.icon}</div>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

export default function RetailCalculator() {
  const [activeTab, setActiveTab] = useState('discount');

  // State
  const [cost, setCost] = useState('70');
  const [price, setPrice] = useState('100');
  const [baselineQuantity, setBaselineQuantity] = useState('100'); 
  const [projectedQuantity, setProjectedQuantity] = useState('120'); 
  const [discountPercent, setDiscountPercent] = useState('10');
  const [targetPrice, setTargetPrice] = useState('90'); 
  const [profitDropPercent, setProfitDropPercent] = useState(10);
  const [targetRevenue, setTargetRevenue] = useState(700000);
  const [targetNetProfit, setTargetNetProfit] = useState(70000);
  const [avgMargin, setAvgMargin] = useState(25);
  const [exRent, setExRent] = useState(15000);
  const [exLabor, setExLabor] = useState(40000);
  const [exUtilities, setExUtilities] = useState(8000);
  const [exTax, setExTax] = useState(25000);
  const [exLoss, setExLoss] = useState(5000);
  const [exMisc, setExMisc] = useState(2000);

  // Handlers
  const handleOriginalPriceChange = (val) => {
    setPrice(val);
    const p = parseFloat(val);
    const dPercent = parseFloat(discountPercent);
    if (!isNaN(p) && !isNaN(dPercent)) {
      setTargetPrice((p * (1 - dPercent / 100)).toFixed(2));
    }
  };

  const handlePercentChange = (val) => {
    setDiscountPercent(val);
    const dPercent = parseFloat(val);
    const p = parseFloat(price);
    if (!isNaN(dPercent) && !isNaN(p)) {
      setTargetPrice((p * (1 - dPercent / 100)).toFixed(2));
    }
  };

  const handleTargetPriceChange = (val) => {
    setTargetPrice(val);
    const tPrice = parseFloat(val);
    const p = parseFloat(price);
    if (!isNaN(tPrice) && !isNaN(p) && p !== 0) {
      setDiscountPercent((((p - tPrice) / p) * 100).toFixed(2));
    }
  };

  // Calculations
  const numCost = parseFloat(cost) || 0;
  const numPrice = parseFloat(price) || 0;
  const numBaselineQty = parseFloat(baselineQuantity) || 0;
  const numProjectedQty = parseFloat(projectedQuantity) || 0;
  const numTargetPrice = parseFloat(targetPrice) || 0;
  
  const originalProfit = numPrice - numCost;
  const newProfit = numTargetPrice - numCost;
  
  const totalOriginalProfit = originalProfit * numBaselineQty;
  const totalNewProfit = newProfit * numProjectedQty;
  const totalProfitDiff = totalNewProfit - totalOriginalProfit;

  const profitLossPercent = originalProfit !== 0 ? ((originalProfit - newProfit) / originalProfit) * 100 : 0;
  const volumeIncreaseNeeded = newProfit > 0 ? ((originalProfit - newProfit) / newProfit) * 100 : 999999; 
  const simpleVolumeNeeded = (profitDropPercent / (100 - profitDropPercent)) * 100;
  const cogs = targetRevenue * (1 - (avgMargin / 100));
  const grossProfit = targetRevenue - cogs;
  const totalActualExpenses = (parseFloat(exRent)||0) + (parseFloat(exLabor)||0) + (parseFloat(exUtilities)||0) + (parseFloat(exTax)||0) + (parseFloat(exLoss)||0) + (parseFloat(exMisc)||0);
  const calculatedNetProfit = grossProfit - totalActualExpenses;
  const calculatedNetProfitMargin = (calculatedNetProfit / targetRevenue) * 100;

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        <Header />
        
        <div style={{marginTop: '20px'}} className="animate-in">
          
          {/* TAB 1: 避坑 */}
          {activeTab === 'discount' && (
            <>
              <div className="alert">
                <span style={{fontSize: '20px'}}>⚠️</span>
                <div>
                  <strong>模拟大考！</strong>
                  <br/>如果不打折卖 {baselineQuantity} 个，打折后卖多少才能赚更多？
                </div>
              </div>

              <div className="card">
                <InputGroup label="进货成本 (单件)" prefix="R$" value={cost} onChange={setCost} />
                <InputGroup label="原售价 (单件)" prefix="R$" value={price} onChange={handleOriginalPriceChange} />
                
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px'}}>
                  <InputGroup label="平时销量" prefix="📦" value={baselineQuantity} onChange={setBaselineQuantity} />
                  <InputGroup label="促销预估销量" prefix="📈" value={projectedQuantity} onChange={setProjectedQuantity} />
                </div>

                <div style={{borderTop: '1px dashed #e2e8f0', margin: '20px 0'}}></div>
                <div style={{textAlign: 'center', marginBottom: '10px', fontSize: '12px', color: '#94a3b8', fontWeight: 'bold'}}>设置促销方案</div>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                  <InputGroup label="打几折 (%)" suffix="%" value={discountPercent} onChange={handlePercentChange} />
                  <InputGroup label="折后价" prefix="R$" value={targetPrice} onChange={handleTargetPriceChange} />
                </div>

                {/* 总利润对比 */}
                <div className="total-profit-box">
                  <div style={{textAlign: 'center', fontSize: '12px', opacity: 0.7, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px'}}>💰 总利润大PK 💰</div>
                  <div className="flex-between" style={{marginBottom: '8px'}}>
                    <div className="text-center">
                      <div style={{fontSize: '10px', opacity: 0.7}}>平时赚</div>
                      <div style={{fontSize: '18px', fontWeight: 'bold', color: '#34d399'}}>R$ {totalOriginalProfit.toLocaleString()}</div>
                    </div>
                    <div style={{fontSize: '20px', opacity: 0.5}}>→</div>
                    <div className="text-center">
                      <div style={{fontSize: '10px', opacity: 0.7}}>促销赚</div>
                      <div style={{fontSize: '18px', fontWeight: 'bold', color: totalNewProfit <= 0 ? '#fb7185' : '#fbbf24'}}>R$ {totalNewProfit.toLocaleString()}</div>
                    </div>
                  </div>
                  
                  <div style={{borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px', marginTop: '10px', textAlign: 'center', fontWeight: 'bold', fontSize: '14px', color: totalProfitDiff >= 0 ? '#34d399' : '#fb7185'}}>
                    {totalProfitDiff >= 0 
                      ? `🎉 策略成功！多赚 R$ ${totalProfitDiff.toLocaleString()}` 
                      : `💸 亏本！少赚 R$ ${Math.abs(totalProfitDiff).toLocaleString()}`}
                  </div>
                </div>

                <div className="result-grid">
                  <ResultCard 
                    label="单品利润损失" 
                    value={`-${profitLossPercent.toFixed(0)}%`} 
                    type="danger" 
                  />
                  <ResultCard 
                    label="保本需卖多少" 
                    value={newProfit <= 0 ? "∞" : Math.ceil(totalOriginalProfit / newProfit)} 
                    type={volumeIncreaseNeeded > 50 ? "danger" : (volumeIncreaseNeeded > 20 ? "warning" : "neutral")}
                    subtext={newProfit <= 0 ? "永远无法回本" : "至少卖到这个数"}
                  />
                </div>
              </div>

              {volumeIncreaseNeeded > 50 && newProfit > 0 && (
                <div className="alert alert-danger">
                  <span>🚫</span>
                  <div>
                    <strong>风险极高</strong>
                    <br/>销量必须翻倍才能保本，除非为了清库存或引流，否则不要做。
                  </div>
                </div>
              )}
            </>
          )}

          {/* TAB 2: 速算 */}
          {activeTab === 'simple' && (
            <>
              <div className="card" style={{background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', color: 'white', border: 'none'}}>
                <h3 style={{margin: '0 0 8px 0', fontSize: '18px'}}>🧮 利润/销量 跷跷板</h3>
                <p style={{margin: 0, fontSize: '13px', opacity: 0.9, lineHeight: 1.5}}>
                  商业铁律：当你的单品利润降低时，你必须卖出更多的货才能维持总收益不变。
                </p>
              </div>

              <div className="card">
                <InputGroup 
                  label="单品利润降低了多少？" 
                  suffix="%" 
                  value={profitDropPercent} 
                  onChange={setProfitDropPercent} 
                />
                
                <div style={{textAlign: 'center', padding: '20px'}}>
                  <div style={{fontSize: '40px', marginBottom: '10px'}}>↗️</div>
                  <div style={{color: '#64748b', fontSize: '14px', fontWeight: 'bold'}}>销量必须至少增长</div>
                  <div style={{fontSize: '48px', fontWeight: '900', color: '#1e293b', letterSpacing: '-2px'}}>
                    {simpleVolumeNeeded.toFixed(1)}<span style={{fontSize: '24px', color: '#94a3b8', fontWeight: 'bold'}}>%</span>
                  </div>
                  <div style={{marginTop: '10px', background: '#f1f5f9', display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', color: '#64748b'}}>
                    即：平时卖10件，现在要卖 {(10 * (1 + simpleVolumeNeeded/100)).toFixed(1)} 件
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 3: 规划 */}
          {activeTab === 'budget' && (
            <>
              <div className="card">
                <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', fontWeight: 'bold', color: '#1e293b'}}>
                  <div style={{width: '4px', height: '20px', background: '#4f46e5', borderRadius: '4px'}}></div>
                  第一步：目标设定
                </div>
                <InputGroup label="月目标营业额" prefix="R$" value={targetRevenue} onChange={setTargetRevenue} />
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                  <InputGroup label="综合毛利率 (%)" suffix="%" value={avgMargin} onChange={setAvgMargin} />
                  <InputGroup label="期望净利润" prefix="R$" value={targetNetProfit} onChange={setTargetNetProfit} />
                </div>
                
                <div style={{background: '#f8fafc', padding: '12px', borderRadius: '12px', marginTop: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', border: '1px solid #e2e8f0'}}>
                  <div>
                    <div style={{fontSize: '10px', color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase'}}>付给供应商</div>
                    <div style={{fontSize: '16px', fontWeight: 'bold', color: '#475569'}}>R$ {(cogs/1000).toFixed(1)}k</div>
                  </div>
                  <div>
                    <div style={{fontSize: '10px', color: '#818cf8', fontWeight: 'bold', textTransform: 'uppercase'}}>可用毛利</div>
                    <div style={{fontSize: '18px', fontWeight: 'bold', color: '#4f46e5'}}>R$ {(grossProfit/1000).toFixed(1)}k</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', fontWeight: 'bold', color: '#1e293b'}}>
                  <div style={{width: '4px', height: '20px', background: '#e11d48', borderRadius: '4px'}}></div>
                  第二步：实际支出
                </div>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                  <InputGroup label="房租" prefix="R$" value={exRent} onChange={setExRent} />
                  <InputGroup label="人工" prefix="R$" value={exLabor} onChange={setExLabor} />
                  <InputGroup label="水电网" prefix="R$" value={exUtilities} onChange={setExUtilities} />
                  <InputGroup label="税费" prefix="R$" value={exTax} onChange={setExTax} />
                  <InputGroup label="损耗" prefix="R$" value={exLoss} onChange={setExLoss} />
                  <InputGroup label="杂费" prefix="R$" value={exMisc} onChange={setExMisc} />
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #f1f5f9'}}>
                  <span style={{fontSize: '14px', fontWeight: 'bold', color: '#64748b'}}>总支出合计</span>
                  <span style={{fontSize: '20px', fontWeight: 'bold', color: '#e11d48'}}>- R$ {totalActualExpenses.toLocaleString()}</span>
                </div>
              </div>

              <div style={{
                background: calculatedNetProfit > 0 ? '#10b981' : '#e11d48',
                color: 'white',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <div className="flex-between" style={{marginBottom: '16px'}}>
                  <div>
                    <div style={{fontSize: '14px', opacity: 0.9, marginBottom: '4px'}}>最终月净利润</div>
                    <div style={{fontSize: '36px', fontWeight: '900', letterSpacing: '-1px'}}>R$ {calculatedNetProfit.toLocaleString()}</div>
                  </div>
                  <div style={{fontSize: '32px'}}>
                    {calculatedNetProfit >= targetNetProfit ? '✅' : '❌'}
                  </div>
                </div>
                
                <div style={{fontSize: '14px', fontWeight: '600', opacity: 0.9, marginBottom: '20px'}}>
                  实际净利率: {calculatedNetProfitMargin.toFixed(1)}%
                </div>

                <div style={{background: 'rgba(0,0,0,0.1)', padding: '12px', borderRadius: '12px'}}>
                  <div style={{fontSize: '10px', textTransform: 'uppercase', opacity: 0.7, fontWeight: 'bold', marginBottom: '4px'}}>目标达成情况</div>
                  <div style={{fontWeight: 'bold'}}>
                    {calculatedNetProfit >= targetNetProfit 
                      ? `恭喜！比目标多赚 R$ ${(calculatedNetProfit - targetNetProfit).toLocaleString()}` 
                      : `未达标，还差 R$ ${(targetNetProfit - calculatedNetProfit).toLocaleString()}`}
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </>
  );
}