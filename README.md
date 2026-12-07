# Stock Sentinel

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24957627.svg)](https://doi.org/10.5281/zenodo.24957627)

News sentiment scoring for publicly traded companies, with optional automated paper trading.

**Live app:** https://sentinelstarlit.netlify.app/

## What it does

1. Pulls recent financial news from the Finnhub API.
2. Sends each story to a Groq-hosted Llama model, which identifies the publicly traded companies mentioned and scores sentiment from -1 to +1, using finance-specific word meanings (for example, "miss" and "downgrade" read as negative).
3. Aggregates story scores into a buy/sell signal per ticker.
4. Optionally places small orders on Alpaca's paper-trading API through a Netlify Function, with a cooldown between trades and scheduled exits.

The scoring approach draws on research showing that media pessimism predicts downward price pressure (Tetlock, 2007), that aggregate online mood carries predictive signal (Bollen, Mao, & Zeng, 2011), and that finance needs its own sentiment dictionary (Loughran & McDonald, 2011).

## Setup

Open the app, go to **Config**, and enter your own API keys (Groq, Finnhub, and optionally Alpaca paper trading). Keys are saved in your browser's local storage; Alpaca keys are sent to the Netlify Function only to place orders. To deploy your own copy, connect this repository to Netlify.

## Disclaimer

Built for research and education. It is not financial advice.

## References

- Bollen, J., Mao, H., & Zeng, X. (2011). Twitter mood predicts the stock market. *Journal of Computational Science, 2*(1), 1-8.
- Loughran, T., & McDonald, B. (2011). When is a liability not a liability? Textual analysis, dictionaries, and 10-Ks. *The Journal of Finance, 66*(1), 35-65.
- Tetlock, P. C. (2007). Giving content to investor sentiment: The role of media in the stock market. *The Journal of Finance, 62*(3), 1139-1168.

## License

MIT. See `LICENSE`.

## Citation

Gautreaux, R. J. (2026). *Stock Sentinel: News sentiment scoring for publicly traded companies* [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.24957627
