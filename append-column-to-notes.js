#!/usr/bin/env node

import fs from "fs";

/**
 * Copy the value of a given column and append it to "ملاحظات" with a space.
 * @param {object[]} data - Array of records
 * @param {string} sourceColumn - Column to copy from
 */
function appendColumnToNotes(data, sourceColumn) {
  return data.map((record) => ({
    ...record,
    ملاحظات: `${record["ملاحظات"] ?? ""} ${record[sourceColumn] ?? ""}`.trim(),
  }));
}

function main() {
  const [inputFile, outputFile, sourceColumn] = process.argv.slice(2);

  if (!inputFile || !outputFile || !sourceColumn) {
    console.error("Usage: ./script.js <input.json> <output.json> <column>");
    process.exit(1);
  }

  console.log(`Column to copy: ${sourceColumn}`);

  const data = JSON.parse(fs.readFileSync(inputFile, "utf-8"));

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Input JSON must be a non-empty array");
  }

  const result = appendColumnToNotes(data, sourceColumn);

  fs.writeFileSync(outputFile, JSON.stringify(result, null, 2));
  console.log(`Total records: ${data.length}`);
  console.log(`Output written to ${outputFile}`);
}

main();
