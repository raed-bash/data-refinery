#!/usr/bin/env node

import fs from "fs";
import crypto from "crypto";

/**
 * For each specified column independently, append a unique ID to values
 * that appear more than once. Unique values in that column are left untouched.
 * @param {object[]} data - Array of records
 * @param {string[]} columns - Columns to process independently
 */
function appendUidToDuplicates(data, columns) {
  // For each column, count how many times each value appears
  const colValueCounts = {};
  for (const col of columns) {
    colValueCounts[col] = new Map();
    for (const record of data) {
      const val = record[col];
      colValueCounts[col].set(val, (colValueCounts[col].get(val) || 0) + 1);
    }
  }

  // For each record, append a UUID per column only if that column's value is duplicated
  return data.map((record) => {
    const updated = { ...record };

    for (const col of columns) {
      if (colValueCounts[col].get(record[col]) > 1) {
        updated[col] = `${record[col]} ${crypto.randomUUID()}`;
      }
    }

    return updated;
  });
}

function main() {
  const [inputFile, outputFile, ...columns] = process.argv.slice(2);

  if (!inputFile || !outputFile || columns.length === 0) {
    console.error(
      "Usage: ./script.js <input.json> <output.json> <col1> <col2> ...",
    );
    process.exit(1);
  }

  console.log(`Columns to check independently: ${columns.join(", ")}`);

  const data = JSON.parse(fs.readFileSync(inputFile, "utf-8"));

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Input JSON must be a non-empty array");
  }

  const result = appendUidToDuplicates(data, columns);

  const modified = result.filter((r, i) => r !== data[i]).length;
  console.log(`Total records: ${data.length}`);
  console.log(`Records modified: ${modified}`);

  fs.writeFileSync(outputFile, JSON.stringify(result, null, 2));
  console.log(`Output written to ${outputFile}`);
}

main();
