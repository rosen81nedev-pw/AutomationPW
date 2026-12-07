import { readRequests } from './io.ts';
import { validateAll } from './validation.ts'
import { buildReport } from './reports.ts'
import { writeSummary } from './io.ts'
export {}

// Run with: npx tsx src/main.ts [path]   (default: data/requests.json)

function main(): void {

   const raw = readRequests('data/broken.json');   // unknown[]
   const { validValues, invalidValues } = validateAll(raw);
   const report = buildReport(validValues);
//   printReport(report, invalid);
   writeSummary('out/summary.json', report);
   process.exitCode = invalidValues.length > 0 ? 1 : 0;
}

main();
