# Known answers

Use these to prove a calculation before trusting it with real prices. The [sample prices](../examples/sample-prices.json) are 60 invented days, from 1 January to 1 March 2026. They describe no real asset, so never quote these results as evidence about one.

Every case starts with $1,000, a fee of 0.10% and slippage of 0.20%, and follows the [accounting rules](accounting-rules.md).

## All 60 days

| Figure | Buy and hold | $100 every 7 days | 5-day average | Buy and hold, $500 deposited on 21 January |
| --- | ---: | ---: | ---: | ---: |
| Paid in | $1,000.00 | $1,000.00 | $1,000.00 | $1,500.00 |
| Final value | $1,554.16 | $1,266.89 | $429.18 | $2,274.72 |
| Profit | $554.16 | $266.89 | -$570.82 | $774.72 |
| Time-weighted return | 55.42% | 26.69% | -57.08% | 55.27% |
| Largest fall | 17.50% | 9.15% | 57.08% | 17.50% |
| Fees | $1.00 | $0.90 | $11.27 | $1.50 |
| Slippage cost | $1.99 | $1.79 | $22.54 | $2.99 |
| Trades | 1 | 9 | 16 | 2 |
| Cash at the end | $0.00 | $100.00 | $429.18 | $0.00 |
| Units at the end | 9.774578 | 7.338923 | 0.000000 | 14.306428 |

Every figure should agree to two decimal places, and units to six.

## Trades to compare when a figure is wrong

| Rule | Trade | Decided | Traded | Side | Trade price | Units | Fee |
| --- | ---: | --- | --- | --- | ---: | ---: | ---: |
| Buy and hold | 1 | 1 January | 2 January | Buy | 102.2040 | 9.774578 | $1.00 |
| $100 every 7 days | 1 | 1 January | 2 January | Buy | 102.2040 | 0.977458 | $0.10 |
| $100 every 7 days | 2 | 8 January | 9 January | Buy | 100.2000 | 0.997007 | $0.10 |
| 5-day average | 1 | 5 January | 6 January | Buy | 112.2240 | 8.901848 | $1.00 |
| 5-day average | 2 | 8 January | 9 January | Sell | 99.8000 | 8.901848 | $0.89 |
| 5-day average | 16 | 26 February | 27 February | Sell | 138.7220 | 3.096916 | $0.43 |
| $500 deposit | 2 | 20 January | 21 January | Buy | 110.2200 | 4.531850 | $0.50 |

Trade 16 is the last one for the 5-day average. If the first trade is right and later ones drift, look at the order of steps within a day. If only the deposit case is wrong, check that the deposit was invested on the day it arrived, not a day later, then look at the return index.

## Two periods

The first 30 days run to 30 January. The later period starts on 31 January. Higher costs are a 0.20% fee and 0.40% slippage. Each period starts again with $1,000.

| Period and costs | Final value | Return | Largest fall | Fees and slippage | Trades |
| --- | ---: | ---: | ---: | ---: | ---: |
| Earlier, 5-day average | $784.63 | -21.54% | 21.54% | $18.19 | 7 |
| Earlier, 5-day average, higher costs | $768.33 | -23.17% | 23.17% | $36.00 | 7 |
| Earlier, buy and hold | $1,221.82 | 22.18% | 17.50% | $2.99 | 1 |
| Earlier, buy and hold, higher costs | $1,218.17 | 21.82% | 17.50% | $5.97 | 1 |
| Later, 5-day average | $591.19 | -40.88% | 40.88% | $18.51 | 8 |
| Later, 5-day average, higher costs | $577.17 | -42.28% | 42.28% | $36.61 | 8 |
| Later, buy and hold | $1,228.87 | 22.89% | 13.24% | $2.99 | 1 |
| Later, buy and hold, higher costs | $1,225.20 | 22.52% | 13.24% | $5.97 | 1 |

The 5-day average loses badly to buy and hold in both halves, and higher costs make it worse. It trades often on prices that turn every few days. That is a property of these invented prices, not of moving averages in general.

These answers were worked out on 2026-12-22 with the calculation engine in the full Galleon collection.
