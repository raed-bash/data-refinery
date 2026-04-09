#!/usr/bin/env node

import fs from "fs";
import XLSX from "xlsx";

const { readFile, utils } = XLSX;

/**
 * Convert a worksheet to an array of JSON objects.
 * @param {object} worksheet
 */
function convertSheetToJson(worksheet) {
  return utils.sheet_to_json(worksheet);
}

function main() {
  const [inputFile, outputFile] = process.argv.slice(2);

  if (!inputFile || !outputFile) {
    console.error("Usage: ./script.js <input.xlsx> <output.json>");
    process.exit(1);
  }

  const workbook = readFile(inputFile);

  const result = {};

  for (const sheetName of workbook.SheetNames) {
    console.log(`Processing sheet: ${sheetName}`);
    const worksheet = workbook.Sheets[sheetName];
    result[sheetName] = convertSheetToJson(worksheet);
  }

  const output =
    workbook.SheetNames.length === 1 ? result[workbook.SheetNames[0]] : result;

  fs.writeFileSync(outputFile, JSON.stringify(output, null, 2));
  console.log(`Total sheets: ${workbook.SheetNames.length}`);
  console.log(`Output written to ${outputFile}`);
}

main();
