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

  const neetCodeVideos = [
    { title: "Two Sum - Leetcode 1 - HashMap - Python", youtubeUrl: "https://www.youtube.com/watch?v=KLlXCFG5TnA", order: 1 },
    { title: "Sliding Window: Best Time to Buy and Sell Stock - Leetcode 121", youtubeUrl: "https://www.youtube.com/watch?v=1pkOgXD63yU", order: 2 },
    { title: "Contains Duplicate - Leetcode 217 - Python", youtubeUrl: "https://www.youtube.com/watch?v=3OamzN90kPg", order: 3 },
    { title: "Product of Array Except Self - Leetcode 238 - Python", youtubeUrl: "https://www.youtube.com/watch?v=bNvIQI2wAjk", order: 4 },
    { title: "Maximum Subarray - Leetcode 53 - Python", youtubeUrl: "https://www.youtube.com/watch?v=5WZl3MMT0Eg", order: 5 },
    { title: "Maximum Product Subarray - Leetcode 152", youtubeUrl: "https://www.youtube.com/watch?v=lXVy6YWFcRM", order: 6 },
    { title: "Find Minimum in Rotated Sorted Array - Leetcode 153", youtubeUrl: "https://www.youtube.com/watch?v=nIVW4P8b1VA", order: 7 },
    { title: "Search in Rotated Sorted Array - Leetcode 33", youtubeUrl: "https://www.youtube.com/watch?v=U8XENwh8Oy8", order: 8 },
    { title: "3Sum - Leetcode 15 - Python", youtubeUrl: "https://www.youtube.com/watch?v=jzZsG8n2R9A", order: 9 },
    { title: "Container with Most Water - Leetcode 11", youtubeUrl: "https://www.youtube.com/watch?v=UuiTKBwPgAo", order: 10 },
    { title: "Number of 1 Bits - Leetcode 191", youtubeUrl: "https://www.youtube.com/watch?v=5Km3utixwZs", order: 11 },
    { title: "Counting Bits - Leetcode 338", youtubeUrl: "https://www.youtube.com/watch?v=RyBM56RIWrM", order: 12 },
    { title: "Missing Number - Leetcode 268", youtubeUrl: "https://www.youtube.com/watch?v=WnPLSRLSANE", order: 13 },
    { title: "Reverse Bits - Leetcode 190", youtubeUrl: "https://www.youtube.com/watch?v=UcoN6UjAI64", order: 14 },
    { title: "Climbing Stairs - Leetcode 70", youtubeUrl: "https://www.youtube.com/watch?v=Y0lT9Fck7qI", order: 15 },
    { title: "Coin Change - Leetcode 322", youtubeUrl: "https://www.youtube.com/watch?v=H9bfqozjoqs", order: 16 },
    { title: "Longest Increasing Subsequence - Leetcode 300", youtubeUrl: "https://www.youtube.com/watch?v=cjWnW0hdF1Y", order: 17 },
    { title: "Longest Common Subsequence - Leetcode 1143", youtubeUrl: "https://www.youtube.com/watch?v=Ua0GhsJSlWM", order: 18 },
    { title: "Word Break - Leetcode 139 - Python", youtubeUrl: "https://www.youtube.com/watch?v=Sx9NNgInc3A", order: 19 },
    { title: "Combination Sum - Leetcode 39", youtubeUrl: "https://www.youtube.com/watch?v=GBKI9VSKdGg", order: 20 },
    { title: "House Robber - Leetcode 198", youtubeUrl: "https://www.youtube.com/watch?v=73r3KWiEvyk", order: 21 },
    { title: "House Robber II - Leetcode 213", youtubeUrl: "https://www.youtube.com/watch?v=rWAJCfYYOvM", order: 22 },
    { title: "Decode Ways - Leetcode 91", youtubeUrl: "https://www.youtube.com/watch?v=6aEyTjOwlJU", order: 23 },
    { title: "Unique Paths - Leetcode 62", youtubeUrl: "https://www.youtube.com/watch?v=IlEsdxuD4lY", order: 24 },
    { title: "Jump Game - Leetcode 55", youtubeUrl: "https://www.youtube.com/watch?v=Yan0cv2cLy8", order: 25 },
    { title: "Clone Graph - Leetcode 133", youtubeUrl: "https://www.youtube.com/watch?v=mQeF6bN8hMk", order: 26 },
    { title: "Course Schedule - Leetcode 207", youtubeUrl: "https://www.youtube.com/watch?v=EgI5nU9etnU", order: 27 },
    { title: "Pacific Atlantic Water Flow - Leetcode 417", youtubeUrl: "https://www.youtube.com/watch?v=s-VkcjHqkGI", order: 28 },
    { title: "Number of Islands - Leetcode 200", youtubeUrl: "https://www.youtube.com/watch?v=pV2kpPD66nE", order: 29 },
    { title: "Longest Consecutive Sequence - Leetcode 128", youtubeUrl: "https://www.youtube.com/watch?v=P6RZZMu_maU", order: 30 },
    { title: "Alien Dictionary - Leetcode 269", youtubeUrl: "https://www.youtube.com/watch?v=6kTZYvNNyps", order: 31 },
    { title: "Graph Valid Tree - Leetcode 261", youtubeUrl: "https://www.youtube.com/watch?v=bXsUuownnoQ", order: 32 },
    { title: "Number of Connected Components - Leetcode 323", youtubeUrl: "https://www.youtube.com/watch?v=8f1XPm4WOUc", order: 33 },
    { title: "Insert Interval - Leetcode 57", youtubeUrl: "https://www.youtube.com/watch?v=A8NUOmlwOlM", order: 34 },
    { title: "Merge Intervals - Leetcode 56", youtubeUrl: "https://www.youtube.com/watch?v=44H3cEC2fFM", order: 35 },
    { title: "Non-Overlapping Intervals - Leetcode 435", youtubeUrl: "https://www.youtube.com/watch?v=nONCGxWoUfM", order: 36 },
    { title: "Meeting Rooms - Leetcode 252", youtubeUrl: "https://www.youtube.com/watch?v=PaJxqZVPhbg", order: 37 },
    { title: "Meeting Rooms II - Leetcode 253", youtubeUrl: "https://www.youtube.com/watch?v=FdzJmTCVyJU", order: 38 },
    { title: "Reverse Linked List - Leetcode 206", youtubeUrl: "https://www.youtube.com/watch?v=G0_I-ZF0S38", order: 39 },
    { title: "Linked List Cycle - Leetcode 141", youtubeUrl: "https://www.youtube.com/watch?v=gBTe7lFR3vc", order: 40 },
    { title: "Merge Two Sorted Lists - Leetcode 21", youtubeUrl: "https://www.youtube.com/watch?v=XIdigk956u0", order: 41 },
    { title: "Merge K Sorted Lists - Leetcode 23", youtubeUrl: "https://www.youtube.com/watch?v=q5a5OiGbT6Q", order: 42 },
    { title: "Remove Nth Node from End - Leetcode 19", youtubeUrl: "https://www.youtube.com/watch?v=XVuQxVej6y8", order: 43 },
    { title: "Reorder List - Leetcode 143", youtubeUrl: "https://www.youtube.com/watch?v=S5bfdUTrKLM", order: 44 },
    { title: "Set Matrix Zeroes - Leetcode 73", youtubeUrl: "https://www.youtube.com/watch?v=T41rL0L3Pnw", order: 45 },
    { title: "Spiral Matrix - Leetcode 54", youtubeUrl: "https://www.youtube.com/watch?v=BJnMZNwUk1M", order: 46 },
    { title: "Rotate Image - Leetcode 48", youtubeUrl: "https://www.youtube.com/watch?v=fMSJSS7eO1w", order: 47 },
    { title: "Word Search - Leetcode 79", youtubeUrl: "https://www.youtube.com/watch?v=pfiQ_PS1g8E", order: 48 },
    { title: "Longest Substring Without Repeating Characters - Leetcode 3", youtubeUrl: "https://www.youtube.com/watch?v=wiGpQwVHdE0", order: 49 },
    { title: "Longest Repeating Character Replacement - Leetcode 424", youtubeUrl: "https://www.youtube.com/watch?v=gqXU1UyA8pk", order: 50 },
    { title: "Minimum Window Substring - Leetcode 76", youtubeUrl: "https://www.youtube.com/watch?v=jSto0O4AJbM", order: 51 },
    { title: "Group Anagrams - Leetcode 49", youtubeUrl: "https://www.youtube.com/watch?v=vzdNOK2oB2E", order: 52 },
    { title: "Valid Parentheses - Leetcode 20", youtubeUrl: "https://www.youtube.com/watch?v=WTzjTskDFMg", order: 53 },
    { title: "Valid Palindrome - Leetcode 125", youtubeUrl: "https://www.youtube.com/watch?v=jJXJ16kPFWg", order: 54 },
    { title: "Longest Palindromic Substring - Leetcode 5", youtubeUrl: "https://www.youtube.com/watch?v=XYQecbcd6_c", order: 55 },
    { title: "Palindromic Substrings - Leetcode 647", youtubeUrl: "https://www.youtube.com/watch?v=4RACzI5-du8", order: 56 },
    { title: "Encode and Decode Strings - Leetcode 271", youtubeUrl: "https://www.youtube.com/watch?v=B1k_sxOSgv8", order: 57 },
    { title: "Maximum Depth of Binary Tree - Leetcode 104", youtubeUrl: "https://www.youtube.com/watch?v=hTM3phVI6YQ", order: 58 },
    { title: "Same Tree - Leetcode 100", youtubeUrl: "https://www.youtube.com/watch?v=vRbbcKXCxOw", order: 59 },
    { title: "Invert Binary Tree - Leetcode 226", youtubeUrl: "https://www.youtube.com/watch?v=OnSn2XEQ4MY", order: 60 },
    { title: "Binary Tree Maximum Path Sum - Leetcode 124", youtubeUrl: "https://www.youtube.com/watch?v=Hr5cWUld4vU", order: 61 },
    { title: "Binary Tree Level Order Traversal - Leetcode 102", youtubeUrl: "https://www.youtube.com/watch?v=6ZnyEApgFYg", order: 62 },
    { title: "Serialize and Deserialize Binary Tree - Leetcode 297", youtubeUrl: "https://www.youtube.com/watch?v=u4JAi2JJhI8", order: 63 },
    { title: "Subtree of Another Tree - Leetcode 572", youtubeUrl: "https://www.youtube.com/watch?v=E36O5SWp-LE", order: 64 },
    { title: "Construct Binary Tree from Preorder and Inorder - Leetcode 105", youtubeUrl: "https://www.youtube.com/watch?v=ihj4IQGZ2zc", order: 65 },
    { title: "Validate Binary Search Tree - Leetcode 98", youtubeUrl: "https://www.youtube.com/watch?v=s6ATEkipzow", order: 66 },
    { title: "Kth Smallest Element in a BST - Leetcode 230", youtubeUrl: "https://www.youtube.com/watch?v=5LUXSvjmGCw", order: 67 },
    { title: "Lowest Common Ancestor of a BST - Leetcode 235", youtubeUrl: "https://www.youtube.com/watch?v=gs2LMfuOR9k", order: 68 },
    { title: "Implement Trie (Prefix Tree) - Leetcode 208", youtubeUrl: "https://www.youtube.com/watch?v=oobqoCJlHA0", order: 69 },
    { title: "Design Add and Search Words Data Structure - Leetcode 211", youtubeUrl: "https://www.youtube.com/watch?v=BTf05gs_8iU", order: 70 },
    { title: "Word Search II - Leetcode 212", youtubeUrl: "https://www.youtube.com/watch?v=asbcE9mZz_U", order: 71 },
    { title: "Top K Frequent Elements - Leetcode 347", youtubeUrl: "https://www.youtube.com/watch?v=YPTqKIgVk-k", order: 72 },
    { title: "Find Median from Data Stream - Leetcode 295", youtubeUrl: "https://www.youtube.com/watch?v=itmhHWaHupI", order: 73 },
    { title: "Valid Anagram - Leetcode 242", youtubeUrl: "https://www.youtube.com/watch?v=9UtInBqnCgA", order: 74 },
    { title: "Sum of Two Integers - Leetcode 371", youtubeUrl: "https://www.youtube.com/watch?v=gVUrDV4tZfY", order: 75 },
  ];

  const course = await prisma.course.create({
    data: {
      title: "NeetCode Blind 75",
      description: "The Blind 75 is a curated list of the most essential LeetCode problems for coding interview prep, with video solutions by NeetCode.",
      creatorId: admin.id,
      videos: { create: neetCodeVideos },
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
