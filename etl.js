#!/usr/bin/env node

import fs from "fs";
import { selectFiles } from "./utils.js";

function etl(messData) {
  console.log("Transforming data...");
  const cleanedData = [];

  for (let i = 0; i < messData.length; i++) {
    const record = messData[i];

    if (isRowEmpty(record)) {
      console.log(`Skipping empty row at index ${i}`);
      continue;
    }

    let j = i + 1;

    while (j < messData.length) {
      if (!isRowEmptyExceptNotes(messData[j])) {
        console.log(
          `Stopping merge at unique id ${messData[j]["رقم الوثيقة"]} due to non-empty row`,
        );
        break;
      }

      // merge with last record in cleanedData
      mergeWithPreviousRecord(record, messData[j]);

      console.log(
        `Merged row at unique id ${record["رقم الوثيقة"]} with previous record`,
      );

      j++;
    }

    i = j - 1;

    cleanedData.push(record);
  }

  return cleanedData;
}

function mergeWithPreviousRecord(previousRecord, currentRecord) {
  for (const key in currentRecord) {
    if (
      currentRecord[key] !== null &&
      currentRecord[key] !== undefined &&
      currentRecord[key] !== ""
    ) {
      previousRecord[key] = previousRecord[key] + ", " + currentRecord[key];
    }
  }
}

function isRowEmpty(row) {
  return Object.values(row).every(
    (value) => value === null || value === undefined || value === "",
  );
}

function isRowEmptyExceptNotes(row) {
  const newRow = { ...row };
  delete newRow["ملاحظات"];

  return isRowEmpty(newRow);
}

function main() {
  console.log("Starting ETL process...");

  const files = selectFiles();

  for (const file of files) {
    console.log(`Processing file: ${file}`);

    const jsonData = fs.readFileSync(file, "utf-8");

    const data = JSON.parse(jsonData);

    const cleanedData = etl(data);

    const outputFileName = `./output/cleaned_${file.split("/").pop()}`;

    fs.writeFileSync(outputFileName, JSON.stringify(cleanedData, null, 2));
  }
}

main();
