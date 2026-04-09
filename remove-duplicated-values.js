#!/usr/bin/env node

import fs from "fs";

/**
 * Remove duplicates across multiple columns, keeping the record with the newest createdAt.
 * @param {object[]} data - Array of records
 * @param {string[]} columns - Columns to check for duplicates
 * @param {string} dateField - Field used to determine which record to keep
 * @returns {{ kept: object[], removed: object[] }}
 */
function removeDuplicates(data, columns, dateField = "تاريخ العملية") {
  const map = new Map();

  for (const record of data) {
    const key = columns.map((col) => record[col].toUpperCase()).join("|");
    const existing = map.get(key);

    if (!existing) {
      map.set(key, record);
    } else {
      const existingDate = new Date(existing[dateField]);
      const currentDate = new Date(record[dateField]);
      if (currentDate > existingDate) {
        map.set(key, record); // keep the newer one
      }
    }
  }

  const kept = Array.from(map.values());
  const keptSet = new Set(kept); // reference equality check
  const removed = data.filter((record) => !keptSet.has(record));

  return { kept, removed };
}

function main() {
  const [inputFile, outputFile, ...columns] = process.argv.slice(2);

  if (!inputFile || !outputFile || columns.length === 0) {
    console.error(
      "Usage: ./script.js <input.json> <output.json> <col1> <col2> ...",
    );
    process.exit(1);
  }

  console.log(`Columns to check for duplicates: ${columns.join(", ")}`);

  const data = JSON.parse(fs.readFileSync(inputFile, "utf-8"));

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Input JSON must be a non-empty array");
  }

  console.log(`Records before: ${data.length}`);
  const { kept, removed } = removeDuplicates(data, columns);
  console.log(`Records after:  ${kept.length}`);
  console.log(`Duplicates removed: ${removed.length}`);

  const removedFile = outputFile.replace(/\.json$/, "_removed.json");

  fs.writeFileSync(outputFile, JSON.stringify(kept, null, 2));
  console.log(`Output written to ${outputFile}`);

  fs.writeFileSync(removedFile, JSON.stringify(removed, null, 2));
  console.log(`Removed records written to ${removedFile}`);
}

main();
