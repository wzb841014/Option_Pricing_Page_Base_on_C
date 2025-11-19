from flask import Flask, request, render_template, jsonify
import math
import sys
sys.path.append(r'C:\Users\priva\AppData\Local\Programs\Python\Python313\Lib\site-packages')
print(sys.path)

from option_pricing import black_scholes_price, implied_volatility

app = Flask(__name__)


## Black-Scholes 计算函数
def black_scholes_call(S, K, T, r, sigma):
    return black_scholes_price(S, K, r, T, sigma, True)


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.json
    S = data['spot_price']
    K = data['strike_price']
    T = data['time_to_maturity']
    r = data['interest_rate']
    sigma = data['volatility']

    call_price = black_scholes_call(S, K, T, r, sigma)
    return jsonify({'call_price': call_price})


if __name__ == '__main__':
    app.run(debug=True)