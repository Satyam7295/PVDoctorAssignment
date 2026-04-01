import React, { useEffect, useState } from "react";
import Papa from "papaparse";
import { Line } from "react-chartjs-2";
import "./App.css";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
// 1. Import the Annotation Plugin
import annotationPlugin from "chartjs-plugin-annotation";

// 2. Register the plugin
ChartJS.register(
  LineElement, 
  PointElement, 
  CategoryScale, 
  LinearScale, 
  Tooltip, 
  Legend, 
  Filler, 
  annotationPlugin
);

const months = ["2019-07", "2019-08"];

function App() {
  const [chartData, setChartData] = useState(null);
  const [rawData, setRawData] = useState({ labels: [], values: [] });
  const [stats, setStats] = useState({ max: 0, min: 0, avg: 0 }); // Store stats
  const [selectedMonth, setSelectedMonth] = useState("2019-07");
  const [theme, setTheme] = useState("dark");
  const [range, setRange] = useState(30);

  const isLightTheme = theme === "light";
  const axisColor = isLightTheme ? "#4b5563" : "#888";
  const gridColor = isLightTheme ? "rgba(15, 23, 42, 0.12)" : "rgba(255,255,255,0.05)";

  useEffect(() => { loadMonthData(selectedMonth); }, [selectedMonth]);
  useEffect(() => { applyRangeFilter(); }, [range, rawData]);

  const applyRangeFilter = () => {
    if (!rawData.labels.length) return;

    const validData = rawData.values
      .map((value, i) => ({ value, label: rawData.labels[i] }))
      .filter(d => d.value !== null);

    const sliced = validData.slice(-range);
    const filteredLabels = sliced.map(d => d.label);
    const filteredValues = sliced.map(d => d.value);

    // 3. Calculate Stats
    const maxVal = Math.max(...filteredValues);
    const minVal = Math.min(...filteredValues);
    const avgVal = filteredValues.reduce((a, b) => a + b, 0) / filteredValues.length;

    setStats({ max: maxVal, min: minVal, avg: avgVal });

    setChartData({
      labels: filteredLabels,
      datasets: [
        {
          label: "GHI Value",
          data: filteredValues,
          borderColor: "#ff4d4f",
          backgroundColor: "rgba(255,77,79,0.1)",
          tension: 0.4,
          pointRadius: 4,
          fill: true,
        }
      ]
    });
  };

  // ... (loadMonthData remains the same as your previous code) ...
  const loadMonthData = async (month) => {
    try {
      const fileMap = {
        "2019-07": ["2019-07-01", "2019-07-06", "2019-07-11", "2019-07-16", "2019-07-21", "2019-07-26", "2019-07-31"],
        "2019-08": ["2019-08-02", "2019-08-05", "2019-08-10", "2019-08-15", "2019-08-20", "2019-08-25"],
        "2019-09": ["2019-09-01", "2019-09-05", "2019-09-10", "2019-09-15", "2019-09-20", "2019-09-25"]
      };
      const files = fileMap[month] || [];
      const responses = await Promise.all(files.map(file => fetch(`/GHI/${month}/${file}.csv`).then(res => res.text())));
      let allData = [];
      responses.forEach(csv => {
        const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true });
        allData = [...allData, ...parsed.data];
      });
      allData = allData.filter(row => row.Date && !isNaN(parseFloat(row.GHI)));
      allData.sort((a, b) => new Date(a.Date) - new Date(b.Date));
      const labels = allData.map(row => row.Date);
      const values = allData.map(row => parseFloat(row.GHI));
      setRawData({ labels, values });
    } catch (err) { console.error("Error loading data:", err); }
  };

  if (!chartData) return <div className="loading">Loading...</div>;

  return (
    <div className={`dashboard-page ${isLightTheme ? "theme-light" : "theme-dark"}`}>
      <button className="theme-toggle page-theme-toggle" onClick={() => setTheme(isLightTheme ? "dark" : "light")}>
        {isLightTheme ? "Dark" : "Light"} Mode
      </button>
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h2 className="dashboard-title">
            <img src="/ghiicon.png" alt="" className="dashboard-icon" aria-hidden="true" />
            GHI Dashboard
          </h2>
          <div className="range-toggle top-right-range">
            {[1, 7, 30].map(r => (
              <button key={r} className={range === r ? "active" : ""} onClick={() => setRange(r)}>
                {r} Day
              </button>
            ))}
          </div>
        </div>

        <div className="controls">
          <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="month-selector">
            {months.map(month => <option key={month} value={month}>{month}</option>)}
          </select>
        </div>

        <div className="chart-wrap">
          <Line
            data={chartData}
            options={{
              maintainAspectRatio: false,
              plugins: {
  legend: { display: false },
  // --- Enhanced Tooltips ---
  tooltip: {
    backgroundColor: isLightTheme ? "#ffffff" : "#1e293b",
    titleColor: isLightTheme ? "#1f2937" : "#f8fafc",
    bodyColor: isLightTheme ? "#4b5563" : "#cbd5e1",
    borderColor: "#ff4d4f",
    borderWidth: 1,
    padding: 12,
    cornerRadius: 8,
    displayColors: true,
    callbacks: {
      title: (context) => `Date: ${context[0].label}`,
      label: (context) => ` GHI: ${context.parsed.y.toFixed(3)}`,
      footer: (context) => {
        const val = context[0].parsed.y;
        if (val === stats.max) return "⭐ Monthly High";
        if (val === stats.min) return "⚠️ Monthly Low";
        return "";
      }
    }
  },
  // --- Max / Min / Avg Lines ---
  annotation: {
    annotations: {
      maxLine: {
        type: 'line',
        yMin: stats.max,
        yMax: stats.max,
        borderColor: 'rgba(255, 99, 132, 0.8)',
        borderWidth: 2,
        borderDash: [5, 5],
        label: {
          display: true,
          content: `Max: ${stats.max.toFixed(2)}`,
          position: 'end',
          backgroundColor: 'rgba(255, 99, 132, 0.8)',
          font: { size: 10 }
        }
      },
      minLine: {
        type: 'line',
        yMin: stats.min,
        yMax: stats.min,
        borderColor: 'rgba(75, 192, 192, 0.8)',
        borderWidth: 2,
        borderDash: [5, 5],
        label: {
          display: true,
          content: `Min: ${stats.min.toFixed(2)}`,
          position: 'start',
          backgroundColor: 'rgba(75, 192, 192, 0.8)',
          font: { size: 10 }
        }
      },
      avgLine: {
        type: 'line',
        yMin: stats.avg,
        yMax: stats.avg,
        borderColor: 'rgba(54, 162, 235, 0.8)',
        borderWidth: 2,
        label: {
          display: true,
          content: `Avg: ${stats.avg.toFixed(2)}`,
          position: 'center',
          backgroundColor: 'rgba(54, 162, 235, 0.8)',
          font: { size: 10 }
        }
      }
    }
  }
},
              scales: {
                x: { ticks: { color: axisColor, maxTicksLimit: 8 }, grid: { display: false } },
                y: { ticks: { color: axisColor }, grid: { color: gridColor } }
              }
            }}
          />
        </div>

        <div className="stats-summary below-graph">
          <span className="stat-max">Max: <b>{stats.max.toFixed(2)}</b></span>
          <span className="stat-min">Min: <b>{stats.min.toFixed(2)}</b></span>
          <span className="stat-avg">Avg: <b>{stats.avg.toFixed(2)}</b></span>
        </div>
      </div>
    </div>
  );
}

export default App;