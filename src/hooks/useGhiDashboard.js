import { useEffect, useMemo, useState } from "react";
import { fetchMonthData } from "../services/ghiDataService";
import { AVAILABLE_MONTHS } from "../config/ghiMonths";

const DEFAULT_STATS = { max: 0, min: 0, avg: 0 };

function createDataset(values) {
  return [
    {
      label: "GHI Value",
      data: values,
      borderColor: "#ff4d4f",
      backgroundColor: "rgba(255,77,79,0.1)",
      tension: 0.4,
      pointRadius: 4,
      fill: true
    }
  ];
}

function calculateStats(values) {
  if (!values.length) {
    return DEFAULT_STATS;
  }

  const max = Math.max(...values);
  const min = Math.min(...values);
  const avg = values.reduce((sum, value) => sum + value, 0) / values.length;

  return { max, min, avg };
}

export function useGhiDashboard() {
  const [selectedMonth, setSelectedMonth] = useState(AVAILABLE_MONTHS[0] || "");
  const [theme, setTheme] = useState("dark");
  const [range, setRange] = useState(30);
  const [rawData, setRawData] = useState({ labels: [], values: [] });
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [chartData, setChartData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMonth() {
      setIsLoading(true);
      setError("");

      try {
        const data = await fetchMonthData(selectedMonth);
        if (active) {
          setRawData(data);
        }
      } catch (loadError) {
        console.error("Error loading data:", loadError);
        if (active) {
          setRawData({ labels: [], values: [] });
          setError("Unable to load the selected month data.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    if (selectedMonth) {
      loadMonth();
    }

    return () => {
      active = false;
    };
  }, [selectedMonth]);

  useEffect(() => {
    if (!rawData.labels.length) {
      setStats(DEFAULT_STATS);
      setChartData(null);
      return;
    }

    const validData = rawData.values
      .map((value, index) => ({ value, label: rawData.labels[index] }))
      .filter((entry) => entry.value !== null);

    const filteredData = validData.slice(-range);
    const filteredLabels = filteredData.map((entry) => entry.label);
    const filteredValues = filteredData.map((entry) => entry.value);

    const nextStats = calculateStats(filteredValues);
    setStats(nextStats);

    setChartData({
      labels: filteredLabels,
      datasets: createDataset(filteredValues)
    });
  }, [rawData, range]);

  const isLightTheme = theme === "light";
  const axisColor = isLightTheme ? "#4b5563" : "#888";
  const gridColor = isLightTheme
    ? "rgba(15, 23, 42, 0.12)"
    : "rgba(255,255,255,0.05)";

  const safeStats = useMemo(
    () => ({
      max: Number.isFinite(stats.max) ? stats.max : 0,
      min: Number.isFinite(stats.min) ? stats.min : 0,
      avg: Number.isFinite(stats.avg) ? stats.avg : 0
    }),
    [stats]
  );

  return {
    availableMonths: AVAILABLE_MONTHS,
    selectedMonth,
    setSelectedMonth,
    theme,
    isLightTheme,
    toggleTheme: () => setTheme((prev) => (prev === "light" ? "dark" : "light")),
    range,
    setRange,
    chartData,
    stats: safeStats,
    axisColor,
    gridColor,
    isLoading,
    error
  };
}
