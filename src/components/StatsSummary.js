function StatsSummary({ stats }) {
  return (
    <div className="stats-summary below-graph">
      <span className="stat-max">
        Max: <b>{stats.max.toFixed(2)}</b>
      </span>
      <span className="stat-min">
        Min: <b>{stats.min.toFixed(2)}</b>
      </span>
      <span className="stat-avg">
        Avg: <b>{stats.avg.toFixed(2)}</b>
      </span>
    </div>
  );
}

export default StatsSummary;
