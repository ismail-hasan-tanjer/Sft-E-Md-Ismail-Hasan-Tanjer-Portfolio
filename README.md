# Portfolio of Md. Ismail Hasan Tanjer

**[Open the live site](https://tanjerinfo.netlify.app/)**

![Md. Ismail Hasan Tanjer in front of a bell curve made of dots](images/share.jpg)

I'm a junior data analyst growing into data science. I clean data, build models and dashboards, and check every result a second time before I share it. This repository holds the code of my portfolio site.

## Projects on the site

| Project | What I found | Tools |
|---|---|---|
| [Loan default](https://github.com/ismail-hasan-tanjer/loan-default-prediction) | The first model scored 100% because the answer had leaked into the data. Without the leak, accuracy is 69.9% and it catches 60% of defaults. | Python, scikit-learn, pandas, Power BI |
| [Late delivery](https://github.com/ismail-hasan-tanjer/late-delivery-analysis) | The obvious query calls 8.1% of orders late. The correct figure is 6.8%. | PostgreSQL, Python, scikit-learn, Power BI |
| [Heart disease risk](https://github.com/ismail-hasan-tanjer/heart-risk-prediction) | Accuracy was 99.3% on data that looks synthetic, and 75% to 81% on real patients from hospitals the model had not seen. | Python, scikit-learn, XGBoost, Power BI |
| [House price](https://github.com/ismail-hasan-tanjer/house-price-prediction) | The typical error rises from $44,853 to $59,341 in areas the model has never seen. | Python, scikit-learn, XGBoost |
| [Stock price](https://github.com/ismail-hasan-tanjer/stock-market-price-prediction) ([live app](https://tanjer-stock-prediction.streamlit.app)) | Guessing "same as today" beat my price model. Predicting the size of the move worked better, winning 23 of 24 tests. | Python, Streamlit, Plotly, scikit-learn |

## How the site is built

Plain HTML, CSS and JavaScript, with no framework and no build step.

- **Bell curve:** the dots on the first screen are drawn on a canvas and settle into a normal curve.
- **Loan test:** 100 dots stand for 100 loans. Running the harder test shows which ones the model gets wrong.
- **Guide:** a small dot answers common questions about me and my work.
- **Accessibility:** a skip link, image descriptions, and no animation for visitors who ask for reduced motion.
- **Small screens:** the layout adapts to tablets and phones.

## Files

| File | Purpose |
|---|---|
| `index.html` | All the content of the page |
| `style.css` | Colours, layout and small-screen rules |
| `script.js` | Bell curve, dot charts, loan test and guide |
| `images/` | Portrait, certificates and icons |

## Run it

```
git clone https://github.com/ismail-hasan-tanjer/Sft-E-Md-Ismail-Hasan-Tanjer-Portfolio.git
cd Sft-E-Md-Ismail-Hasan-Tanjer-Portfolio
python -m http.server 8000
```

Then open http://localhost:8000 in a browser. The site itself is hosted on Netlify.

## Contact

[Portfolio](https://tanjerinfo.netlify.app/#contact) · [LinkedIn](https://www.linkedin.com/in/md-ismail-hasan-tanjer/) · [GitHub](https://github.com/ismail-hasan-tanjer)
