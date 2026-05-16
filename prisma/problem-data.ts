export const problemCategories: Record<string, string> = {
  "Two Sum": "Arrays & Hashing",
  "Best Time to Buy and Sell Stock": "Sliding Window",
  "Contains Duplicate": "Arrays & Hashing",
  "Product of Array Except Self": "Arrays & Hashing",
  "Maximum Subarray": "Dynamic Programming",
  "Maximum Product Subarray": "Dynamic Programming",
  "Find Minimum in Rotated Sorted Array": "Binary Search",
  "Search in Rotated Sorted Array": "Binary Search",
  "3Sum": "Two Pointers",
  "Container With Most Water": "Two Pointers",
  "Number of 1 Bits": "Bit Manipulation",
  "Counting Bits": "Bit Manipulation",
  "Missing Number": "Bit Manipulation",
  "Reverse Bits": "Bit Manipulation",
  "Climbing Stairs": "Dynamic Programming",
  "Coin Change": "Dynamic Programming",
  "Longest Increasing Subsequence": "Dynamic Programming",
  "Longest Common Subsequence": "Dynamic Programming",
  "Word Break": "Dynamic Programming",
  "Combination Sum": "Backtracking",
  "House Robber": "Dynamic Programming",
  "House Robber II": "Dynamic Programming",
  "Decode Ways": "Dynamic Programming",
  "Unique Paths": "Dynamic Programming",
  "Jump Game": "Greedy",
  "Clone Graph": "Graphs",
  "Course Schedule": "Graphs",
  "Pacific Atlantic Water Flow": "Graphs",
  "Number of Islands": "Graphs",
  "Longest Consecutive Sequence": "Arrays & Hashing",
  "Alien Dictionary": "Graphs",
  "Graph Valid Tree": "Graphs",
  "Number of Connected Components in an Undirected Graph": "Graphs",
  "Insert Interval": "Intervals",
  "Merge Intervals": "Intervals",
  "Non-overlapping Intervals": "Intervals",
  "Meeting Rooms": "Intervals",
  "Meeting Rooms II": "Intervals",
  "Reverse Linked List": "Linked List",
  "Linked List Cycle": "Linked List",
  "Merge Two Sorted Lists": "Linked List",
  "Merge K Sorted Lists": "Linked List",
  "Remove Nth Node From End of List": "Linked List",
  "Reorder List": "Linked List",
  "Set Matrix Zeroes": "Matrix",
  "Spiral Matrix": "Matrix",
  "Rotate Image": "Matrix",
  "Word Search": "Backtracking",
  "Longest Substring Without Repeating Characters": "Sliding Window",
  "Longest Repeating Character Replacement": "Sliding Window",
  "Minimum Window Substring": "Sliding Window",
  "Valid Anagram": "Arrays & Hashing",
  "Group Anagrams": "Arrays & Hashing",
  "Valid Parentheses": "Stack",
  "Valid Palindrome": "Two Pointers",
  "Longest Palindromic Substring": "Strings",
  "Palindromic Substrings": "Strings",
  "Encode and Decode Strings": "Arrays & Hashing",
  "Maximum Depth of Binary Tree": "Trees",
  "Same Tree": "Trees",
  "Invert Binary Tree": "Trees",
  "Binary Tree Maximum Path Sum": "Trees",
  "Binary Tree Level Order Traversal": "Trees",
  "Serialize and Deserialize Binary Tree": "Trees",
  "Subtree of Another Tree": "Trees",
  "Construct Binary Tree from Preorder and Inorder Traversal": "Trees",
  "Validate Binary Search Tree": "Trees",
  "Kth Smallest Element in a BST": "Trees",
  "Lowest Common Ancestor of a BST": "Trees",
  "Implement Trie (Prefix Tree)": "Tries",
  "Design Add and Search Words Data Structure": "Tries",
  "Word Search II": "Tries",
  "Top K Frequent Elements": "Arrays & Hashing",
  "Find Median from Data Stream": "Heap / Priority Queue",
  "Sum of Two Integers": "Bit Manipulation",
};

export const problemDescriptions: Record<string, string> = {
  "Two Sum": `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers that add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

**Input Format:**
- First line: an integer n (the number of elements in the array)
- Second line: n space-separated integers (the array elements)
- Third line: an integer target

**Output Format:**
- Print the two indices as an array, e.g., \`[0, 1]\`

**Example 1:**
- Input:
  \`\`\`
  4
  2 7 11 15
  9
  \`\`\`
- Output: \`[0, 1]\`

**Example 2:**
- Input:
  \`\`\`
  3
  3 2 4
  6
  \`\`\`
- Output: \`[1, 2]\`

**Example 3:**
- Input:
  \`\`\`
  2
  3 3
  6
  \`\`\`
- Output: \`[0, 1]\`

**Constraints:**
- \`2 <= nums.length <= 10^4\`
- \`-10^9 <= nums[i] <= 10^9\`
- \`-10^9 <= target <= 10^9\``,

  "Best Time to Buy and Sell Stock": `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`ith\` day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve. If no profit is possible, return \`0\`.

**Input Format:**
- First line: an integer n (the number of days)
- Second line: n space-separated integers (the stock prices)

**Output Format:**
- Print the maximum profit as an integer

**Example 1:**
- Input:
  \`\`\`
  6
  7 1 5 3 6 4
  \`\`\`
- Output: \`5\`

**Example 2:**
- Input:
  \`\`\`
  5
  7 6 4 3 1
  \`\`\`
- Output: \`0\`

**Constraints:**
- \`1 <= prices.length <= 10^5\`
- \`0 <= prices[i] <= 10^4\``,

  "Contains Duplicate": `Given an integer array \`nums\`, return \`true\` if any value appears at least twice in the array, and return \`false\` if every element is distinct.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the array elements)

**Output Format:**
- Print \`true\` if any duplicate exists, \`false\` otherwise

**Example 1:**
- Input:
  \`\`\`
  4
  1 2 3 1
  \`\`\`
- Output: \`true\`

**Example 2:**
- Input:
  \`\`\`
  4
  1 2 3 4
  \`\`\`
- Output: \`false\`

**Example 3:**
- Input:
  \`\`\`
  10
  1 1 1 3 3 4 3 2 4 2
  \`\`\`
- Output: \`true\`

**Constraints:**
- \`1 <= nums.length <= 10^5\`
- \`-10^9 <= nums[i] <= 10^9\``,

  "Product of Array Except Self": `Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`.

You must solve it without using division and in O(n) time.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the array elements)

**Output Format:**
- Print n space-separated integers representing the product array

**Example 1:**
- Input:
  \`\`\`
  4
  1 2 3 4
  \`\`\`
- Output: \`24 12 8 6\`

**Example 2:**
- Input:
  \`\`\`
  5
  -1 1 0 -3 3
  \`\`\`
- Output: \`0 0 9 0 0\`

**Constraints:**
- \`2 <= nums.length <= 10^5\`
- \`-30 <= nums[i] <= 30\`
- The product of any prefix or suffix fits in a 32-bit integer.

**Follow up:** Can you solve it in O(1) extra space complexity? (The output array does not count as extra space.)`,

  "Maximum Subarray": `Given an integer array \`nums\`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the array elements)

**Output Format:**
- Print the maximum subarray sum as an integer

**Example 1:**
- Input:
  \`\`\`
  9
  -2 1 -3 4 -1 2 1 -5 4
  \`\`\`
- Output: \`6\`

**Example 2:**
- Input:
  \`\`\`
  1
  1
  \`\`\`
- Output: \`1\`

**Example 3:**
- Input:
  \`\`\`
  5
  5 4 -1 7 8
  \`\`\`
- Output: \`23\`

**Constraints:**
- \`1 <= nums.length <= 10^5\`
- \`-10^4 <= nums[i] <= 10^4\``,

  "Maximum Product Subarray": `Given an integer array \`nums\`, find a contiguous non-empty subarray within the array that has the largest product, and return the product.

The test cases are generated so that the answer will fit in a 32-bit integer.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the array elements)

**Output Format:**
- Print the maximum product as an integer

**Example 1:**
- Input:
  \`\`\`
  4
  2 3 -2 4
  \`\`\`
- Output: \`6\`

**Example 2:**
- Input:
  \`\`\`
  3
  -2 0 -1
  \`\`\`
- Output: \`0\`

**Constraints:**
- \`1 <= nums.length <= 2 * 10^4\`
- \`-10 <= nums[i] <= 10\``,

  "Find Minimum in Rotated Sorted Array": `Suppose an array of length \`n\` sorted in ascending order is rotated between 1 and \`n\` times. Given the rotated array \`nums\` of unique elements, return the minimum element.

You must write an algorithm that runs in O(log n) time.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the rotated sorted array)

**Output Format:**
- Print the minimum element as an integer

**Example 1:**
- Input:
  \`\`\`
  5
  3 4 5 1 2
  \`\`\`
- Output: \`1\`

**Example 2:**
- Input:
  \`\`\`
  7
  4 5 6 7 0 1 2
  \`\`\`
- Output: \`0\`

**Example 3:**
- Input:
  \`\`\`
  4
  11 13 15 17
  \`\`\`
- Output: \`11\`

**Constraints:**
- \`n == nums.length\`
- \`1 <= n <= 5000\`
- \`-5000 <= nums[i] <= 5000\`
- All elements are unique.`,

  "Search in Rotated Sorted Array": `There is an integer array \`nums\` sorted in ascending order (with distinct values) that is rotated at an unknown pivot.

Given \`nums\` and an integer \`target\`, return the index of \`target\` if it is in \`nums\`, or \`-1\` if it is not.

You must write an algorithm with O(log n) runtime complexity.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the rotated sorted array)
- Third line: an integer target

**Output Format:**
- Print the index of target (0-based), or -1 if not found

**Example 1:**
- Input:
  \`\`\`
  7
  4 5 6 7 0 1 2
  0
  \`\`\`
- Output: \`4\`

**Example 2:**
- Input:
  \`\`\`
  7
  4 5 6 7 0 1 2
  3
  \`\`\`
- Output: \`-1\`

**Example 3:**
- Input:
  \`\`\`
  1
  1
  0
  \`\`\`
- Output: \`-1\`

**Constraints:**
- \`1 <= nums.length <= 5000\`
- \`-10^4 <= nums[i] <= 10^4\`
- All values are unique.`,

  "3Sum": `Given an integer array \`nums\`, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

The solution set must not contain duplicate triplets.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the array elements)

**Output Format:**
- Print each triplet as a comma-separated list inside brackets, e.g., \`[-1,-1,2]\`, separated by spaces if multiple

**Example 1:**
- Input:
  \`\`\`
  6
  -1 0 1 2 -1 -4
  \`\`\`
- Output: \`[-1,-1,2] [-1,0,1]\`

**Example 2:**
- Input:
  \`\`\`
  3
  0 1 1
  \`\`\`
- Output: (empty, print nothing)

**Example 3:**
- Input:
  \`\`\`
  3
  0 0 0
  \`\`\`
- Output: \`[0,0,0]\`

**Constraints:**
- \`3 <= nums.length <= 3000\`
- \`-10^5 <= nums[i] <= 10^5\``,

  "Container With Most Water": `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`ith\` line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container that holds the most water. Return the maximum amount of water.

**Input Format:**
- First line: an integer n (the number of lines)
- Second line: n space-separated integers (the heights)

**Output Format:**
- Print the maximum area as an integer

**Example 1:**
- Input:
  \`\`\`
  9
  1 8 6 2 5 4 8 3 7
  \`\`\`
- Output: \`49\`

**Example 2:**
- Input:
  \`\`\`
  2
  1 1
  \`\`\`
- Output: \`1\`

**Constraints:**
- \`n == height.length\`
- \`2 <= n <= 10^5\`
- \`0 <= height[i] <= 10^4\``,

  "Number of 1 Bits": `Write a function that takes the binary representation of a positive integer and returns the number of set bits it has (also known as the Hamming weight).

**Input Format:**
- First line: an integer n

**Output Format:**
- Print the number of 1 bits as an integer

**Example 1:**
- Input:
  \`\`\`
  11
  \`\`\`
- Output: \`3\`

**Example 2:**
- Input:
  \`\`\`
  128
  \`\`\`
- Output: \`1\`

**Example 3:**
- Input:
  \`\`\`
  2147483645
  \`\`\`
- Output: \`30\`

**Constraints:**
- \`1 <= n <= 2^31 - 1\``,

  "Counting Bits": `Given an integer \`n\`, return an array \`ans\` of length \`n + 1\` such that for each \`i\` (\`0 <= i <= n\`), \`ans[i]\` is the number of 1's in the binary representation of \`i\`.

**Input Format:**
- First line: an integer n

**Output Format:**
- Print n+1 space-separated integers representing the bit counts

**Example 1:**
- Input:
  \`\`\`
  2
  \`\`\`
- Output: \`0 1 1\`

**Example 2:**
- Input:
  \`\`\`
  5
  \`\`\`
- Output: \`0 1 1 2 1 2\`

**Constraints:**
- \`0 <= n <= 10^5\`

**Follow up:** Can you do it in O(n) time?`,

  "Missing Number": `Given an array \`nums\` containing \`n\` distinct numbers in the range \`[0, n]\`, return the only number in the range that is missing from the array.

**Input Format:**
- First line: an integer n (the length of the array)
- Second line: n space-separated integers (the array elements)

**Output Format:**
- Print the missing number as an integer

**Example 1:**
- Input:
  \`\`\`
  3
  3 0 1
  \`\`\`
- Output: \`2\`

**Example 2:**
- Input:
  \`\`\`
  2
  0 1
  \`\`\`
- Output: \`2\`

**Example 3:**
- Input:
  \`\`\`
  9
  9 6 4 2 3 5 7 0 1
  \`\`\`
- Output: \`8\`

**Constraints:**
- \`n == nums.length\`
- \`1 <= n <= 10^4\`
- \`0 <= nums[i] <= n\`
- All numbers are unique.`,

  "Reverse Bits": `Reverse bits of a given 32-bit unsigned integer.

**Input Format:**
- First line: an unsigned integer n

**Output Format:**
- Print the integer resulting from reversing its bits

**Example 1:**
- Input:
  \`\`\`
  43261596
  \`\`\`
- Output: \`964176192\`

**Example 2:**
- Input:
  \`\`\`
  4294967293
  \`\`\`
- Output: \`3221225471\`

**Constraints:**
- The input must be a 32-bit unsigned integer.`,

  "Climbing Stairs": `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?

**Input Format:**
- First line: an integer n (the number of steps)

**Output Format:**
- Print the number of distinct ways as an integer

**Example 1:**
- Input:
  \`\`\`
  2
  \`\`\`
- Output: \`2\`

**Example 2:**
- Input:
  \`\`\`
  3
  \`\`\`
- Output: \`3\`

**Constraints:**
- \`1 <= n <= 45\``,

  "Coin Change": `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount cannot be made, return \`-1\`.

**Input Format:**
- First line: an integer n (the number of coin denominations)
- Second line: n space-separated integers (the coin denominations)
- Third line: an integer amount

**Output Format:**
- Print the minimum number of coins needed, or -1 if impossible

**Example 1:**
- Input:
  \`\`\`
  3
  1 2 5
  11
  \`\`\`
- Output: \`3\`

**Example 2:**
- Input:
  \`\`\`
  1
  2
  3
  \`\`\`
- Output: \`-1\`

**Example 3:**
- Input:
  \`\`\`
  1
  1
  0
  \`\`\`
- Output: \`0\`

**Constraints:**
- \`1 <= coins.length <= 12\`
- \`1 <= coins[i] <= 2^31 - 1\`
- \`0 <= amount <= 10^4\``,

  "Longest Increasing Subsequence": `Given an integer array \`nums\`, return the length of the longest strictly increasing subsequence.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the array elements)

**Output Format:**
- Print the length of the longest increasing subsequence as an integer

**Example 1:**
- Input:
  \`\`\`
  8
  10 9 2 5 3 7 101 18
  \`\`\`
- Output: \`4\`

**Example 2:**
- Input:
  \`\`\`
  6
  0 1 0 3 2 3
  \`\`\`
- Output: \`4\`

**Example 3:**
- Input:
  \`\`\`
  7
  7 7 7 7 7 7 7
  \`\`\`
- Output: \`1\`

**Constraints:**
- \`1 <= nums.length <= 2500\`
- \`-10^4 <= nums[i] <= 10^4\`

**Follow up:** Can you solve it in O(n log n) time?`,

  "Longest Common Subsequence": `Given two strings \`text1\` and \`text2\`, return the length of their longest common subsequence. If there is no common subsequence, return \`0\`.

A subsequence is a sequence that can be derived from the string by deleting some or no characters without changing the order.

**Input Format:**
- First line: a string text1
- Second line: a string text2

**Output Format:**
- Print the length of the longest common subsequence as an integer

**Example 1:**
- Input:
  \`\`\`
  abcde
  ace
  \`\`\`
- Output: \`3\`

**Example 2:**
- Input:
  \`\`\`
  abc
  abc
  \`\`\`
- Output: \`3\`

**Example 3:**
- Input:
  \`\`\`
  abc
  def
  \`\`\`
- Output: \`0\`

**Constraints:**
- \`1 <= text1.length, text2.length <= 1000\`
- The strings consist of lowercase English characters.`,

  "Word Break": `Given a string \`s\` and a dictionary of strings \`wordDict\`, return \`true\` if \`s\` can be segmented into a space-separated sequence of one or more dictionary words.

**Input Format:**
- First line: the string s
- Second line: an integer n (the number of words in the dictionary)
- Third line: n space-separated strings (the dictionary words)

**Output Format:**
- Print \`true\` if the string can be segmented, \`false\` otherwise

**Example 1:**
- Input:
  \`\`\`
  leetcode
  2
  leet code
  \`\`\`
- Output: \`true\`

**Example 2:**
- Input:
  \`\`\`
  applepenapple
  2
  apple pen
  \`\`\`
- Output: \`true\`

**Example 3:**
- Input:
  \`\`\`
  catsandog
  5
  cats dog sand and cat
  \`\`\`
- Output: \`false\`

**Constraints:**
- \`1 <= s.length <= 300\`
- \`1 <= wordDict.length <= 1000\`
- \`1 <= wordDict[i].length <= 20\``,

  "Combination Sum": `Given an array of distinct integers \`candidates\` and a target integer \`target\`, return a list of all unique combinations of \`candidates\` where the chosen numbers sum to \`target\`. You may use the same number an unlimited number of times.

**Input Format:**
- First line: an integer n (the number of candidates)
- Second line: n space-separated integers (the candidate values)
- Third line: an integer target

**Output Format:**
- Print each combination as a comma-separated list in brackets, e.g., \`[2,2,3]\`, separated by spaces if multiple

**Example 1:**
- Input:
  \`\`\`
  4
  2 3 6 7
  7
  \`\`\`
- Output: \`[2,2,3] [7]\`

**Example 2:**
- Input:
  \`\`\`
  3
  2 3 5
  8
  \`\`\`
- Output: \`[2,2,2,2] [2,3,3] [3,5]\`

**Example 3:**
- Input:
  \`\`\`
  1
  2
  1
  \`\`\`
- Output: (empty, print nothing)

**Constraints:**
- \`1 <= candidates.length <= 30\`
- \`2 <= candidates[i] <= 40\`
- All elements are distinct.`,

  "House Robber": `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. Adjacent houses have security systems that will alert police if two adjacent houses are broken into on the same night.

Return the maximum amount of money you can rob tonight without alerting the police.

**Input Format:**
- First line: an integer n (the number of houses)
- Second line: n space-separated integers (the money in each house)

**Output Format:**
- Print the maximum amount that can be robbed as an integer

**Example 1:**
- Input:
  \`\`\`
  4
  1 2 3 1
  \`\`\`
- Output: \`4\`

**Example 2:**
- Input:
  \`\`\`
  5
  2 7 9 3 1
  \`\`\`
- Output: \`12\`

**Constraints:**
- \`1 <= nums.length <= 100\`
- \`0 <= nums[i] <= 400\``,

  "House Robber II": `You are a robber planning to rob houses arranged in a circle. All houses are arranged in a circle, so the first and last house are adjacent. Return the maximum amount you can rob.

**Input Format:**
- First line: an integer n (the number of houses)
- Second line: n space-separated integers (the money in each house)

**Output Format:**
- Print the maximum amount that can be robbed as an integer

**Example 1:**
- Input:
  \`\`\`
  3
  2 3 2
  \`\`\`
- Output: \`3\`

**Example 2:**
- Input:
  \`\`\`
  4
  1 2 3 1
  \`\`\`
- Output: \`4\`

**Example 3:**
- Input:
  \`\`\`
  3
  1 2 3
  \`\`\`
- Output: \`3\`

**Constraints:**
- \`1 <= nums.length <= 100\`
- \`0 <= nums[i] <= 1000\``,

  "Decode Ways": `A message containing letters from A-Z can be encoded to numbers using the mapping: A=1, B=2, ..., Z=26. Given a string \`s\` containing only digits, return the number of ways to decode it.

**Input Format:**
- First line: a string s consisting of digits

**Output Format:**
- Print the number of ways to decode the string as an integer

**Example 1:**
- Input:
  \`\`\`
  12
  \`\`\`
- Output: \`2\`

**Example 2:**
- Input:
  \`\`\`
  226
  \`\`\`
- Output: \`3\`

**Example 3:**
- Input:
  \`\`\`
  06
  \`\`\`
- Output: \`0\`

**Constraints:**
- \`1 <= s.length <= 100\`
- \`s\` contains only digits.`,

  "Unique Paths": `There is a robot on an \`m x n\` grid. The robot starts at the top-left corner and wants to reach the bottom-right corner. The robot can only move down or right at any point.

How many possible unique paths are there?

**Input Format:**
- First line: two space-separated integers m and n (grid dimensions)

**Output Format:**
- Print the number of unique paths as an integer

**Example 1:**
- Input:
  \`\`\`
  3 7
  \`\`\`
- Output: \`28\`

**Example 2:**
- Input:
  \`\`\`
  3 2
  \`\`\`
- Output: \`3\`

**Constraints:**
- \`1 <= m, n <= 100\`
- The answer will be less than \`2 * 10^9\``,

  "Jump Game": `You are given an integer array \`nums\`. You are initially positioned at the first index. Each element in the array represents your maximum jump length from that position.

Return \`true\` if you can reach the last index, or \`false\` otherwise.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the jump lengths)

**Output Format:**
- Print \`true\` if the last index is reachable, \`false\` otherwise

**Example 1:**
- Input:
  \`\`\`
  5
  2 3 1 1 4
  \`\`\`
- Output: \`true\`

**Example 2:**
- Input:
  \`\`\`
  5
  3 2 1 0 4
  \`\`\`
- Output: \`false\`

**Constraints:**
- \`1 <= nums.length <= 10^4\`
- \`0 <= nums[i] <= 10^5\``,

  "Clone Graph": `Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph. Each node contains a value (integer) and a list of its neighbors.

**Input Format:**
- First line: an integer n (the number of nodes)
- Next n lines: each line contains the node value followed by its neighbor values, separated by spaces

**Output Format:**
- Print the adjacency list of the cloned graph in the same format: each node value followed by its neighbor values

**Example 1:**
- Input:
  \`\`\`
  4
  1 2 4
  2 1 3
  3 2 4
  4 1 3
  \`\`\`
- Output:
  \`\`\`
  1 2 4
  2 1 3
  3 2 4
  4 1 3
  \`\`\`

**Constraints:**
- \`0 <= nodes <= 100\`
- \`1 <= Node.val <= 100\`
- Node.val is unique.`,

  "Course Schedule": `There are a total of \`numCourses\` courses you have to take. You are given prerequisites array where \`prerequisites[i] = [a, b]\` means you must take course b before course a. Return \`true\` if you can finish all courses.

**Input Format:**
- First line: two space-separated integers numCourses and p (the number of prerequisites)
- Next p lines: each line contains two space-separated integers representing a prerequisite pair [a, b]

**Output Format:**
- Print \`true\` if all courses can be finished, \`false\` otherwise

**Example 1:**
- Input:
  \`\`\`
  2 1
  1 0
  \`\`\`
- Output: \`true\`

**Example 2:**
- Input:
  \`\`\`
  2 2
  1 0
  0 1
  \`\`\`
- Output: \`false\`

**Constraints:**
- \`1 <= numCourses <= 2000\`
- \`0 <= prerequisites.length <= 5000\``,

  "Pacific Atlantic Water Flow": `There is an m x n rectangular island that borders the Pacific Ocean (left and top) and Atlantic Ocean (right and bottom). Given a matrix of heights, return a list of grid coordinates where water can flow to both oceans.

**Input Format:**
- First line: two space-separated integers m and n (grid dimensions)
- Next m lines: each line contains n space-separated integers (the height values)

**Output Format:**
- Print each coordinate pair (row col) on its own line, sorted by row then column

**Constraints:**
- \`m == heights.length\`
- \`n == heights[0].length\`
- \`1 <= m, n <= 200\`
- \`0 <= heights[i][j] <= 10^5\``,

  "Number of Islands": `Given an \`m x n\` 2D binary grid which represents '1' (land) and '0' (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.

**Input Format:**
- First line: two space-separated integers m and n (grid dimensions)
- Next m lines: each line contains a string of n characters ('0' or '1')

**Output Format:**
- Print the number of islands as an integer

**Example 1:**
- Input:
  \`\`\`
  4 5
  11110
  11010
  11000
  00000
  \`\`\`
- Output: \`1\`

**Example 2:**
- Input:
  \`\`\`
  4 5
  11000
  11000
  00100
  00011
  \`\`\`
- Output: \`3\`

**Constraints:**
- \`m == grid.length\`
- \`n == grid[i].length\`
- \`1 <= m, n <= 300\``,

  "Longest Consecutive Sequence": `Given an unsorted array of integers, return the length of the longest consecutive elements sequence. Must run in O(n) time.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the array elements)

**Output Format:**
- Print the length of the longest consecutive sequence as an integer

**Example 1:**
- Input:
  \`\`\`
  6
  100 4 200 1 3 2
  \`\`\`
- Output: \`4\`

**Example 2:**
- Input:
  \`\`\`
  10
  0 3 7 2 5 8 4 6 0 1
  \`\`\`
- Output: \`9\`

**Constraints:**
- \`0 <= nums.length <= 10^5\`
- \`-10^9 <= nums[i] <= 10^9\``,

  "Alien Dictionary": `There is a new alien language that uses the English alphabet. Given a list of words sorted lexicographically, return the order of letters. If invalid, return an empty string.

**Input Format:**
- First line: an integer n (the number of words)
- Next n lines: each line contains a word

**Output Format:**
- Print the letter order as a continuous string, or nothing if invalid

**Constraints:**
- \`1 <= words.length <= 100\`
- \`1 <= words[i].length <= 100\``,

  "Graph Valid Tree": `Given n nodes labeled from 0 to n-1 and a list of undirected edges, check if these edges make up a valid tree.

**Input Format:**
- First line: two space-separated integers n and e (number of nodes and edges)
- Next e lines: each line contains two space-separated integers u v representing an edge

**Output Format:**
- Print \`true\` if the graph is a valid tree, \`false\` otherwise

**Constraints:**
- \`1 <= n <= 2000\`
- \`0 <= edges.length <= 5000\``,

  "Number of Connected Components in an Undirected Graph": `Given n nodes labeled from 0 to n-1 and edges, return the number of connected components.

**Input Format:**
- First line: two space-separated integers n and e (number of nodes and edges)
- Next e lines: each line contains two space-separated integers u v representing an edge

**Output Format:**
- Print the number of connected components as an integer

**Constraints:**
- \`1 <= n <= 2000\`
- \`0 <= edges.length <= 5000\``,

  "Insert Interval": `You are given an array of non-overlapping intervals sorted by start, and a new interval. Insert the new interval, merging if necessary.

**Input Format:**
- First line: an integer n (the number of intervals)
- Next n lines: each line contains two space-separated integers start end (an interval)
- Last line: two space-separated integers newStart newEnd (the new interval)

**Output Format:**
- Print the resulting intervals, one per line, as \`start end\`

**Example 1:**
- Input:
  \`\`\`
  2
  1 3
  6 9
  2 5
  \`\`\`
- Output:
  \`\`\`
  1 5
  6 9
  \`\`\`

**Constraints:**
- \`0 <= intervals.length <= 10^4\`
- \`intervals[i].length == 2\``,

  "Merge Intervals": `Given an array of intervals, merge all overlapping intervals.

**Input Format:**
- First line: an integer n (the number of intervals)
- Next n lines: each line contains two space-separated integers start end (an interval)

**Output Format:**
- Print the merged intervals, one per line, as \`start end\`

**Example 1:**
- Input:
  \`\`\`
  4
  1 3
  2 6
  8 10
  15 18
  \`\`\`
- Output:
  \`\`\`
  1 6
  8 10
  15 18
  \`\`\`

**Constraints:**
- \`1 <= intervals.length <= 10^4\``,

  "Non-overlapping Intervals": `Given an array of intervals, return the minimum number to remove to make the rest non-overlapping.

**Input Format:**
- First line: an integer n (the number of intervals)
- Next n lines: each line contains two space-separated integers start end (an interval)

**Output Format:**
- Print the minimum number of intervals to remove as an integer

**Constraints:**
- \`1 <= intervals.length <= 10^5\``,

  "Meeting Rooms": `Given an array of meeting time intervals, determine if a person could attend all meetings.

**Input Format:**
- First line: an integer n (the number of meetings)
- Next n lines: each line contains two space-separated integers start end (a meeting interval)

**Output Format:**
- Print \`true\` if all meetings can be attended, \`false\` otherwise

**Constraints:**
- \`0 <= intervals.length <= 10^4\``,

  "Meeting Rooms II": `Given an array of meeting time intervals, return the minimum number of conference rooms required.

**Input Format:**
- First line: an integer n (the number of meetings)
- Next n lines: each line contains two space-separated integers start end (a meeting interval)

**Output Format:**
- Print the minimum number of rooms needed as an integer

**Constraints:**
- \`0 <= intervals.length <= 10^4\``,

  "Reverse Linked List": `Given the head of a singly linked list, reverse the list and return the new head.

**Input Format:**
- First line: an integer n (the number of nodes)
- Second line: n space-separated integers (the node values)

**Output Format:**
- Print n space-separated integers representing the reversed list values

**Example 1:**
- Input:
  \`\`\`
  5
  1 2 3 4 5
  \`\`\`
- Output: \`5 4 3 2 1\`

**Constraints:**
- \`0 <= nodes <= 5000\`
- \`-5000 <= Node.val <= 5000\``,

  "Linked List Cycle": `Given head of a linked list, determine if it has a cycle. Return true if there is a cycle.

**Input Format:**
- First line: an integer n (the number of nodes in the list)
- Second line: n space-separated integers (the node values)
- Third line: an integer pos (-1 if no cycle, otherwise the 0-indexed position where the tail connects)

**Output Format:**
- Print \`true\` if the list has a cycle, \`false\` otherwise

**Constraints:**
- \`0 <= nodes <= 10^4\`
- \`-10^5 <= Node.val <= 10^5\``,

  "Merge Two Sorted Lists": `Merge two sorted linked lists into one sorted list and return the head.

**Input Format:**
- First line: an integer n (number of nodes in first list)
- Second line: n space-separated integers (first list values, sorted)
- Third line: an integer m (number of nodes in second list)
- Fourth line: m space-separated integers (second list values, sorted)

**Output Format:**
- Print n+m space-separated integers representing the merged sorted list values

**Constraints:**
- \`0 <= nodes <= 50\`
- \`-100 <= Node.val <= 100\``,

  "Merge K Sorted Lists": `Merge k sorted linked lists into one sorted list.

**Input Format:**
- First line: an integer k (the number of lists)
- For each of the k lists:
  - A line with an integer n (size of this list)
  - A line with n space-separated integers (the list values, sorted)

**Output Format:**
- Print the merged sorted list values as space-separated integers

**Constraints:**
- \`k == lists.length\`
- \`0 <= k <= 10^4\`
- \`0 <= lists[i].length <= 500\``,

  "Remove Nth Node From End of List": `Remove the nth node from the end of a linked list and return the head.

**Input Format:**
- First line: an integer n (the number of nodes)
- Second line: n space-separated integers (the node values)
- Third line: an integer k (the position from the end to remove, 1-indexed)

**Output Format:**
- Print the remaining node values as space-separated integers

**Constraints:**
- \`1 <= nodes <= 30\`
- \`1 <= n <= nodes\``,

  "Reorder List": `Reorder a linked list as L0 -> Ln -> L1 -> Ln-1 -> L2 -> ... without modifying node values.

**Input Format:**
- First line: an integer n (the number of nodes)
- Second line: n space-separated integers (the node values)

**Output Format:**
- Print the reordered list values as space-separated integers

**Constraints:**
- \`1 <= nodes <= 5 * 10^4\``,

  "Set Matrix Zeroes": `Given an m x n matrix, if an element is 0, set its entire row and column to 0 in-place.

**Input Format:**
- First line: two space-separated integers m and n (matrix dimensions)
- Next m lines: each line contains n space-separated integers (matrix row)

**Output Format:**
- Print the resulting matrix, one row per line, with n space-separated integers

**Constraints:**
- \`1 <= m, n <= 200\`
- \`-2^31 <= matrix[i][j] <= 2^31 - 1\``,

  "Spiral Matrix": `Given an m x n matrix, return all elements in spiral order (clockwise from top-left).

**Input Format:**
- First line: two space-separated integers m and n (matrix dimensions)
- Next m lines: each line contains n space-separated integers (matrix row)

**Output Format:**
- Print the spiral order elements as space-separated integers

**Constraints:**
- \`1 <= m, n <= 10\`
- \`-100 <= matrix[i][j] <= 100\``,

  "Rotate Image": `Rotate an n x n matrix by 90 degrees clockwise in-place.

**Input Format:**
- First line: an integer n (matrix dimension)
- Next n lines: each line contains n space-separated integers (matrix row)

**Output Format:**
- Print the rotated matrix, one row per line, with n space-separated integers

**Constraints:**
- \`1 <= n <= 20\`
- \`-1000 <= matrix[i][j] <= 1000\``,

  "Word Search": `Given an m x n board of characters and a word, return true if the word exists in the grid. Adjacent cells are horizontal or vertical neighbors.

**Input Format:**
- First line: two space-separated integers m and n (board dimensions)
- Next m lines: each line contains a string of n characters (the board row)
- Last line: the word to search for

**Output Format:**
- Print \`true\` if the word exists, \`false\` otherwise

**Constraints:**
- \`1 <= m, n <= 6\`
- \`1 <= word.length <= 15\``,

  "Longest Substring Without Repeating Characters": `Given a string, find the length of the longest substring without repeating characters.

**Input Format:**
- First line: a string s

**Output Format:**
- Print the length of the longest substring as an integer

**Example 1:**
- Input:
  \`\`\`
  abcabcbb
  \`\`\`
- Output: \`3\`

**Example 2:**
- Input:
  \`\`\`
  bbbbb
  \`\`\`
- Output: \`1\`

**Example 3:**
- Input:
  \`\`\`
  pwwkew
  \`\`\`
- Output: \`3\`

**Constraints:**
- \`0 <= s.length <= 5 * 10^4\`
- \`s\` consists of English letters, digits, symbols and spaces.`,

  "Longest Repeating Character Replacement": `Given a string and integer k, you can change any character to any other uppercase character at most k times. Return the length of the longest substring of the same character.

**Input Format:**
- First line: a string s (uppercase letters only)
- Second line: an integer k

**Output Format:**
- Print the length of the longest substring as an integer

**Constraints:**
- \`1 <= s.length <= 10^5\`
- \`s\` consists of uppercase English letters.
- \`0 <= k <= 10^5\``,

  "Minimum Window Substring": `Given two strings s and t, return the minimum window substring of s that contains all characters of t. Return empty string if none exists.

**Input Format:**
- First line: the string s
- Second line: the string t

**Output Format:**
- Print the minimum window substring, or nothing if none exists

**Constraints:**
- \`1 <= s.length, t.length <= 10^5\``,

  "Valid Anagram": `Given two strings s and t, return true if t is an anagram of s.

**Input Format:**
- First line: the string s
- Second line: the string t

**Output Format:**
- Print \`true\` if t is an anagram of s, \`false\` otherwise

**Example 1:**
- Input:
  \`\`\`
  anagram
  nagaram
  \`\`\`
- Output: \`true\`

**Constraints:**
- \`1 <= s.length, t.length <= 5 * 10^4\``,

  "Group Anagrams": `Given an array of strings, group the anagrams together.

**Input Format:**
- First line: an integer n (the number of strings)
- Next n lines: each line contains a string

**Output Format:**
- Print each group of anagrams on its own line, with strings space-separated

**Constraints:**
- \`1 <= strs.length <= 10^4\`
- \`0 <= strs[i].length <= 100\``,

  "Valid Parentheses": `Given a string containing just '(', ')', '{', '}', '[', ']', determine if it is valid. Brackets must close in the correct order.

**Input Format:**
- First line: a string s containing bracket characters

**Output Format:**
- Print \`true\` if the brackets are valid, \`false\` otherwise

**Example 1:**
- Input:
  \`\`\`
  ()[]{}
  \`\`\`
- Output: \`true\`

**Constraints:**
- \`1 <= s.length <= 10^4\``,

  "Valid Palindrome": `A phrase is a palindrome if it reads the same forward and backward after converting to lowercase and removing non-alphanumeric characters.

**Input Format:**
- First line: a string s

**Output Format:**
- Print \`true\` if the string is a palindrome, \`false\` otherwise

**Constraints:**
- \`1 <= s.length <= 2 * 10^5\``,

  "Longest Palindromic Substring": `Given a string, return the longest palindromic substring.

**Input Format:**
- First line: a string s

**Output Format:**
- Print the longest palindromic substring

**Constraints:**
- \`1 <= s.length <= 1000\``,

  "Palindromic Substrings": `Given a string, return the number of palindromic substrings.

**Input Format:**
- First line: a string s

**Output Format:**
- Print the number of palindromic substrings as an integer

**Constraints:**
- \`1 <= s.length <= 1000\``,

  "Encode and Decode Strings": `Design an algorithm to encode a list of strings into a single string and decode it back.

**Input Format:**
- First line: an integer n (the number of strings)
- Next n lines: each line contains a string

**Output Format:**
- Print the encoded string on one line, then the decoded list on the next line

**Constraints:**
- \`0 <= strs.length <= 100\`
- \`0 <= strs[i].length <= 200\``,

  "Maximum Depth of Binary Tree": `Given the root of a binary tree, return its maximum depth (the longest root-to-leaf path).

**Input Format:**
- First line: an integer n (the number of nodes in level order, -1 for null)
- Second line: n space-separated integers (the node values in level order, -1 for null)

**Output Format:**
- Print the maximum depth as an integer

**Constraints:**
- \`0 <= nodes <= 10^4\`
- \`-100 <= Node.val <= 100\``,

  "Same Tree": `Given two binary trees, return true if they are structurally identical.

**Input Format:**
- First line: an integer n (number of nodes in first tree, -1 for null included)
- Second line: n space-separated integers (first tree level order, -1 for null)
- Third line: an integer m (number of nodes in second tree, -1 for null)
- Fourth line: m space-separated integers (second tree level order, -1 for null)

**Output Format:**
- Print \`true\` if the trees are identical, \`false\` otherwise

**Constraints:**
- \`0 <= nodes <= 100\``,

  "Invert Binary Tree": `Invert a binary tree (swap every left and right child).

**Input Format:**
- First line: an integer n (number of nodes in level order, -1 for null)
- Second line: n space-separated integers (level order traversal, -1 for null)

**Output Format:**
- Print the inverted tree in level order, space-separated (-1 for null)

**Constraints:**
- \`0 <= nodes <= 100\``,

  "Binary Tree Maximum Path Sum": `A path in a binary tree is a sequence of nodes where each adjacent pair is connected by an edge. Return the maximum path sum. The path may start and end at any node.

**Input Format:**
- First line: an integer n (number of nodes in level order, -1 for null)
- Second line: n space-separated integers (level order traversal, -1 for null)

**Output Format:**
- Print the maximum path sum as an integer

**Constraints:**
- \`1 <= nodes <= 3 * 10^4\`
- \`-1000 <= Node.val <= 1000\``,

  "Binary Tree Level Order Traversal": `Return the level order traversal of a binary tree (left to right, level by level).

**Input Format:**
- First line: an integer n (number of nodes in level order, -1 for null)
- Second line: n space-separated integers (level order traversal, -1 for null)

**Output Format:**
- Print each level on its own line, with node values space-separated

**Constraints:**
- \`0 <= nodes <= 2000\``,

  "Serialize and Deserialize Binary Tree": `Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how the serialization works.

**Input Format:**
- First line: an integer n (number of nodes in level order, -1 for null)
- Second line: n space-separated integers (level order traversal, -1 for null)

**Output Format:**
- Print the level order traversal of the deserialized tree, space-separated

**Constraints:**
- \`0 <= nodes <= 10^4\``,

  "Subtree of Another Tree": `Given two binary trees root and subRoot, return true if subRoot is a subtree of root.

**Input Format:**
- First line: an integer n (nodes in main tree, -1 for null)
- Second line: n space-separated integers (main tree level order, -1 for null)
- Third line: an integer m (nodes in subtree, -1 for null)
- Fourth line: m space-separated integers (subtree level order, -1 for null)

**Output Format:**
- Print \`true\` if subRoot is a subtree, \`false\` otherwise

**Constraints:**
- \`0 <= nodes <= 2000\``,

  "Construct Binary Tree from Preorder and Inorder Traversal": `Given two integer arrays preorder and inorder, construct and return the binary tree.

**Input Format:**
- First line: an integer n (the number of nodes)
- Second line: n space-separated integers (preorder traversal)
- Third line: n space-separated integers (inorder traversal)

**Output Format:**
- Print the constructed tree in level order, space-separated (-1 for null)

**Constraints:**
- \`1 <= nodes <= 3000\`
- \`-3000 <= Node.val <= 3000\``,

  "Validate Binary Search Tree": `Given a binary tree, determine if it is a valid BST. A valid BST has left children less than the node and right children greater.

**Input Format:**
- First line: an integer n (number of nodes in level order, -1 for null)
- Second line: n space-separated integers (level order traversal, -1 for null)

**Output Format:**
- Print \`true\` if the tree is a valid BST, \`false\` otherwise

**Constraints:**
- \`0 <= nodes <= 10^4\`
- \`-2^31 <= Node.val <= 2^31 - 1\``,

  "Kth Smallest Element in a BST": `Given a BST and integer k, return the kth smallest value (1-indexed).

**Input Format:**
- First line: an integer n (number of nodes in level order, -1 for null)
- Second line: n space-separated integers (level order traversal, -1 for null)
- Third line: an integer k

**Output Format:**
- Print the kth smallest value as an integer

**Constraints:**
- \`1 <= nodes <= 10^4\``,

  "Lowest Common Ancestor of a BST": `Given a BST and two nodes, find their lowest common ancestor.

**Input Format:**
- First line: an integer n (number of nodes in level order, -1 for null)
- Second line: n space-separated integers (level order traversal, -1 for null)
- Third line: two space-separated integers p and q (the values of the two nodes)

**Output Format:**
- Print the value of the lowest common ancestor

**Constraints:**
- \`2 <= nodes <= 10^5\``,

  "Implement Trie (Prefix Tree)": `Implement a trie with insert, search, and startsWith methods.

**Input Format:**
- First line: an integer n (number of operations)
- Next n lines: each line contains an operation: \`insert <word>\`, \`search <word>\`, or \`startsWith <prefix>\`

**Output Format:**
- For each search and startsWith operation, print \`true\` or \`false\` on its own line

**Constraints:**
- \`1 <= word.length, prefix.length <= 2000\`
- At most \`3 * 10^4\` calls.`,

  "Design Add and Search Words Data Structure": `Design a data structure supporting adding words and searching with '.' as wildcard (matches any single character).

**Input Format:**
- First line: an integer n (number of operations)
- Next n lines: each line contains an operation: \`add <word>\` or \`search <word>\`

**Output Format:**
- For each search operation, print \`true\` or \`false\` on its own line

**Constraints:**
- \`1 <= word.length <= 25\`
- At most \`10^4\` calls.`,

  "Word Search II": `Given an m x n board and a list of words, return all words found on the board.

**Input Format:**
- First line: two space-separated integers m and n (board dimensions)
- Next m lines: each line contains a string of n characters (the board row)
- Next line: an integer k (the number of words)
- Next k lines: each line contains a word

**Output Format:**
- Print each found word on its own line

**Constraints:**
- \`1 <= m, n <= 12\`
- \`1 <= words.length <= 3 * 10^4\``,

  "Top K Frequent Elements": `Given an integer array and integer k, return the k most frequent elements.

**Input Format:**
- First line: an integer n (the number of elements)
- Second line: n space-separated integers (the array elements)
- Third line: an integer k

**Output Format:**
- Print k space-separated integers (the most frequent elements)

**Example 1:**
- Input:
  \`\`\`
  6
  1 1 1 2 2 3
  2
  \`\`\`
- Output: \`1 2\`

**Constraints:**
- \`1 <= nums.length <= 10^5\`
- \`-10^4 <= nums[i] <= 10^4\``,

  "Find Median from Data Stream": `Implement MedianFinder that finds the median of a stream of integers.

**Input Format:**
- First line: an integer n (number of operations)
- Next n lines: each line contains \`add <num>\` to add a number, or \`findMedian\` to get the median

**Output Format:**
- For each findMedian operation, print the median on its own line

**Constraints:**
- At most \`5 * 10^4\` calls.`,

  "Sum of Two Integers": `Given two integers a and b, return their sum without using the + or - operators.

**Input Format:**
- First line: two space-separated integers a and b

**Output Format:**
- Print the sum as an integer

**Constraints:**
- \`-1000 <= a, b <= 1000\``,
};
