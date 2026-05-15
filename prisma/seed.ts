import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const dbUrl = process.env.DATABASE_URL ?? (() => { throw new Error("DATABASE_URL is required"); })();
const adapter = new PrismaBetterSqlite3({ url: dbUrl });
const prisma = new PrismaClient({ adapter });

async function main() {
  const existingAdmin = await prisma.user.findUnique({ where: { email: "admin@lms.dev" } });
  if (existingAdmin) {
    console.log("Seed already applied, skipping.");
    return;
  }

  const adminPassword = process.env.ADMIN_PASSWORD || "admin123"; // CHANGE THIS in production
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.create({
    data: {
      email: "admin@lms.dev",
      name: "Admin",
      hashedPassword,
      role: "ADMIN",
    },
  });

  const course = await prisma.course.create({
    data: {
      title: "Introduction to Programming",
      description: "Learn the basics of programming with Python and JavaScript.",
      creatorId: admin.id,
      videos: {
        create: [
          {
            title: "What is Programming?",
            youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            order: 1,
          },
          {
            title: "Variables and Data Types",
            youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            order: 2,
          },
        ],
      },
    },
  });

  const problem = await prisma.problem.create({
    data: {
      title: "Two Sum",
      description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers that add up to `target`.\n\nYou may assume that each input would have exactly one solution.",
      difficulty: "EASY",
      language: "javascript",
      boilerplateCode: "function twoSum(nums, target) {\n  // Your code here\n}",
      testCases: JSON.stringify([
        { input: "[2,7,11,15], 9", expectedOutput: "[0,1]" },
        { input: "[3,2,4], 6", expectedOutput: "[1,2]" },
        { input: "[3,3], 6", expectedOutput: "[0,1]" },
      ]),
    },
  });

  console.log("Seed complete:", { admin: admin.email, course: course.title, problem: problem.title });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
