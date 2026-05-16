import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { problemCategories, problemDescriptions } from "../prisma/problem-data";

const adapter = new PrismaBetterSqlite3({ url: "file:./prisma/dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  const problems = await prisma.problem.findMany();
  let updated = 0;
  for (const problem of problems) {
    const data: Record<string, string> = {};
    const desc = problemDescriptions[problem.title];
    const cat = problemCategories[problem.title];
    if (desc && desc !== problem.description) {
      data.description = desc;
    }
    if (cat && cat !== problem.category) {
      data.category = cat;
    }
    if (Object.keys(data).length > 0) {
      await prisma.problem.update({
        where: { id: problem.id },
        data,
      });
      updated++;
      console.log("Updated:", problem.title);
    }
  }
  console.log("Updated", updated, "problems.");
  await prisma.$disconnect();
}

main().catch(console.error);
