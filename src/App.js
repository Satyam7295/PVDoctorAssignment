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
  Tooltip
} from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip);

const months = ["2019-07", "2019-08", "2019-09"];

function App() {
  const [chartData, setChartData] = useState(null);
  const [rawData, setRawData] = useState({ labels: [], values: [] });
  const [selectedMonth, setSelectedMonth] = useState("2019-07");
  const [theme, setTheme] = useState("dark");
  const [range, setRange] = useState(30);

  const isLightTheme = theme === "light";
  const axisColor = isLightTheme ? "#4b5563" : "#888";
  const gridColor = isLightTheme
    ? "rgba(15, 23, 42, 0.12)"
    : "rgba(255,255,255,0.05)";

  useEffect(() => {
    loadMonthData(selectedMonth);
  }, [selectedMonth]);

  useEffect(() => {
    applyRangeFilter();
  }, [range, rawData]);

  const applyRangeFilter = () => {
    if (!rawData.labels.length) return;

    // remove null values
    const validData = rawData.values
      .map((value, i) => ({ value, label: rawData.labels[i] }))
      .filter(d => d.value !== null);

    const sliced = validData.slice(-range);

    const filteredLabels = sliced.map(d => d.label);
    const filteredValues = sliced.map(d => d.value);

    setChartData({
      labels: filteredLabels,
      datasets: [
        {
          data: filteredValues,
          borderColor: "#ff4d4f",
          backgroundColor: "rgba(255,77,79,0.2)",
          tension: 0.4,
          pointRadius: 3,
          fill: true,
          spanGaps: true
        }
      ]
    });
  };

  const loadMonthData = async (month) => {
    try {
      const fileMap = {
        "2019-07": [
          "2019-07-01",
          "2019-07-06",
          "2019-07-11",
          "2019-07-16",
          "2019-07-21",
          "2019-07-26",
          "2019-07-31"
        ],
        "2019-08": [
          "2019-08-02",
          "2019-08-05",
          "2019-08-10",
          "2019-08-15",
          "2019-08-20",
          "2019-08-25"
        ],
        "2019-09": [
          "2019-09-01",
          "2019-09-05",
          "2019-09-10",
          "2019-09-15",
          "2019-09-20",
          "2019-09-25"
        ]
      };

      const files = fileMap[month] || [];

      const responses = await Promise.all(
        files.map(file =>
          fetch(`/GHI/${month}/${file}.csv`).then(res => res.text())
        )
      );

      let allData = [];

      responses.forEach(csv => {
        const parsed = Papa.parse(csv, {
          header: true,
          skipEmptyLines: true
        });

        allData = [...allData, ...parsed.data];
      });

      // clean rows
      allData = allData.filter(
        row => row.Date && !isNaN(parseFloat(row.GHI))
      );

      // sort dates
      allData.sort((a, b) => new Date(a.Date) - new Date(b.Date));

      const labels = [];
      const values = [];

      allData.forEach(row => {
        labels.push(row.Date);
        values.push(parseFloat(row.GHI));
      });

      setRawData({ labels, values });

    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  if (!chartData) return <div className="loading">Loading...</div>;

  return (
    <div className={`dashboard-page ${isLightTheme ? "theme-light" : "theme-dark"}`}>
      <div className="dashboard-card">

        <div className="dashboard-header">
          <h2>📊 GHI Dashboard</h2>
          <button
            className="theme-toggle"
            onClick={() => setTheme(isLightTheme ? "dark" : "light")}
          >
            {isLightTheme ? "Dark" : "Light"} Mode
          </button>
        </div>

        {/* Month Selector */}
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="month-selector"
        >
          {months.map(month => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </select>

        {/* Range Toggle */}
        <div className="range-toggle">
          <button
            className={range === 1 ? "active" : ""}
            onClick={() => setRange(1)}
          >
            1 Day
          </button>

          <button
            className={range === 7 ? "active" : ""}
            onClick={() => setRange(7)}
          >
            7 Day
          </button>

          <button
            className={range === 30 ? "active" : ""}
            onClick={() => setRange(30)}
          >
            30 Day
          </button>
        </div>

        {/* Chart */}
        <div className="chart-wrap">
          <Line
            data={chartData}
            options={{
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                x: {
                  ticks: {
                    color: axisColor,
                    maxTicksLimit: 8,
                    autoSkip: true
                  },
                  grid: { display: false }
                },
                y: {
                  ticks: { color: axisColor },
                  grid: { color: gridColor }
                }
              }
            }}
          />
        </div>

      </div>
    </div>
  );
}

export default App;