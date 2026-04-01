import Papa from "papaparse";
import { MONTH_FILES } from "../config/ghiMonths";

async function fetchCsvText(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}: ${response.status}`);
  }
  return response.text();
}

export async function fetchMonthData(month) {
  const files = MONTH_FILES[month] || [];

  if (!files.length) {
    return { labels: [], values: [] };
  }

  const csvResponses = await Promise.all(
    files.map((file) => fetchCsvText(`/GHI/${month}/${file}.csv`))
  );

  let allData = [];

  csvResponses.forEach((csv) => {
    const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true });
    allData = [...allData, ...parsed.data];
  });

  const cleanData = allData
    .filter((row) => row.Date && !Number.isNaN(parseFloat(row.GHI)))
    .sort((a, b) => new Date(a.Date) - new Date(b.Date));

  return {
    labels: cleanData.map((row) => row.Date),
    values: cleanData.map((row) => parseFloat(row.GHI))
  };
}
