function RangeSelector({ range, onChange }) {
  return (
    <div className="range-toggle top-right-range">
      {[1, 7, 30].map((dayRange) => (
        <button
          key={dayRange}
          className={range === dayRange ? "active" : ""}
          onClick={() => onChange(dayRange)}
        >
          {dayRange} Day
        </button>
      ))}
    </div>
  );
}

export default RangeSelector;
