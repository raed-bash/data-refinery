#!/usr/bin/env node

import fs from "fs";
import { selectFiles } from "./utils.js";

function countJsonArray(data) {
  if (!Array.isArray(data)) {
    throw new Error("Input data is not an array");
  }

  return data.length;
}

function main() {
  const files = selectFiles();

  for (const file of files) {
    console.log(`Processing file: ${file}`);

    const jsonData = fs.readFileSync(file, "utf-8");
    const data = JSON.parse(jsonData);

    const count = countJsonArray(data);

    console.log(`Number of records in ${file}: ${count}`);
  }
}

main();
