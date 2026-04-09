#!/usr/bin/env node

import fs from "fs";

function seedColumn(data, columnName, seedValue) {
  console.log("Seeding column...");

  for (const record of data) {
    record[columnName] = seedValue;
  }

  return data;
}

function main() {
  console.log("Starting Seed process...");

  const configs = JSON.parse(
    fs.readFileSync("./seed-column.config.json", "utf-8"),
  );

  for (const config of configs) {
    console.log(`Processing file: ${config.file}`);
    const jsonData = fs.readFileSync(config.file, "utf-8");

    const data = JSON.parse(jsonData);

    const seededData = seedColumn(data, config.columnName, config.value);

    const outputFileName = "./output/seeded_" + config.file.split("/").pop();

    fs.writeFileSync(outputFileName, JSON.stringify(seededData, null, 2));
  }
}

main();
