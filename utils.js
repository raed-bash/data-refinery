import fs from "fs";

export function selectFiles() {
  const argsFiles = process.argv.slice(2);

  let files = argsFiles;

  // If no files are provided as arguments, read all files from the input directory
  if (files.length === 0) {
    const allFiles = fs.readdirSync("./input/");

    console.log("All files in input directory:", allFiles);

    files = allFiles.map((file) => `./input/${file}`);
  }

  files = files.filter((file) => file.endsWith(".json"));

  console.log("Files to process:", files);

  return files;
}
