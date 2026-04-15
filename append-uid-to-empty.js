#!/usr/bin/env node

import fs from "fs";
import crypto from "crypto";

/**
 * @param {object[]} data - Array of records
 * @param {string[]} columns - Columns to process independently
 */
function appendUidToEmpty(data, columns) {
  return data.map((record) => {
    const updated = { ...record };

    for (const col of columns) {
      if (!record[col]) {
        updated[col] = `${crypto.randomUUID()}`;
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

  const result = appendUidToEmpty(data, columns);

  const modified = result.filter((r, i) => r !== data[i]).length;

  console.log(`Total records: ${data.length}`);

  console.log(`Records modified: ${modified}`);

  fs.writeFileSync(outputFile, JSON.stringify(result, null, 2));
  console.log(`Output written to ${outputFile}`);
}

main();
