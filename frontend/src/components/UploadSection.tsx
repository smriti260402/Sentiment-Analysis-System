import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Pie } from 'react-chartjs-2';
import './UploadSection.css';

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const UploadSection = () => {
  const [file, setFile] = useState<File | null>(null);
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://localhost:5000/analyze', formData);
      setInsights(res.data);
    } catch (err) {
      alert('Analysis failed.');
    }
    setLoading(false);
  };

  const chartData = {
    labels: ['Positive', 'Neutral', 'Negative'],
    datasets: [
      {
        data: [
          insights?.sentiment_distribution?.positive || 0,
          insights?.sentiment_distribution?.neutral || 0,
          insights?.sentiment_distribution?.negative || 0,
        ],
        backgroundColor: ['#22c55e', '#eab308', '#ef4444'],
        borderWidth: 1,
      },
    ],
  };

  return (
<div className="main-wrapper">
      <div className="upload-box">
        <h1 className="heading">Sentiment Insights</h1>

        <input
          type="file"
          accept=".csv"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="file-input"
        />

        <button
          onClick={handleUpload}
          disabled={loading || !file}
          className="analyze-button"
        >
          {loading ? 'Analyzing...' : 'Analyze Reviews'}
        </button>
      </div>

      {insights && (
        <div className="insights-container">
          <div className="chart-box">
            <h2>Sentiment Chart</h2>
            <div className="chart">
              <Pie data={chartData} />
            </div>
          </div>

          <div className="grid-box">
            <div className="positive-box">
              <h3>Positive Reviews to Maintain:</h3>
              <ul>
                {insights.positive_strength.map((item: string, index: number) => (
                  <li key={index}>✅ {item}</li>
                ))}
              </ul>
            </div>
            <div className="negative-box">
              <h3>Negative Reviews to Improve:</h3>
              <ul>
                {insights.negative_focus.map((item: string, index: number) => (
                  <li key={index}>❌ {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
      <footer className="footer">
      <p>Made by <strong>Smriti Saroj Sinha</strong></p>
    </footer>
    </div>
  );
};

export default UploadSection;
