export function createChartOptions({ isLightTheme, axisColor, gridColor, stats }) {
  return {
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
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
            const value = context[0].parsed.y;
            if (value === stats.max) return "Monthly High";
            if (value === stats.min) return "Monthly Low";
            return "";
          }
        }
      },
      annotation: {
        annotations: {
          maxLine: {
            type: "line",
            yMin: stats.max,
            yMax: stats.max,
            borderColor: "rgba(255, 99, 132, 0.8)",
            borderWidth: 2,
            borderDash: [5, 5],
            label: {
              display: true,
              content: `Max: ${stats.max.toFixed(2)}`,
              position: "end",
              backgroundColor: "rgba(255, 99, 132, 0.8)",
              font: { size: 10 }
            }
          },
          minLine: {
            type: "line",
            yMin: stats.min,
            yMax: stats.min,
            borderColor: "rgba(75, 192, 192, 0.8)",
            borderWidth: 2,
            borderDash: [5, 5],
            label: {
              display: true,
              content: `Min: ${stats.min.toFixed(2)}`,
              position: "start",
              backgroundColor: "rgba(75, 192, 192, 0.8)",
              font: { size: 10 }
            }
          },
          avgLine: {
            type: "line",
            yMin: stats.avg,
            yMax: stats.avg,
            borderColor: "rgba(54, 162, 235, 0.8)",
            borderWidth: 2,
            label: {
              display: true,
              content: `Avg: ${stats.avg.toFixed(2)}`,
              position: "center",
              backgroundColor: "rgba(54, 162, 235, 0.8)",
              font: { size: 10 }
            }
          }
        }
      }
    },
    scales: {
      x: {
        ticks: { color: axisColor, maxTicksLimit: 8 },
        grid: { display: false }
      },
      y: {
        ticks: { color: axisColor },
        grid: { color: gridColor }
      }
    }
  };
}
