import { Line } from "react-chartjs-2";

function GhiLineChart({ chartData, options }) {
  return (
    <div className="chart-wrap">
      <Line data={chartData} options={options} />
    </div>
  );
}

export default GhiLineChart;
