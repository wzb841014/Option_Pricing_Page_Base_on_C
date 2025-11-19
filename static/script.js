document.getElementById('option-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const S = parseFloat(document.getElementById('spot-price').value); // 现货价格
    const K = parseFloat(document.getElementById('strike-price').value); // 行权价格
    const r = parseFloat(document.getElementById('interest-rate').value); // 无风险利率
    const T = parseFloat(document.getElementById('time-to-maturity').value); // 到期时间
    const sigma = parseFloat(document.getElementById('volatility').value); // 波动率

    // 发送 POST 请求
    fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            spot_price: S,
            strike_price: K,
            interest_rate: r,
            time_to_maturity: T,
            volatility: sigma
        })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('result').innerText = `Call 期权价格: ${data.call_price.toFixed(2)}`;
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('result').innerText = '计算失败，请重试。';
    });
});