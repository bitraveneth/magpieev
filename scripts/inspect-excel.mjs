import fs from "fs";
import path from "path";
import XLSX from "xlsx";

const root = path.resolve("..");
const files = fs.readdirSync(root).filter((f) => /\.xlsx$/i.test(f));

for (const file of files) {
  const fp = path.join(root, file);
  try {
    const wb = XLSX.readFile(fp);
    console.log("\n===", file, "===");
    for (const sheetName of wb.SheetNames) {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], {
        header: 1,
        defval: "",
      });
      console.log("Sheet:", sheetName, "rows:", rows.length);
      rows.slice(0, 12).forEach((r, i) => console.log(i, JSON.stringify(r)));
      if (rows.length > 12) {
        console.log("...");
        rows.slice(-3).forEach((r, i) =>
          console.log(rows.length - 3 + i, JSON.stringify(r))
        );
      }
    }
  } catch (e) {
    console.log("ERROR", file, e.message);
  }
}
