
const fs = require("fs");
const path = require("path");

const files = fs.readdirSync(__dirname);

const reports = files
  .filter(file => /^week-\d+\.html$/i.test(file))
  .map(file => {
    const number = Number(file.match(/\d+/)[0]);

    return {
      week: number,
      title: `Week ${number} Report`,
      url: `/${file}`,
      filename: file
    };
  })
  .sort((a, b) => b.week - a.week);

fs.writeFileSync(
  path.join(__dirname, "reports.json"),
  JSON.stringify(reports, null, 2)
);

console.log(`Generated ${reports.length} weekly reports.`);
