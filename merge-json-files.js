#!/usr/bin/env node

import { selectFiles } from "./utils.js";
import fs from "fs";

function mergeJsonFiles(files) {
  console.log("Merging JSON files...");

  let mergedData = [];

  for (const file of files) {
    console.log(`Processing file: ${file}`);
    const jsonData = fs.readFileSync(file, "utf-8");

    const data = JSON.parse(jsonData);
    mergedData = mergedData.concat(data);
  }

  return mergedData;
}

function main() {
  console.log("Starting merge process...");

  const files = selectFiles();

  const mergedData = mergeJsonFiles(files);

  const outputFileName = "./output/merged_data.json";

  fs.writeFileSync(outputFileName, JSON.stringify(mergedData, null, 2));
}
main();
