#!/usr/bin/env node

import fs from "fs";
import * as XLSX from "xlsx";
import { selectFiles } from "./utils.js";

function convertJsonToExcel(jsonData) {
  console.log("Converting JSON to Excel format...");

  if (!Array.isArray(jsonData) || jsonData.length === 0) {
    throw new Error("Input JSON data must be a non-empty array");
  }

  const headers = Object.keys(jsonData[0]);
  const rows = jsonData.map((record) =>
    headers.map((header) => record[header]),
  );

  return [headers, ...rows]; // ← was missing
}

function main() {
  console.log("Starting conversion process...");
  const files = selectFiles();

  for (const file of files) {
    console.log(`Processing file: ${file}`);

    const jsonData = JSON.parse(fs.readFileSync(file, "utf-8"));
    const excelData = convertJsonToExcel(jsonData);

    const worksheet = XLSX.utils.aoa_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    const outputFileName =
      "./output/" + file.split("/").pop().replace(".json", ".xlsx");

    XLSX.writeFile(workbook, outputFileName);
  }
}

main();
