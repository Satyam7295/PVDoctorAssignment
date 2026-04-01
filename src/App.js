import { useMemo } from "react";
import "./lib/chartSetup";
import ThemeToggle from "./components/ThemeToggle";
import RangeSelector from "./components/RangeSelector";
import MonthSelector from "./components/MonthSelector";
import GhiLineChart from "./components/GhiLineChart";
import StatsSummary from "./components/StatsSummary";
import { useGhiDashboard } from "./hooks/useGhiDashboard";
import { createChartOptions } from "./config/chartOptions";
import "./styles/dashboard.css";

function App() {
  const {
    availableMonths,
    selectedMonth,
    setSelectedMonth,
    isLightTheme,
    toggleTheme,
    range,
    setRange,
    chartData,
    stats,
    axisColor,
    gridColor,
    isLoading,
    error
  } = useGhiDashboard();

  const chartOptions = useMemo(
    () => createChartOptions({ isLightTheme, axisColor, gridColor, stats }),
    [isLightTheme, axisColor, gridColor, stats]
  );

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className={`dashboard-page ${isLightTheme ? "theme-light" : "theme-dark"}`}>
      <ThemeToggle isLightTheme={isLightTheme} onToggle={toggleTheme} />

      <div className="dashboard-card">
        <div className="dashboard-header">
          <h2 className="dashboard-title">
            <img src="/ghiicon.png" alt="" className="dashboard-icon" aria-hidden="true" />
            GHI Dashboard
          </h2>
          <RangeSelector range={range} onChange={setRange} />
        </div>

        <MonthSelector
          months={availableMonths}
          selectedMonth={selectedMonth}
          onChange={setSelectedMonth}
        />

        {chartData ? (
          <GhiLineChart chartData={chartData} options={chartOptions} />
        ) : (
          <div className="error">No data available for this month.</div>
        )}

        <StatsSummary stats={stats} />
      </div>
    </div>
  );
}

export default App;