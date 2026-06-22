# Reliance Stock Forecasting Project

## Overview

This repository contains an end-to-end machine learning pipeline for forecasting the next-day direction of Reliance Industries stock using historical price data and technical indicators. The project includes data preparation, feature engineering, model training and evaluation, walk-forward validation, backtesting, risk analysis, and a Streamlit dashboard for interactive exploration.

## Repository Structure

- `app.py` - Streamlit dashboard for interactive model results, backtesting, and risk metrics
- `requirements.txt` - Python dependencies needed to run the project
- `data/` - datasets used for training, testing, backtesting, and reporting
- `models/` - model artifacts or serialized outputs (if generated)
- `notebooks/` - exploratory analysis, feature engineering, model development, validation, and backtesting notebooks
- `reports/` - report outputs and final analysis results
- `PROJECT_ANALYSIS.md` - project-level notes, findings, and analysis summary

## What This Project Does

- Collects and cleans historical Reliance stock data
- Generates technical indicators and feature sets
- Builds classification models to predict next-day stock direction
- Validates models using walk-forward methodology
- Backtests trading strategies based on model signals
- Computes risk metrics for strategy evaluation
- Presents results in an interactive Streamlit dashboard

## Data Files

The project uses several CSV datasets, including:

- `data/reliance_stock_data.csv` - raw stock price history for Reliance Industries
- `data/reliance_clean.csv` - cleaned and preprocessed market data
- `data/reliance_features.csv` - engineered technical indicators and features
- `data/reliance_classification.csv` - classification dataset with labels
- `data/backtesting_data.csv` - data used for backtesting strategy performance
- `data/backtest_results.csv` - backtesting outcome metrics
- `data/walk_forward_results.csv` - walk-forward validation results
- `data/walk_forward_predictions.csv` - model predictions across validation windows
- `data/risk_analysis_report.csv` - computed risk metrics for strategy evaluation
- `data/risk_analysis_data.csv` - underlying risk analysis data
- `data/X_train.csv`, `data/X_test.csv`, `data/y_train.csv`, `data/y_test.csv` - train/test split artifacts

## Notebooks

The notebooks provide the project workflow and analysis:

- `01_problem_definition.ipynb` - defines business and ML objectives
- `03_data_cleaning.ipynb` - prepares raw data and handles missing values
- `04_eda.ipynb` - exploratory data analysis and visualization
- `05_feature_engineering.ipynb` - creates technical indicators and features
- `06_label_creation.ipynb` - builds classification targets and labels
- `07_train_test_split.ipynb` - splits data into training and testing sets
- `08_model_development.ipynb` - trains and evaluates machine learning models
- `09_walk_forward_validation.ipynb` - performs walk-forward time-series validation
- `10_backtesting.ipynb` - simulates trading strategy performance
- `11_risk_analysis.ipynb` - computes risk metrics and strategy evaluation

## Key Features and Indicators

Feature engineering includes technical indicators such as:

- Simple Moving Average (SMA)
- Exponential Moving Average (EMA)
- Relative Strength Index (RSI)
- Moving Average Convergence Divergence (MACD)
- Bollinger Bands
- Momentum indicators
- Volume-based features
- Lagged price features

## Models and Evaluation

The models evaluated in this project include:

- Logistic Regression
- Random Forest
- XGBoost

Common evaluation metrics used:

- Accuracy
- Precision
- Recall
- F1 Score

## Backtesting and Risk Analysis

The project also includes strategy evaluation and risk reporting using metrics such as:

- Strategy return
- Sharpe Ratio
- CAGR
- Maximum drawdown
- Value at Risk (VaR)
- Conditional Value at Risk (CVaR)
- Sortino Ratio
- Calmar Ratio

## Setup Instructions

1. Create a Python virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

## Run the Dashboard

Launch the Streamlit app with:

```bash
streamlit run app.py
```

Then open the local URL shown by Streamlit in your browser.

## Recommended Workflow

1. Review the notebooks in `notebooks/` to understand the full analysis flow.
2. Ensure the `data/` folder contains the required CSV files.
3. Run `app.py` to explore visualizations, model performance, and strategy metrics.

## Notes

- This project is intended for educational analysis and exploratory modeling.
- Model outputs and strategy signals are not financial advice.
- Use the dashboards and reports to understand model behavior and risk characteristics.

## Contact

For questions about the project, refer to the notebooks and `PROJECT_ANALYSIS.md` for additional context.