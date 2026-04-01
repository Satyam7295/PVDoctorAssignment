function MonthSelector({ months, selectedMonth, onChange }) {
  return (
    <div className="controls">
      <select
        value={selectedMonth}
        onChange={(event) => onChange(event.target.value)}
        className="month-selector"
      >
        {months.map((month) => (
          <option key={month} value={month}>
            {month}
          </option>
        ))}
      </select>
    </div>
  );
}

export default MonthSelector;
