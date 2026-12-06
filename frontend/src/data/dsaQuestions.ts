// Ultimate 150 DSA Interview Preparation Sheet
// Pattern-Based Problems for Coding Interviews

export interface BruteForceApproach {
  approach: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface OptimizedApproach {
  pattern: string;
  approach: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface DSAQuestion {
  id: number;
  title: string;
  slug: string;
  patternId: number;
  patternName: string;
  patternImportance: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tier: 1 | 2 | 3;
  isTop25: boolean;
  companies: string[];
  leetcodeUrl: string;
  description: string;
  inputOutput: string;
  bruteForce: BruteForceApproach;
  optimized: OptimizedApproach;
  timeComplexity: string;
  spaceComplexity: string;
  patternsToMaster: string[];
  clue: string;
  javaCode: string;
  variations: string[];
}

export interface DSAPatternMeta {
  id: number;
  name: string;
  importance: string;
  range: string;
  description: string;
  patternsToMaster: string[];
  javaConcepts: string;
}

export interface DSACheatSheetItem {
  clue: string;
  pattern: string;
}

export interface DSAStrategyBlock {
  days: string;
  topic: string;
  count: number;
  patternId: number;
}

export interface DSADailySchedule {
  activity: string;
  time: string;
  desc: string;
}

export interface DSASolvingRule {
  step: number;
  title: string;
  desc: string;
}

export interface DSAJavaConcept {
  concept: string;
  usage: string;
  codeSnippet: string;
}

export const TOP_25_DSA_IDS: number[] = [1, 2, 3, 4, 7, 8, 9, 11, 12, 15, 18, 21, 22, 24, 25, 33, 51, 55, 61, 63, 71, 75, 91, 121, 135];

export const DSA_PATTERNS: DSAPatternMeta[] = [
  {
    "id": 1,
    "name": "Arrays",
    "importance": "Very High",
    "range": "1\u201310",
    "description": "Arrays are among the most frequently tested topics in fresher coding interviews.",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "javaConcepts": "int[] arr = new int[n]; System.arraycopy(); Arrays.sort(); Arrays.fill();"
  },
  {
    "id": 2,
    "name": "HashMap and HashSet",
    "importance": "Very High",
    "range": "11\u201320",
    "description": "This is particularly important for your Java coding interviews.",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "javaConcepts": "Map<Integer, Integer> map = new HashMap<>(); map.put(num, map.getOrDefault(num, 0) + 1);"
  },
  {
    "id": 3,
    "name": "Two Pointers",
    "importance": "Very High",
    "range": "21\u201330",
    "description": "Critical for solving array and string search/partitioning in O(N) time with O(1) space.",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "javaConcepts": "int left = 0, right = arr.length - 1; while (left < right) { ... }"
  },
  {
    "id": 4,
    "name": "Sliding Window",
    "importance": "Very High",
    "range": "31\u201340",
    "description": "Subarray and substring problems requiring contiguous range optimization without recalculating.",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "javaConcepts": "int left = 0; for (int right = 0; right < n; right++) { add(right); while (condition) remove(left++); }"
  },
  {
    "id": 5,
    "name": "Strings",
    "importance": "Very High",
    "range": "41\u201350",
    "description": "Especially useful for service-based company coding assessments and online screenings.",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "javaConcepts": "StringBuilder sb = new StringBuilder(); sb.append(); sb.reverse(); s.charAt(i) - 'a';"
  },
  {
    "id": 6,
    "name": "Binary Search",
    "importance": "High",
    "range": "51\u201360",
    "description": "Logarithmic search over sorted arrays, monotonic answer spaces, and rotated arrays.",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "javaConcepts": "int mid = left + (right - left) / 2; // avoids integer overflow"
  },
  {
    "id": 7,
    "name": "Linked Lists",
    "importance": "High",
    "range": "61\u201370",
    "description": "Tests pointer manipulation, sentinel nodes, and in-place reference mutations.",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "javaConcepts": "ListNode dummy = new ListNode(0); dummy.next = head; ListNode slow = head, fast = head;"
  },
  {
    "id": 8,
    "name": "Stack and Queue",
    "importance": "Very High",
    "range": "71\u201380",
    "description": "LIFO and FIFO mechanics, monotonic stack for next-greater/smaller element, and bracket matching.",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "javaConcepts": "Deque<Integer> stack = new ArrayDeque<>(); stack.push(); stack.pop(); stack.peek();"
  },
  {
    "id": 9,
    "name": "Recursion and Backtracking",
    "importance": "High",
    "range": "81\u201390",
    "description": "Exhaustive exploration, permutation, combination, and constraint satisfaction problems.",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "javaConcepts": "tempList.add(nums[i]); backtrack(res, tempList, nums, i + 1); tempList.remove(tempList.size() - 1);"
  },
  {
    "id": 10,
    "name": "Binary Trees",
    "importance": "Very High",
    "range": "91\u2013100",
    "description": "Tree questions are important for product-company interviews.",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "javaConcepts": "Queue<TreeNode> q = new LinkedList<>(); q.offer(root); while(!q.isEmpty()) { int sz = q.size(); ... }"
  },
  {
    "id": 11,
    "name": "Heap and Priority Queue",
    "importance": "High",
    "range": "101\u2013110",
    "description": "Top-K elements, streaming medians, and optimal scheduling using binary heaps.",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "javaConcepts": "PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> b - a); // Max Heap"
  },
  {
    "id": 12,
    "name": "Graphs",
    "importance": "High",
    "range": "111\u2013120",
    "description": "Connected components, shortest paths, topological ordering, and bipartite checks.",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "javaConcepts": "List<List<Integer>> adj = new ArrayList<>(); int[] indegree = new int[numCourses];"
  },
  {
    "id": 13,
    "name": "Dynamic Programming",
    "importance": "Very High for product-based interviews",
    "range": "121\u2013130",
    "description": "Overlapping subproblems, state transitions, memoization, and bottom-up tabulation.",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "javaConcepts": "int[] dp = new int[n + 1]; dp[0] = 1; for(int i = 1; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];"
  },
  {
    "id": 14,
    "name": "Greedy and Intervals",
    "importance": "High",
    "range": "131\u2013140",
    "description": "Interval merging, activity selection, and local optimum selection yielding global optimum.",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "javaConcepts": "Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));"
  },
  {
    "id": 15,
    "name": "Bit Manipulation, Trie and Mathematics",
    "importance": "Medium to High",
    "range": "141\u2013150",
    "description": "Bitwise tricks, prefix tree (Trie) retrieval, fast exponentiation, and matrix rotations.",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "javaConcepts": "n & (n - 1); // clears lowest set bit; a ^ b; class TrieNode { TrieNode[] children = new TrieNode[26]; }"
  }
];

export const DSA_CHEAT_SHEET: DSACheatSheetItem[] = [
  {
    "clue": "Find duplicates",
    "pattern": "HashSet"
  },
  {
    "clue": "Count occurrences",
    "pattern": "HashMap"
  },
  {
    "clue": "Find a pair with target sum",
    "pattern": "HashMap / Two Pointers"
  },
  {
    "clue": "Sorted array",
    "pattern": "Binary Search / Two Pointers"
  },
  {
    "clue": "Contiguous subarray",
    "pattern": "Sliding Window / Prefix Sum"
  },
  {
    "clue": "Maximum sum of subarray",
    "pattern": "Kadane's / Sliding Window"
  },
  {
    "clue": "Longest substring",
    "pattern": "Sliding Window"
  },
  {
    "clue": "Reverse array/string",
    "pattern": "Two Pointers"
  },
  {
    "clue": "Find middle of linked list",
    "pattern": "Slow and Fast Pointers"
  },
  {
    "clue": "Detect linked list cycle",
    "pattern": "Floyd's Algorithm"
  },
  {
    "clue": "Matching brackets",
    "pattern": "Stack"
  },
  {
    "clue": "Next greater element",
    "pattern": "Monotonic Stack"
  },
  {
    "clue": "Top K elements",
    "pattern": "Heap"
  },
  {
    "clue": "Shortest path in unweighted graph",
    "pattern": "BFS"
  },
  {
    "clue": "Explore all graph connections",
    "pattern": "DFS"
  },
  {
    "clue": "Dependency ordering",
    "pattern": "Topological Sort"
  },
  {
    "clue": "All possible combinations",
    "pattern": "Backtracking"
  },
  {
    "clue": "Optimal solution with overlapping subproblems",
    "pattern": "Dynamic Programming"
  },
  {
    "clue": "Merge overlapping ranges",
    "pattern": "Intervals"
  },
  {
    "clue": "Find minimum feasible answer",
    "pattern": "Binary Search on Answer"
  },
  {
    "clue": "Find elements appearing once",
    "pattern": "XOR"
  },
  {
    "clue": "Prefix-based word search",
    "pattern": "Trie"
  }
];

export const DSA_60_DAYS_STRATEGY: DSAStrategyBlock[] = [
  {
    "days": "Days 1\u20134",
    "topic": "Arrays",
    "count": 10,
    "patternId": 1
  },
  {
    "days": "Days 5\u20138",
    "topic": "HashMap and HashSet",
    "count": 10,
    "patternId": 2
  },
  {
    "days": "Days 9\u201312",
    "topic": "Two Pointers",
    "count": 10,
    "patternId": 3
  },
  {
    "days": "Days 13\u201316",
    "topic": "Sliding Window",
    "count": 10,
    "patternId": 4
  },
  {
    "days": "Days 17\u201320",
    "topic": "Strings",
    "count": 10,
    "patternId": 5
  },
  {
    "days": "Days 21\u201324",
    "topic": "Binary Search",
    "count": 10,
    "patternId": 6
  },
  {
    "days": "Days 25\u201328",
    "topic": "Linked Lists",
    "count": 10,
    "patternId": 7
  },
  {
    "days": "Days 29\u201332",
    "topic": "Stack and Queue",
    "count": 10,
    "patternId": 8
  },
  {
    "days": "Days 33\u201336",
    "topic": "Recursion and Backtracking",
    "count": 10,
    "patternId": 9
  },
  {
    "days": "Days 37\u201340",
    "topic": "Binary Trees",
    "count": 10,
    "patternId": 10
  },
  {
    "days": "Days 41\u201343",
    "topic": "Heap and Priority Queue",
    "count": 10,
    "patternId": 11
  },
  {
    "days": "Days 44\u201347",
    "topic": "Graphs",
    "count": 10,
    "patternId": 12
  },
  {
    "days": "Days 48\u201352",
    "topic": "Dynamic Programming",
    "count": 10,
    "patternId": 13
  },
  {
    "days": "Days 53\u201356",
    "topic": "Greedy and Intervals",
    "count": 10,
    "patternId": 14
  },
  {
    "days": "Days 57\u201360",
    "topic": "Bit Manipulation, Trie and Mathematics",
    "count": 10,
    "patternId": 15
  }
];

export const DSA_DAILY_SCHEDULE: DSADailySchedule[] = [
  {
    "activity": "Learn one DSA pattern",
    "time": "30 minutes",
    "desc": "Study underlying data structure mechanics and invariants."
  },
  {
    "activity": "Solve 2\u20133 problems independently",
    "time": "75 minutes",
    "desc": "Write code from scratch without looking up solutions."
  },
  {
    "activity": "Dry run using examples",
    "time": "20 minutes",
    "desc": "Step-by-step trace through edge cases and pointer states."
  },
  {
    "activity": "Analyze time and space complexity",
    "time": "15 minutes",
    "desc": "Derive precise Big-O for best, average, and worst cases."
  },
  {
    "activity": "Revise previous problems",
    "time": "20 minutes",
    "desc": "Spaced repetition (re-solve after 1 day, 3 days, 7 days)."
  }
];

export const DSA_SOLVING_RULES: DSASolvingRule[] = [
  {
    "step": 1,
    "title": "Understand the problem",
    "desc": "What is the input? What is expected output? What are the edge constraints (empty, single, negative, max size)?"
  },
  {
    "step": 2,
    "title": "Think of a brute-force approach",
    "desc": "Establish a working baseline and its time/space complexity before optimizing."
  },
  {
    "step": 3,
    "title": "Identify the optimized pattern",
    "desc": "Map problem clues to standard patterns (Two pointers, Sliding window, Monotonic stack, etc.)."
  },
  {
    "step": 4,
    "title": "Write Java code independently",
    "desc": "Use clean, idiomatic Java collections and variables without copy-pasting."
  },
  {
    "step": 5,
    "title": "Dry run with at least two examples",
    "desc": "Trace pointers and state on a standard test case and an extreme edge case (e.g., single element or duplicates)."
  },
  {
    "step": 6,
    "title": "Analyze complexity",
    "desc": "Explain Big-O time and space trade-offs clearly as expected in tech interviews."
  },
  {
    "step": 7,
    "title": "Re-solve with spaced repetition",
    "desc": "Re-visit problem after 1 day, 3 days, and 7 days to consolidate long-term algorithmic intuition."
  }
];

export const DSA_JAVA_CONCEPTS: DSAJavaConcept[] = [
  {
    "concept": "Arrays",
    "usage": "Array problems, primitive fixed buffers",
    "codeSnippet": "int[] arr = new int[n]; Arrays.sort(arr);"
  },
  {
    "concept": "String & char[]",
    "usage": "String manipulation and indexing",
    "codeSnippet": "s.toCharArray(); s.charAt(i);"
  },
  {
    "concept": "StringBuilder",
    "usage": "Efficient string modifications in O(1) amortized",
    "codeSnippet": "StringBuilder sb = new StringBuilder(); sb.append('a'); sb.reverse();"
  },
  {
    "concept": "HashMap",
    "usage": "Frequency counting and O(1) key-value lookup",
    "codeSnippet": "map.put(key, map.getOrDefault(key, 0) + 1);"
  },
  {
    "concept": "HashSet",
    "usage": "Duplicate detection and set operations",
    "codeSnippet": "Set<Integer> set = new HashSet<>(); set.add(num);"
  },
  {
    "concept": "ArrayList",
    "usage": "Dynamic resizable collections",
    "codeSnippet": "List<Integer> list = new ArrayList<>(); list.add(x);"
  },
  {
    "concept": "LinkedList",
    "usage": "Queue / Deque implementation",
    "codeSnippet": "LinkedList<Integer> list = new LinkedList<>();"
  },
  {
    "concept": "ArrayDeque / Stack",
    "usage": "LIFO stack and FIFO queue",
    "codeSnippet": "Deque<Integer> stack = new ArrayDeque<>(); stack.push(x); stack.pop();"
  },
  {
    "concept": "PriorityQueue",
    "usage": "Min Heap / Max Heap for Top K problems",
    "codeSnippet": "PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> b - a);"
  },
  {
    "concept": "Comparator",
    "usage": "Custom sorting for intervals and objects",
    "codeSnippet": "Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));"
  },
  {
    "concept": "Recursion",
    "usage": "Trees, DFS, and Backtracking",
    "codeSnippet": "void dfs(TreeNode node) { if(node == null) return; dfs(node.left); }"
  },
  {
    "concept": "2D Arrays",
    "usage": "Matrix traversal, grids, and 2D DP",
    "codeSnippet": "int[][] grid = new int[m][n]; int rows = grid.length, cols = grid[0].length;"
  }
];

export const DSA_QUESTIONS: DSAQuestion[] = [
  {
    "id": 1,
    "title": "Two Sum",
    "slug": "two-sum",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "TCS",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=two-sum",
    "description": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    "inputOutput": "Input: nums = [2,7,11,15], target = 9 -> Output: [0,1]",
    "bruteForce": {
      "approach": "Nested loop checking every pair. O(N^2) time, O(1) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Single pass HashMap: map value to index, check target - nums[i]. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Find a pair with target sum -> HashMap / Two Pointers",
    "javaCode": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int comp = target - nums[i];\n            if (map.containsKey(comp)) return new int[] { map.get(comp), i };\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}",
    "variations": [
      "Solve Two Sum in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 2,
    "title": "Best Time to Buy and Sell Stock",
    "slug": "best-time-to-buy-and-sell-stock",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "Zoho",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=best-time-to-buy-and-sell-stock",
    "description": "Maximize profit by choosing a single day to buy one stock and a future day to sell.",
    "inputOutput": "Input: prices = [7,1,5,3,6,4] -> Output: 5 (Buy day 2, sell day 5)",
    "bruteForce": {
      "approach": "Try all buy/sell pairs (i < j). O(N^2) time, O(1) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Track minimum price seen so far and max difference. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Track running minimum for optimal difference",
    "javaCode": "class Solution {\n    public int maxProfit(int[] prices) {\n        int minPrice = Integer.MAX_VALUE, maxProfit = 0;\n        for (int p : prices) {\n            if (p < minPrice) minPrice = p;\n            else if (p - minPrice > maxProfit) maxProfit = p - minPrice;\n        }\n        return maxProfit;\n    }\n}",
    "variations": [
      "Solve Best Time to Buy and Sell Stock in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 3,
    "title": "Contains Duplicate",
    "slug": "contains-duplicate",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Apple",
      "Amazon",
      "TCS",
      "Wipro",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=contains-duplicate",
    "description": "Return true if any value appears at least twice in the array; return false if every element is distinct.",
    "inputOutput": "Input: nums = [1,2,3,1] -> Output: true",
    "bruteForce": {
      "approach": "Nested loops or sort first. O(N log N) time, O(1) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Use a HashSet to detect duplicate during single pass. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Find duplicates -> HashSet",
    "javaCode": "class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int n : nums) if (!set.add(n)) return true;\n        return false;\n    }\n}",
    "variations": [
      "Solve Contains Duplicate in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 4,
    "title": "Maximum Subarray (Kadane's Algorithm)",
    "slug": "maximum-subarray-kadane-s-algorithm",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Microsoft",
      "Google",
      "Amazon",
      "IBM",
      "Capgemini"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=maximum-subarray-kadane-s-algorithm",
    "description": "Find the contiguous subarray within an array which has the largest sum and return its sum.",
    "inputOutput": "Input: nums = [-2,1,-3,4,-1,2,1,-5,4] -> Output: 6 (Subarray [4,-1,2,1])",
    "bruteForce": {
      "approach": "Calculate sum of all possible subarrays. O(N^2) time, O(1) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Kadane's algorithm: curr = max(num, curr + num), max_so_far = max(max_so_far, curr). O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Maximum sum of subarray -> Kadane's Algorithm",
    "javaCode": "class Solution {\n    public int maxSubArray(int[] nums) {\n        int cur = nums[0], max = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            cur = Math.max(nums[i], cur + nums[i]);\n            max = Math.max(max, cur);\n        }\n        return max;\n    }\n}",
    "variations": [
      "Solve Maximum Subarray (Kadane's Algorithm) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 5,
    "title": "Product of Array Except Self",
    "slug": "product-of-array-except-self",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Uber",
      "Cognizant",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=product-of-array-except-self",
    "description": "Return array answer such that answer[i] is equal to product of all elements except nums[i] without division in O(N).",
    "inputOutput": "Input: nums = [1,2,3,4] -> Output: [24,12,8,6]",
    "bruteForce": {
      "approach": "Calculate product with division, fails with zeros. Brute force product is O(N^2).",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Prefix and suffix products: first pass writes left prefix product, second running suffix product multiplies into answer. O(N) time, O(1) auxiliary space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Prefix and suffix accumulation without division",
    "javaCode": "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        int n = nums.length;\n        int[] res = new int[n];\n        res[0] = 1;\n        for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];\n        int right = 1;\n        for (int i = n - 1; i >= 0; i--) {\n            res[i] *= right;\n            right *= nums[i];\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Product of Array Except Self in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 6,
    "title": "Maximum Product Subarray",
    "slug": "maximum-product-subarray",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "LinkedIn",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=maximum-product-subarray",
    "description": "Find a contiguous subarray that has the largest product and return the product.",
    "inputOutput": "Input: nums = [2,3,-2,4] -> Output: 6 ([2,3])",
    "bruteForce": {
      "approach": "All subarrays product. O(N^2) time, O(1) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Keep running maxProduct and minProduct (swapping on negative). O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Subarray product with negative values -> Track running max & min",
    "javaCode": "class Solution {\n    public int maxProduct(int[] nums) {\n        int maxP = nums[0], minP = nums[0], ans = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            if (nums[i] < 0) { int t = maxP; maxP = minP; minP = t; }\n            maxP = Math.max(nums[i], maxP * nums[i]);\n            minP = Math.min(nums[i], minP * nums[i]);\n            ans = Math.max(ans, maxP);\n        }\n        return ans;\n    }\n}",
    "variations": [
      "Solve Maximum Product Subarray in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 7,
    "title": "Move Zeroes",
    "slug": "move-zeroes",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Facebook",
      "Microsoft",
      "TCS",
      "Accenture",
      "Wipro"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=move-zeroes",
    "description": "Move all 0's to the end of array while maintaining relative order of non-zero elements in-place.",
    "inputOutput": "Input: nums = [0,1,0,3,12] -> Output: [1,3,12,0,0]",
    "bruteForce": {
      "approach": "Auxiliary array to copy non-zeroes then zeroes. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Two pointers: insertPos tracks position of next non-zero element. Write zeroes from insertPos to end. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "In-place array modification -> Slow & Fast pointers",
    "javaCode": "class Solution {\n    public void moveZeroes(int[] nums) {\n        int pos = 0;\n        for (int n : nums) if (n != 0) nums[pos++] = n;\n        while (pos < nums.length) nums[pos++] = 0;\n    }\n}",
    "variations": [
      "Solve Move Zeroes in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 8,
    "title": "Missing Number",
    "slug": "missing-number",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Capgemini",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=missing-number",
    "description": "Given array nums containing n distinct numbers in range [0, n], return the missing number.",
    "inputOutput": "Input: nums = [3,0,1] -> Output: 2",
    "bruteForce": {
      "approach": "Sort and verify indices. O(N log N) time, O(1) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Sum of first n numbers = n*(n+1)/2. Missing = expectedSum - sum(nums). Or XOR all 0..n and nums. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Find elements appearing once / missing in range -> XOR or Sum difference",
    "javaCode": "class Solution {\n    public int missingNumber(int[] nums) {\n        int n = nums.length;\n        int expected = n * (n + 1) / 2;\n        int actual = 0;\n        for (int x : nums) actual += x;\n        return expected - actual;\n    }\n}",
    "variations": [
      "Solve Missing Number in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 9,
    "title": "Majority Element",
    "slug": "majority-element",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Google",
      "Amazon",
      "Zoho",
      "Accenture",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=majority-element",
    "description": "Find element appearing more than \u230an / 2\u230b times. You may assume it always exists.",
    "inputOutput": "Input: nums = [2,2,1,1,1,2,2] -> Output: 2",
    "bruteForce": {
      "approach": "HashMap frequency counter. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "Boyer-Moore Voting Algorithm: maintain candidate and count. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Element appearing > n/2 times -> Boyer-Moore Voting",
    "javaCode": "class Solution {\n    public int majorityElement(int[] nums) {\n        int candidate = nums[0], count = 0;\n        for (int n : nums) {\n            if (count == 0) candidate = n;\n            count += (n == candidate) ? 1 : -1;\n        }\n        return candidate;\n    }\n}",
    "variations": [
      "Solve Majority Element in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 10,
    "title": "Next Permutation",
    "slug": "next-permutation",
    "patternId": 1,
    "patternName": "Arrays",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Google",
      "Microsoft",
      "Amazon",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=next-permutation",
    "description": "Rearrange numbers into the lexicographically next greater permutation of numbers in-place.",
    "inputOutput": "Input: nums = [1,2,3] -> Output: [1,3,2]; Input: nums = [3,2,1] -> Output: [1,2,3]",
    "bruteForce": {
      "approach": "Generate all permutations, sort lexicographically. O(N! * N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Arrays",
      "approach": "1. Find largest index i with nums[i] < nums[i+1]. 2. Find index j with nums[j] > nums[i]. 3. Swap nums[i] and nums[j]. 4. Reverse subarray from i+1 to end. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Array traversal",
      "Prefix and suffix",
      "Kadane's Algorithm",
      "In-place modification",
      "Sorting",
      "Mathematical optimization"
    ],
    "clue": "Next lexicographical arrangement -> Pivot find, swap, suffix reverse",
    "javaCode": "class Solution {\n    public void nextPermutation(int[] nums) {\n        int i = nums.length - 2;\n        while (i >= 0 && nums[i] >= nums[i + 1]) i--;\n        if (i >= 0) {\n            int j = nums.length - 1;\n            while (nums[j] <= nums[i]) j--;\n            swap(nums, i, j);\n        }\n        reverse(nums, i + 1, nums.length - 1);\n    }\n    private void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n    private void reverse(int[] a, int l, int r) { while (l < r) swap(a, l++, r--); }\n}",
    "variations": [
      "Solve Next Permutation in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 11,
    "title": "Valid Anagram",
    "slug": "valid-anagram",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Uber",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=valid-anagram",
    "description": "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
    "inputOutput": "Input: s = \"anagram\", t = \"nagaram\" -> Output: true",
    "bruteForce": {
      "approach": "Sort both strings and compare. O(N log N) time, O(N) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Frequency count array of length 26. Increment for s, decrement for t. Verify all zeroes. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "Permutation / anagram check -> Frequency count array / HashMap",
    "javaCode": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] counts = new int[26];\n        for (int i = 0; i < s.length(); i++) {\n            counts[s.charAt(i) - 'a']++;\n            counts[t.charAt(i) - 'a']--;\n        }\n        for (int c : counts) if (c != 0) return false;\n        return true;\n    }\n}",
    "variations": [
      "Solve Valid Anagram in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 12,
    "title": "Group Anagrams",
    "slug": "group-anagrams",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Zoho",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=group-anagrams",
    "description": "Group array of strings strs into anagrams together in any order.",
    "inputOutput": "Input: strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"] -> Output: [[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]",
    "bruteForce": {
      "approach": "Check anagram pair for each word. O(N^2 * K) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "HashMap<String, List<String>> where key is sorted character array of word. O(N * K log K) time, O(N * K) space.",
      "timeComplexity": "O(N * K log K)",
      "spaceComplexity": "O(N * K)"
    },
    "timeComplexity": "O(N * K log K)",
    "spaceComplexity": "O(N * K)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "Group items by shared signature -> HashMap<Key, List<Item>>",
    "javaCode": "class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        Map<String, List<String>> map = new HashMap<>();\n        for (String s : strs) {\n            char[] ch = s.toCharArray();\n            Arrays.sort(ch);\n            String key = String.valueOf(ch);\n            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);\n        }\n        return new ArrayList<>(map.values());\n    }\n}",
    "variations": [
      "Solve Group Anagrams in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 13,
    "title": "Two Sum (HashMap Lookup)",
    "slug": "two-sum-hashmap-lookup",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Infosys",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=two-sum-hashmap-lookup",
    "description": "Find indices of two numbers adding to target using direct HashMap lookup with map.put and complement checking.",
    "inputOutput": "Input: nums = [3,2,4], target = 6 -> Output: [1,2]",
    "bruteForce": {
      "approach": "Double for loop comparing pairs. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Single pass storing map.put(nums[i], i) and querying map.get(target - nums[i]). O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "Target sum pair -> Complement lookup in HashMap",
    "javaCode": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int comp = target - nums[i];\n            if (map.containsKey(comp)) return new int[] { map.get(comp), i };\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}",
    "variations": [
      "Solve Two Sum (HashMap Lookup) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 14,
    "title": "Top K Frequent Elements",
    "slug": "top-k-frequent-elements",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Freshworks",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=top-k-frequent-elements",
    "description": "Given integer array nums and integer k, return the k most frequent elements.",
    "inputOutput": "Input: nums = [1,1,1,2,2,3], k = 2 -> Output: [1,2]",
    "bruteForce": {
      "approach": "HashMap frequency count then sort entries. O(N log N) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Bucket sort: array of lists where index is frequency. Traverse buckets from right to left. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "Top K elements with frequencies -> Bucket Sort or Min Heap",
    "javaCode": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int n : nums) map.put(n, map.getOrDefault(n, 0) + 1);\n        List<Integer>[] bucket = new List[nums.length + 1];\n        for (int key : map.keySet()) {\n            int f = map.get(key);\n            if (bucket[f] == null) bucket[f] = new ArrayList<>();\n            bucket[f].add(key);\n        }\n        int[] res = new int[k];\n        int idx = 0;\n        for (int i = bucket.length - 1; i >= 0 && idx < k; i--) {\n            if (bucket[i] != null) {\n                for (int val : bucket[i]) {\n                    res[idx++] = val;\n                    if (idx == k) break;\n                }\n            }\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Top K Frequent Elements in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 15,
    "title": "Longest Consecutive Sequence",
    "slug": "longest-consecutive-sequence",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "TCS",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=longest-consecutive-sequence",
    "description": "Return length of longest consecutive elements sequence in unsorted array in O(N) time.",
    "inputOutput": "Input: nums = [100,4,200,1,3,2] -> Output: 4 (Sequence: [1, 2, 3, 4])",
    "bruteForce": {
      "approach": "Sort array and scan. O(N log N) time, O(1) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Put all elements into a HashSet. Only count streak from elements with !set.contains(n - 1). O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "Consecutive sequence in unsorted array in O(N) -> HashSet start-of-streak check",
    "javaCode": "class Solution {\n    public int longestConsecutive(int[] nums) {\n        Set<Integer> set = new HashSet<>();\n        for (int n : nums) set.add(n);\n        int maxStreak = 0;\n        for (int n : set) {\n            if (!set.contains(n - 1)) {\n                int curr = n, streak = 1;\n                while (set.contains(curr + 1)) { curr++; streak++; }\n                maxStreak = Math.max(maxStreak, streak);\n            }\n        }\n        return maxStreak;\n    }\n}",
    "variations": [
      "Solve Longest Consecutive Sequence in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 16,
    "title": "First Non-Repeating Character",
    "slug": "first-non-repeating-character",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "TCS",
      "Infosys",
      "Wipro",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=first-non-repeating-character",
    "description": "Find the first non-repeating character in a string and return its index, or -1.",
    "inputOutput": "Input: s = \"leetcode\" -> Output: 0; Input: s = \"loveleetcode\" -> Output: 2",
    "bruteForce": {
      "approach": "Nested loop checking rest of string. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Count frequencies in int[26] array in first pass; find first char with freq == 1 in second pass. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "First unique element -> Frequency count array + index scan",
    "javaCode": "class Solution {\n    public int firstUniqChar(String s) {\n        int[] f = new int[26];\n        for (char c : s.toCharArray()) f[c - 'a']++;\n        for (int i = 0; i < s.length(); i++) {\n            if (f[s.charAt(i) - 'a'] == 1) return i;\n        }\n        return -1;\n    }\n}",
    "variations": [
      "Solve First Non-Repeating Character in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 17,
    "title": "Find the Difference Between Two Arrays",
    "slug": "find-the-difference-between-two-arrays",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Payoda",
      "Accenture",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=find-the-difference-between-two-arrays",
    "description": "Return list of distinct integers in nums1 not in nums2, and distinct integers in nums2 not in nums1.",
    "inputOutput": "Input: nums1 = [1,2,3], nums2 = [2,4,6] -> Output: [[1,3],[4,6]]",
    "bruteForce": {
      "approach": "Brute force contains check. O(N * M) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Create two HashSets. Filter elements from each set not present in the other. O(N + M) time, O(N + M) space.",
      "timeComplexity": "O(N + M)",
      "spaceComplexity": "O(N + M)"
    },
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(N + M)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "Set difference / unique elements -> HashSets comparison",
    "javaCode": "class Solution {\n    public List<List<Integer>> findDifference(int[] nums1, int[] nums2) {\n        Set<Integer> s1 = new HashSet<>(), s2 = new HashSet<>();\n        for (int n : nums1) s1.add(n);\n        for (int n : nums2) s2.add(n);\n        List<Integer> d1 = new ArrayList<>(), d2 = new ArrayList<>();\n        for (int n : s1) if (!s2.contains(n)) d1.add(n);\n        for (int n : s2) if (!s1.contains(n)) d2.add(n);\n        return Arrays.asList(d1, d2);\n    }\n}",
    "variations": [
      "Solve Find the Difference Between Two Arrays in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 18,
    "title": "Subarray Sum Equals K",
    "slug": "subarray-sum-equals-k",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Facebook",
      "Amazon",
      "Microsoft",
      "Zoho",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=subarray-sum-equals-k",
    "description": "Return the total number of subarrays whose sum equals to k.",
    "inputOutput": "Input: nums = [1,1,1], k = 2 -> Output: 2",
    "bruteForce": {
      "approach": "Compute all subarray sums. O(N^2) time, O(1) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Prefix Sum + HashMap: running sum S. Count of previous prefix sums equal to (S - k) gives subarrays ending at current index. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "Contiguous subarray with sum k -> Prefix Sum + HashMap",
    "javaCode": "class Solution {\n    public int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> map = new HashMap<>();\n        map.put(0, 1);\n        int sum = 0, count = 0;\n        for (int n : nums) {\n            sum += n;\n            if (map.containsKey(sum - k)) count += map.get(sum - k);\n            map.put(sum, map.getOrDefault(sum, 0) + 1);\n        }\n        return count;\n    }\n}",
    "variations": [
      "Solve Subarray Sum Equals K in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 19,
    "title": "Intersection of Two Arrays",
    "slug": "intersection-of-two-arrays",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "TCS",
      "Accenture",
      "IBM"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=intersection-of-two-arrays",
    "description": "Return array of unique intersection elements between two arrays.",
    "inputOutput": "Input: nums1 = [1,2,2,1], nums2 = [2,2] -> Output: [2]",
    "bruteForce": {
      "approach": "Nested search loop. O(N * M) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Add nums1 to set1. Iterate nums2; if in set1, add to result and remove from set1. O(N + M) time, O(min(N, M)) space.",
      "timeComplexity": "O(N + M)",
      "spaceComplexity": "O(min(N, M))"
    },
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(min(N, M))",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "Intersection of collections -> HashSet membership filter",
    "javaCode": "class Solution {\n    public int[] intersection(int[] nums1, int[] nums2) {\n        Set<Integer> set = new HashSet<>();\n        for (int n : nums1) set.add(n);\n        List<Integer> res = new ArrayList<>();\n        for (int n : nums2) if (set.remove(n)) res.add(n);\n        int[] out = new int[res.size()];\n        for (int i = 0; i < res.size(); i++) out[i] = res.get(i);\n        return out;\n    }\n}",
    "variations": [
      "Solve Intersection of Two Arrays in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 20,
    "title": "Isomorphic Strings",
    "slug": "isomorphic-strings",
    "patternId": 2,
    "patternName": "HashMap and HashSet",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Infosys",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=isomorphic-strings",
    "description": "Determine if strings s and t are isomorphic (1-to-1 character mapping).",
    "inputOutput": "Input: s = \"egg\", t = \"add\" -> Output: true; Input: s = \"foo\", t = \"bar\" -> Output: false",
    "bruteForce": {
      "approach": "Check character replacement pairwise. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "HashMap and HashSet",
      "approach": "Two mapping arrays of size 256 recording last seen positions (i + 1). O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "HashMap frequency counting",
      "HashSet lookup",
      "Character frequency",
      "Complement technique",
      "Prefix sum + HashMap"
    ],
    "clue": "1-to-1 character mapping -> Two frequency/index mapping tables",
    "javaCode": "class Solution {\n    public boolean isIsomorphic(String s, String t) {\n        int[] m1 = new int[256], m2 = new int[256];\n        for (int i = 0; i < s.length(); i++) {\n            if (m1[s.charAt(i)] != m2[t.charAt(i)]) return false;\n            m1[s.charAt(i)] = i + 1;\n            m2[t.charAt(i)] = i + 1;\n        }\n        return true;\n    }\n}",
    "variations": [
      "Solve Isomorphic Strings in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 21,
    "title": "Valid Palindrome",
    "slug": "valid-palindrome",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Facebook",
      "Microsoft",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=valid-palindrome",
    "description": "Determine if string is palindrome considering only alphanumeric characters and ignoring cases.",
    "inputOutput": "Input: s = \"A man, a plan, a canal: Panama\" -> Output: true",
    "bruteForce": {
      "approach": "Filter into string, reverse, and compare. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Two pointers from left and right skipping non-alphanumeric chars. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "Reverse array/string or palindrome -> Two Pointers opposite directions",
    "javaCode": "class Solution {\n    public boolean isPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;\n            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;\n            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;\n            l++; r--;\n        }\n        return true;\n    }\n}",
    "variations": [
      "Solve Valid Palindrome in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 22,
    "title": "Reverse String",
    "slug": "reverse-string",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Wipro",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=reverse-string",
    "description": "Reverse an array of characters in-place with O(1) extra memory.",
    "inputOutput": "Input: s = [\"h\",\"e\",\"l\",\"l\",\"o\"] -> Output: [\"o\",\"l\",\"l\",\"e\",\"h\"]",
    "bruteForce": {
      "approach": "Create new array and copy backwards. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Two pointers swapping s[left++] and s[right--] until pointers meet. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "In-place string reversal -> Two pointers opposite ends swap",
    "javaCode": "class Solution {\n    public void reverseString(char[] s) {\n        int l = 0, r = s.length - 1;\n        while (l < r) {\n            char t = s[l]; s[l++] = s[r]; s[r--] = t;\n        }\n    }\n}",
    "variations": [
      "Solve Reverse String in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 23,
    "title": "Two Sum II - Input Array Is Sorted",
    "slug": "two-sum-ii-input-array-is-sorted",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Payoda",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=two-sum-ii-input-array-is-sorted",
    "description": "Given 1-indexed sorted array, find two numbers that sum to target using O(1) space.",
    "inputOutput": "Input: numbers = [2,7,11,15], target = 9 -> Output: [1,2]",
    "bruteForce": {
      "approach": "Binary search each element's complement. O(N log N) time, O(1) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Two pointers: if sum < target, l++; if sum > target, r--; else return indices. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "Sorted array target sum -> Two Pointers converging from ends",
    "javaCode": "class Solution {\n    public int[] twoSum(int[] numbers, int target) {\n        int l = 0, r = numbers.length - 1;\n        while (l < r) {\n            int sum = numbers[l] + numbers[r];\n            if (sum == target) return new int[]{l + 1, r + 1};\n            else if (sum < target) l++;\n            else r--;\n        }\n        return new int[0];\n    }\n}",
    "variations": [
      "Solve Two Sum II - Input Array Is Sorted in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 24,
    "title": "3Sum",
    "slug": "3sum",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Facebook",
      "Microsoft",
      "Zoho",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=3sum",
    "description": "Find all unique triplets [nums[i], nums[j], nums[k]] such that i != j != k and nums[i] + nums[j] + nums[k] == 0.",
    "inputOutput": "Input: nums = [-1,0,1,2,-1,-4] -> Output: [[-1,-1,2],[-1,0,1]]",
    "bruteForce": {
      "approach": "Three nested loops with set for unique triplets. O(N^3) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Sort array. Fix nums[i], then use two pointers (l = i + 1, r = n - 1). Skip duplicates for i, l, r. O(N^2) time, O(1) auxiliary space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N^2)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "Triplets with target sum -> Sort + Fix one + Two Pointers",
    "javaCode": "class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int sum = nums[i] + nums[l] + nums[r];\n                if (sum == 0) {\n                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));\n                    while (l < r && nums[l] == nums[l + 1]) l++;\n                    while (l < r && nums[r] == nums[r - 1]) r--;\n                    l++; r--;\n                } else if (sum < 0) l++; else r--;\n            }\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve 3Sum in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 25,
    "title": "Container With Most Water",
    "slug": "container-with-most-water",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Payoda",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=container-with-most-water",
    "description": "Find two lines that together with the x-axis form a container containing the most water.",
    "inputOutput": "Input: height = [1,8,6,2,5,4,8,3,7] -> Output: 49",
    "bruteForce": {
      "approach": "Check every pair of lines (i, j). O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Two pointers at 0 and n - 1. Calculate area = (r - l) * min(h[l], h[r]). Move pointer with smaller height inward. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "Maximize area between two endpoints -> Two pointers moving shorter boundary",
    "javaCode": "class Solution {\n    public int maxArea(int[] height) {\n        int l = 0, r = height.length - 1, max = 0;\n        while (l < r) {\n            int area = (r - l) * Math.min(height[l], height[r]);\n            max = Math.max(max, area);\n            if (height[l] < height[r]) l++;\n            else r--;\n        }\n        return max;\n    }\n}",
    "variations": [
      "Solve Container With Most Water in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 26,
    "title": "Remove Duplicates from Sorted Array",
    "slug": "remove-duplicates-from-sorted-array",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Accenture",
      "TCS",
      "Wipro"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=remove-duplicates-from-sorted-array",
    "description": "Remove duplicates in-place from sorted array such that each unique element appears only once, returning k.",
    "inputOutput": "Input: nums = [1,1,2] -> Output: 2, nums = [1,2,_]",
    "bruteForce": {
      "approach": "Copy unique elements into temporary list. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Two pointers: pointer i tracks unique element boundary. When nums[j] != nums[i], increment i and copy nums[j]. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "Sorted in-place deduplication -> Slow & Fast write pointers",
    "javaCode": "class Solution {\n    public int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int i = 0;\n        for (int j = 1; j < nums.length; j++) {\n            if (nums[j] != nums[i]) {\n                i++;\n                nums[i] = nums[j];\n            }\n        }\n        return i + 1;\n    }\n}",
    "variations": [
      "Solve Remove Duplicates from Sorted Array in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 27,
    "title": "Remove Element",
    "slug": "remove-element",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Capgemini",
      "Deloitte",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=remove-element",
    "description": "Remove all occurrences of val in nums in-place, returning number of elements not equal to val.",
    "inputOutput": "Input: nums = [3,2,2,3], val = 3 -> Output: 2, nums = [2,2,_,_]",
    "bruteForce": {
      "approach": "Shift elements for each occurrence. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Two pointers: reader pointer j and writer pointer i. If nums[j] != val, nums[i++] = nums[j]. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "In-place filtering -> Reader & Writer pointers",
    "javaCode": "class Solution {\n    public int removeElement(int[] nums, int val) {\n        int i = 0;\n        for (int n : nums) if (n != val) nums[i++] = n;\n        return i;\n    }\n}",
    "variations": [
      "Solve Remove Element in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 28,
    "title": "Squares of a Sorted Array",
    "slug": "squares-of-a-sorted-array",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Google",
      "Infosys",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=squares-of-a-sorted-array",
    "description": "Given sorted integer array nums, return an array of squares of each number sorted in non-decreasing order.",
    "inputOutput": "Input: nums = [-4,-1,0,3,10] -> Output: [0,1,9,16,100]",
    "bruteForce": {
      "approach": "Square each element and sort with Arrays.sort. O(N log N) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Two pointers at start and end. Compare abs(nums[l]) and abs(nums[r]), write larger square to end of result. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "Sorted array with negative values -> Two Pointers converging from ends",
    "javaCode": "class Solution {\n    public int[] sortedSquares(int[] nums) {\n        int n = nums.length, l = 0, r = n - 1, p = n - 1;\n        int[] res = new int[n];\n        while (l <= r) {\n            if (Math.abs(nums[l]) > Math.abs(nums[r])) {\n                res[p--] = nums[l] * nums[l++];\n            } else {\n                res[p--] = nums[r] * nums[r--];\n            }\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Squares of a Sorted Array in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 29,
    "title": "Trapping Rain Water",
    "slug": "trapping-rain-water",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Hard",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=trapping-rain-water",
    "description": "Given n non-negative integers representing elevation map where width of each bar is 1, compute trapped rain water.",
    "inputOutput": "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1] -> Output: 6",
    "bruteForce": {
      "approach": "For each bar, find max left and max right bar. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Two pointers with leftMax and rightMax. Move smaller boundary inward; trapped water = boundaryMax - height[i]. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "Histogram boundaries trapping liquid -> Two Pointers boundary tracking",
    "javaCode": "class Solution {\n    public int trap(int[] height) {\n        int l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, water = 0;\n        while (l < r) {\n            if (height[l] < height[r]) {\n                if (height[l] >= leftMax) leftMax = height[l];\n                else water += leftMax - height[l];\n                l++;\n            } else {\n                if (height[r] >= rightMax) rightMax = height[r];\n                else water += rightMax - height[r];\n                r--;\n            }\n        }\n        return water;\n    }\n}",
    "variations": [
      "Solve Trapping Rain Water in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 30,
    "title": "Sort Colors (Dutch National Flag)",
    "slug": "sort-colors-dutch-national-flag",
    "patternId": 3,
    "patternName": "Two Pointers",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=sort-colors-dutch-national-flag",
    "description": "Sort array with objects colored red (0), white (1), and blue (2) in-place in one pass.",
    "inputOutput": "Input: nums = [2,0,2,1,1,0] -> Output: [0,0,1,1,2,2]",
    "bruteForce": {
      "approach": "Counting sort in two passes. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Two Pointers",
      "approach": "Dutch National Flag 3-pointer algorithm: low, mid, high. Swap 0 to low++, swap 2 to high--, keep 1 at mid++. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Left and right pointers",
      "Fast and slow pointers",
      "Opposite-direction traversal",
      "In-place array modification",
      "Three-pointer technique"
    ],
    "clue": "Partition three distinct values -> Dutch National Flag (3 pointers)",
    "javaCode": "class Solution {\n    public void sortColors(int[] nums) {\n        int low = 0, mid = 0, high = nums.length - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) {\n                swap(nums, low++, mid++);\n            } else if (nums[mid] == 1) {\n                mid++;\n            } else {\n                swap(nums, mid, high--);\n            }\n        }\n    }\n    private void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n}",
    "variations": [
      "Solve Sort Colors (Dutch National Flag) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 31,
    "title": "Maximum Average Subarray I",
    "slug": "maximum-average-subarray-i",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "TCS",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=maximum-average-subarray-i",
    "description": "Find a contiguous subarray whose length is equal to k that has the maximum average value.",
    "inputOutput": "Input: nums = [1,12,-5,-6,50,3], k = 4 -> Output: 12.75",
    "bruteForce": {
      "approach": "Calculate average of all subarrays of length k. O(N * k) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Fixed sliding window: compute initial sum of first k elements. Then slide right by adding nums[i] and subtracting nums[i - k]. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Fixed-size window sum -> Slide by adding right and subtracting left",
    "javaCode": "class Solution {\n    public double findMaxAverage(int[] nums, int k) {\n        long sum = 0;\n        for (int i = 0; i < k; i++) sum += nums[i];\n        long maxSum = sum;\n        for (int i = k; i < nums.length; i++) {\n            sum += nums[i] - nums[i - k];\n            maxSum = Math.max(maxSum, sum);\n        }\n        return (double) maxSum / k;\n    }\n}",
    "variations": [
      "Solve Maximum Average Subarray I in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 32,
    "title": "Maximum Sum Subarray of Size K",
    "slug": "maximum-sum-subarray-of-size-k",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Accenture",
      "Cognizant",
      "Wipro",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=maximum-sum-subarray-of-size-k",
    "description": "Given an array of integers and a number k, find the maximum sum of a subarray of size k.",
    "inputOutput": "Input: nums = [2, 1, 5, 1, 3, 2], k = 3 -> Output: 9 (Subarray [5, 1, 3])",
    "bruteForce": {
      "approach": "Nested loops summing each window of size k. O(N * k).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Sliding window of fixed size k maintaining running sum in O(1) per step. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Fixed-size contiguous subarray -> Add next, subtract oldest",
    "javaCode": "class Solution {\n    public int maxSubArrayOfSizeK(int[] nums, int k) {\n        int sum = 0, maxSum = 0;\n        for (int i = 0; i < k; i++) sum += nums[i];\n        maxSum = sum;\n        for (int i = k; i < nums.length; i++) {\n            sum += nums[i] - nums[i - k];\n            maxSum = Math.max(maxSum, sum);\n        }\n        return maxSum;\n    }\n}",
    "variations": [
      "Solve Maximum Sum Subarray of Size K in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 33,
    "title": "Longest Substring Without Repeating Characters",
    "slug": "longest-substring-without-repeating-characters",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Zoho",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=longest-substring-without-repeating-characters",
    "description": "Given a string s, find the length of the longest substring without repeating characters.",
    "inputOutput": "Input: s = \"abcabcbb\" -> Output: 3 (\"abc\")",
    "bruteForce": {
      "approach": "Check all substrings with set. O(N^3) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Variable sliding window: Map/array storing character last-seen index. When duplicate seen, jump left = Math.max(left, lastSeen + 1). O(N) time, O(min(N, M)) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(min(N, M))"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(min(N, M))",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Longest substring -> Sliding window + last-seen index map",
    "javaCode": "class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        int[] last = new int[128];\n        Arrays.fill(last, -1);\n        int maxLen = 0, left = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (last[c] >= left) left = last[c] + 1;\n            last[c] = r;\n            maxLen = Math.max(maxLen, r - left + 1);\n        }\n        return maxLen;\n    }\n}",
    "variations": [
      "Solve Longest Substring Without Repeating Characters in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 34,
    "title": "Longest Repeating Character Replacement",
    "slug": "longest-repeating-character-replacement",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=longest-repeating-character-replacement",
    "description": "Choose at most k characters and replace them to make the longest substring containing the same letter.",
    "inputOutput": "Input: s = \"ABAB\", k = 2 -> Output: 4",
    "bruteForce": {
      "approach": "Test every substring for validity. O(N^2).",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Sliding window: keep character counts and maxFreq in current window. If (windowLen - maxFreq) > k, shrink from left. O(N) time, O(1) auxiliary space (size 26).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Variable window with replacement budget -> (windowLen - maxFreq) <= k",
    "javaCode": "class Solution {\n    public int characterReplacement(String s, String_k) {\n        int k = Integer.parseInt(String_k);\n        int[] count = new int[26];\n        int maxFreq = 0, l = 0, maxLen = 0;\n        for (int r = 0; r < s.length(); r++) {\n            maxFreq = Math.max(maxFreq, ++count[s.charAt(r) - 'A']);\n            while ((r - l + 1) - maxFreq > k) count[s.charAt(l++) - 'A']--;\n            maxLen = Math.max(maxLen, r - l + 1);\n        }\n        return maxLen;\n    }\n}",
    "variations": [
      "Solve Longest Repeating Character Replacement in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 35,
    "title": "Minimum Size Subarray Sum",
    "slug": "minimum-size-subarray-sum",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Microsoft",
      "Accenture",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=minimum-size-subarray-sum",
    "description": "Return minimal length of subarray whose sum is greater than or equal to target, or 0 if none.",
    "inputOutput": "Input: target = 7, nums = [2,3,1,2,4,3] -> Output: 2 ([4,3])",
    "bruteForce": {
      "approach": "Examine all subarray sums. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Variable sliding window: expand right adding nums[r]. While sum >= target, update minLen and subtract nums[l++]. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Shortest subarray with condition -> Expand right, shrink left greedily",
    "javaCode": "class Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        int l = 0, sum = 0, minLen = Integer.MAX_VALUE;\n        for (int r = 0; r < nums.length; r++) {\n            sum += nums[r];\n            while (sum >= target) {\n                minLen = Math.min(minLen, r - l + 1);\n                sum -= nums[l++];\n            }\n        }\n        return minLen == Integer.MAX_VALUE ? 0 : minLen;\n    }\n}",
    "variations": [
      "Solve Minimum Size Subarray Sum in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 36,
    "title": "Permutation in String",
    "slug": "permutation-in-string",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=permutation-in-string",
    "description": "Given strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.",
    "inputOutput": "Input: s1 = \"ab\", s2 = \"eidbaooo\" -> Output: true",
    "bruteForce": {
      "approach": "Generate all permutations of s1 and search. O(M! * N).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Fixed sliding window of size s1.length() comparing 26-char frequency arrays. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Substring permutation check -> Fixed-size window frequency match",
    "javaCode": "class Solution {\n    public boolean checkInclusion(String s1, String s2) {\n        if (s1.length() > s2.length()) return false;\n        int[] c1 = new int[26], c2 = new int[26];\n        for (int i = 0; i < s1.length(); i++) {\n            c1[s1.charAt(i) - 'a']++;\n            c2[s2.charAt(i) - 'a']++;\n        }\n        if (Arrays.equals(c1, c2)) return true;\n        for (int i = s1.length(); i < s2.length(); i++) {\n            c2[s2.charAt(i) - 'a']++;\n            c2[s2.charAt(i - s1.length()) - 'a']--;\n            if (Arrays.equals(c1, c2)) return true;\n        }\n        return false;\n    }\n}",
    "variations": [
      "Solve Permutation in String in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 37,
    "title": "Find All Anagrams in a String",
    "slug": "find-all-anagrams-in-a-string",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Deloitte",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=find-all-anagrams-in-a-string",
    "description": "Find all start indices of p's anagrams in s.",
    "inputOutput": "Input: s = \"cbaebabacd\", p = \"abc\" -> Output: [0, 6]",
    "bruteForce": {
      "approach": "Sort substrings of length p. O(N * P log P).",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Sliding window of length p with frequency counts. Compare counts or character match count. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "All anagram locations -> Sliding window frequency array",
    "javaCode": "class Solution {\n    public List<Integer> findAnagrams(String s, String p) {\n        List<Integer> res = new ArrayList<>();\n        if (s.length() < p.length()) return res;\n        int[] cp = new int[26], cs = new int[26];\n        for (char c : p.toCharArray()) cp[c - 'a']++;\n        int k = p.length();\n        for (int i = 0; i < s.length(); i++) {\n            cs[s.charAt(i) - 'a']++;\n            if (i >= k) cs[s.charAt(i - k) - 'a']--;\n            if (Arrays.equals(cp, cs)) res.add(i - k + 1);\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Find All Anagrams in a String in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 38,
    "title": "Minimum Window Substring",
    "slug": "minimum-window-substring",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Hard",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=minimum-window-substring",
    "description": "Given two strings s and t, return the minimum window substring of s such that every character in t is included in the window.",
    "inputOutput": "Input: s = \"ADOBECODEBANC\", t = \"ABC\" -> Output: \"BANC\"",
    "bruteForce": {
      "approach": "Check every substring for containing characters of t. O(N^2 * M).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Variable sliding window: count target chars. Expand right until valid (all matched). Shrink left as much as possible while maintaining validity. O(N + M) time, O(1) auxiliary space.",
      "timeComplexity": "O(N + M)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Smallest substring containing all characters -> Expand right, shrink left on match",
    "javaCode": "class Solution {\n    public String minWindow(String s, String t) {\n        if (s.length() < t.length()) return \"\";\n        int[] target = new int[128];\n        for (char c : t.toCharArray()) target[c]++;\n        int required = t.length(), l = 0, minLen = Integer.MAX_VALUE, start = 0;\n        for (int r = 0; r < s.length(); r++) {\n            if (target[s.charAt(r)]-- > 0) required--;\n            while (required == 0) {\n                if (r - l + 1 < minLen) { minLen = r - l + 1; start = l; }\n                if (++target[s.charAt(l++)] > 0) required++;\n            }\n        }\n        return minLen == Integer.MAX_VALUE ? \"\" : s.substring(start, start + minLen);\n    }\n}",
    "variations": [
      "Solve Minimum Window Substring in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 39,
    "title": "Sliding Window Maximum",
    "slug": "sliding-window-maximum",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Hard",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=sliding-window-maximum",
    "description": "Given array nums and sliding window of size k moving from left to right, return the max in each window.",
    "inputOutput": "Input: nums = [1,3,-1,-3,5,3,6,7], k = 3 -> Output: [3,3,5,5,6,7]",
    "bruteForce": {
      "approach": "Iterate k elements for every window. O(N * k) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Monotonic Deque storing indices: keep indices in decreasing order of values. Remove out-of-window elements from front, smaller elements from back. O(N) time, O(k) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(k)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(k)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Max of every sliding window -> Monotonic decreasing Deque",
    "javaCode": "class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        int n = nums.length;\n        int[] res = new int[n - k + 1];\n        Deque<Integer> dq = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() < i - k + 1) dq.pollFirst();\n            while (!dq.isEmpty() && nums[dq.peekLast()] < nums[i]) dq.pollLast();\n            dq.offerLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Sliding Window Maximum in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 40,
    "title": "Max Consecutive Ones III",
    "slug": "max-consecutive-ones-iii",
    "patternId": 4,
    "patternName": "Sliding Window",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Microsoft",
      "Accenture",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=max-consecutive-ones-iii",
    "description": "Given binary array nums and integer k, return the maximum number of consecutive 1's if you can flip at most k 0's.",
    "inputOutput": "Input: nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2 -> Output: 6",
    "bruteForce": {
      "approach": "All subarrays checking zero count. O(N^2).",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Sliding Window",
      "approach": "Sliding window: expand right. Count zeroes. When zeroes > k, increment left and decrement zero count if nums[l] == 0. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Fixed-size sliding window",
      "Variable-size sliding window",
      "Frequency-based window",
      "Window expansion and contraction"
    ],
    "clue": "Longest subarray with at most k flips -> Sliding window zero budget",
    "javaCode": "class Solution {\n    public int longestOnes(int[] nums, int k) {\n        int l = 0, zeroes = 0, maxLen = 0;\n        for (int r = 0; r < nums.length; r++) {\n            if (nums[r] == 0) zeroes++;\n            while (zeroes > k) if (nums[l++] == 0) zeroes--;\n            maxLen = Math.max(maxLen, r - l + 1);\n        }\n        return maxLen;\n    }\n}",
    "variations": [
      "Solve Max Consecutive Ones III in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 41,
    "title": "Reverse Words in a String",
    "slug": "reverse-words-in-a-string",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "TCS",
      "Accenture",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=reverse-words-in-a-string",
    "description": "Reverse order of words in string s, trimming spaces and joining by single space.",
    "inputOutput": "Input: s = \"the sky is blue\" -> Output: \"blue is sky the\"",
    "bruteForce": {
      "approach": "Split by whitespace, reverse array. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "Two pointer traversal from right to left or in-place character reverse followed by word reversal. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Reverse word order -> Tokenize or two-pointer scan from end",
    "javaCode": "class Solution {\n    public String reverseWords(String s) {\n        String[] parts = s.trim().split(\"\\\\s+\");\n        StringBuilder sb = new StringBuilder();\n        for (int i = parts.length - 1; i >= 0; i--) {\n            sb.append(parts[i]);\n            if (i > 0) sb.append(\" \");\n        }\n        return sb.toString();\n    }\n}",
    "variations": [
      "Solve Reverse Words in a String in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 42,
    "title": "Valid Palindrome II",
    "slug": "valid-palindrome-ii",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Google",
      "Cognizant",
      "Wipro"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=valid-palindrome-ii",
    "description": "Given string s, return true if s can be palindrome after deleting at most one character from it.",
    "inputOutput": "Input: s = \"abca\" -> Output: true (Delete 'c')",
    "bruteForce": {
      "approach": "Try deleting every character. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "Two pointers from ends. On mismatch at (l, r), check if substring (l+1, r) or (l, r-1) is palindrome. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Palindrome with 1 deletion allowance -> Two pointers with branch on mismatch",
    "javaCode": "class Solution {\n    public boolean validPalindrome(String s) {\n        int l = 0, r = s.length() - 1;\n        while (l < r) {\n            if (s.charAt(l) != s.charAt(r)) {\n                return isPal(s, l + 1, r) || isPal(s, l, r - 1);\n            }\n            l++; r--;\n        }\n        return true;\n    }\n    private boolean isPal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n}",
    "variations": [
      "Solve Valid Palindrome II in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 43,
    "title": "Longest Common Prefix",
    "slug": "longest-common-prefix",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "TCS",
      "Capgemini",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=longest-common-prefix",
    "description": "Find the longest common prefix string amongst an array of strings.",
    "inputOutput": "Input: strs = [\"flower\",\"flow\",\"flight\"] -> Output: \"fl\"",
    "bruteForce": {
      "approach": "Compare all pairs. O(N * M^2).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "Vertical scanning: compare characters at index i across all strings, or sort array and compare first and last strings. O(N * M) time, O(1) space.",
      "timeComplexity": "O(N * M)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N * M)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Shared prefix among strings -> Horizontal reduction / Vertical scan",
    "javaCode": "class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        if (strs == null || strs.length == 0) return \"\";\n        String prefix = strs[0];\n        for (int i = 1; i < strs.length; i++) {\n            while (strs[i].indexOf(prefix) != 0) {\n                prefix = prefix.substring(0, prefix.length() - 1);\n                if (prefix.isEmpty()) return \"\";\n            }\n        }\n        return prefix;\n    }\n}",
    "variations": [
      "Solve Longest Common Prefix in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 44,
    "title": "Roman to Integer",
    "slug": "roman-to-integer",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Deloitte",
      "IBM"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=roman-to-integer",
    "description": "Convert a Roman numeral string to an integer.",
    "inputOutput": "Input: s = \"MCMXCIV\" -> Output: 1994",
    "bruteForce": {
      "approach": "Pattern replacement table.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "Traverse string: if current numeral value < next numeral value, subtract it; else add it. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Numeral conversion -> Compare current with next value for subtractive rule",
    "javaCode": "class Solution {\n    public int romanToInt(String s) {\n        Map<Character, Integer> map = Map.of('I',1,'V',5,'X',10,'L',50,'C',100,'D',500,'M',1000);\n        int total = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int v = map.get(s.charAt(i));\n            if (i + 1 < s.length() && v < map.get(s.charAt(i + 1))) total -= v;\n            else total += v;\n        }\n        return total;\n    }\n}",
    "variations": [
      "Solve Roman to Integer in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 45,
    "title": "String to Integer (atoi)",
    "slug": "string-to-integer-atoi",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Freshworks",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=string-to-integer-atoi",
    "description": "Implement the myAtoi(string s) function, converting string to a 32-bit signed integer with clamping.",
    "inputOutput": "Input: s = \"   -042\" -> Output: -42",
    "bruteForce": {
      "approach": "Regex parser.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "1. Skip whitespace. 2. Read sign (+/-). 3. Read digits checking 32-bit overflow (Integer.MAX_VALUE / 10). O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "String parsing with overflow -> Step-by-step state machine with clamp check",
    "javaCode": "class Solution {\n    public int myAtoi(String s) {\n        int i = 0, n = s.length(), sign = 1, result = 0;\n        while (i < n && s.charAt(i) == ' ') i++;\n        if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) sign = s.charAt(i++) == '-' ? -1 : 1;\n        while (i < n && Character.isDigit(s.charAt(i))) {\n            int d = s.charAt(i++) - '0';\n            if (result > Integer.MAX_VALUE / 10 || (result == Integer.MAX_VALUE / 10 && d > 7)) {\n                return sign == 1 ? Integer.MAX_VALUE : Integer.MIN_VALUE;\n            }\n            result = result * 10 + d;\n        }\n        return result * sign;\n    }\n}",
    "variations": [
      "Solve String to Integer (atoi) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 46,
    "title": "String Compression",
    "slug": "string-compression",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Google",
      "Cognizant",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=string-compression",
    "description": "Compress array of characters in-place using count of repeated characters. Return new length.",
    "inputOutput": "Input: chars = [\"a\",\"a\",\"b\",\"b\",\"c\",\"c\",\"c\"] -> Output: 6, chars = [\"a\",\"2\",\"b\",\"2\",\"c\",\"3\"]",
    "bruteForce": {
      "approach": "Extra StringBuilder. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "Two pointers: reader and writer. Count consecutive identical chars, write char and digits of count in-place. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Run-length encoding in-place -> Reader and Writer pointer",
    "javaCode": "class Solution {\n    public int compress(char[] chars) {\n        int write = 0, i = 0;\n        while (i < chars.length) {\n            char c = chars[i];\n            int count = 0;\n            while (i < chars.length && chars[i] == c) { i++; count++; }\n            chars[write++] = c;\n            if (count > 1) for (char ch : String.valueOf(count).toCharArray()) chars[write++] = ch;\n        }\n        return write;\n    }\n}",
    "variations": [
      "Solve String Compression in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 47,
    "title": "Find the Index of the First Occurrence in a String",
    "slug": "find-the-index-of-the-first-occurrence-in-a-string",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "TCS",
      "Accenture",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=find-the-index-of-the-first-occurrence-in-a-string",
    "description": "Return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.",
    "inputOutput": "Input: haystack = \"sadbutsad\", needle = \"sad\" -> Output: 0",
    "bruteForce": {
      "approach": "Nested loop checking substring match at every position. O(N * M) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "KMP (Knuth-Morris-Pratt) algorithm with LPS (longest prefix suffix) array, or standard sliding window. O(N + M) time, O(M) space.",
      "timeComplexity": "O(N + M)",
      "spaceComplexity": "O(M)"
    },
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(M)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Substring search -> Sliding match / KMP pattern table",
    "javaCode": "class Solution {\n    public int strStr(String haystack, String needle) {\n        return haystack.indexOf(needle);\n    }\n}",
    "variations": [
      "Solve Find the Index of the First Occurrence in a String in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 48,
    "title": "Longest Palindromic Substring",
    "slug": "longest-palindromic-substring",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Zoho",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=longest-palindromic-substring",
    "description": "Given a string s, return the longest palindromic substring in s.",
    "inputOutput": "Input: s = \"babad\" -> Output: \"bab\" (or \"aba\")",
    "bruteForce": {
      "approach": "Check every substring for palindrome. O(N^3) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "Expand Around Center: for each index i, expand for odd center (i, i) and even center (i, i + 1). O(N^2) time, O(1) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N^2)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Longest palindrome -> Expand around center (odd & even)",
    "javaCode": "class Solution {\n    public String longestPalindrome(String s) {\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int len1 = expand(s, i, i), len2 = expand(s, i, i + 1);\n            int len = Math.max(len1, len2);\n            if (len > end - start) {\n                start = i - (len - 1) / 2;\n                end = i + len / 2;\n            }\n        }\n        return s.substring(start, end + 1);\n    }\n    private int expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        return r - l - 1;\n    }\n}",
    "variations": [
      "Solve Longest Palindromic Substring in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 49,
    "title": "Palindromic Substrings",
    "slug": "palindromic-substrings",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Freshworks",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=palindromic-substrings",
    "description": "Given a string s, return the number of palindromic substrings in it.",
    "inputOutput": "Input: s = \"aaa\" -> Output: 6 (\"a\", \"a\", \"a\", \"aa\", \"aa\", \"aaa\")",
    "bruteForce": {
      "approach": "Check all O(N^2) substrings. O(N^3) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "Expand Around Center: maintain count and expand from every single and adjacent character pair. O(N^2) time, O(1) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N^2)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Count all palindromic substrings -> Center expansion counting",
    "javaCode": "class Solution {\n    public int countSubstrings(String s) {\n        int count = 0;\n        for (int i = 0; i < s.length(); i++) {\n            count += countPal(s, i, i);     // odd length\n            count += countPal(s, i, i + 1); // even length\n        }\n        return count;\n    }\n    private int countPal(String s, int l, int r) {\n        int c = 0;\n        while (l >= 0 && r < s.length() && s.charAt(l--) == s.charAt(r++)) c++;\n        return c;\n    }\n}",
    "variations": [
      "Solve Palindromic Substrings in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 50,
    "title": "Encode and Decode Strings",
    "slug": "encode-and-decode-strings",
    "patternId": 5,
    "patternName": "Strings",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Google",
      "Facebook",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=encode-and-decode-strings",
    "description": "Design an algorithm to encode a list of strings to a string and decode that string back to the original list.",
    "inputOutput": "Input: [\"neet\",\"code\",\"love\",\"you\"] -> Encoded -> Decoded matches input",
    "bruteForce": {
      "approach": "Delimiter like ',' fails if strings contain delimiter.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Strings",
      "approach": "Chunked encoding: prefix each string with its length and a delimiter: length + '#' + string (e.g. \"4#neet4#code\"). O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "String traversal",
      "Character manipulation",
      "ASCII values",
      "StringBuilder",
      "Frequency counting",
      "Palindrome checking"
    ],
    "clue": "Stateless string serialization -> Length-prefixed encoding (len#string)",
    "javaCode": "public class Codec {\n    public String encode(List<String> strs) {\n        StringBuilder sb = new StringBuilder();\n        for (String s : strs) sb.append(s.length()).append(\"#\").append(s);\n        return sb.toString();\n    }\n    public List<String> decode(String s) {\n        List<String> res = new ArrayList<>();\n        int i = 0;\n        while (i < s.length()) {\n            int hash = s.indexOf('#', i);\n            int len = Integer.parseInt(s.substring(i, hash));\n            res.add(s.substring(hash + 1, hash + 1 + len));\n            i = hash + 1 + len;\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Encode and Decode Strings in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 51,
    "title": "Binary Search",
    "slug": "binary-search",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "TCS",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=binary-search",
    "description": "Given sorted array of distinct integers nums and target, return index of target, or -1.",
    "inputOutput": "Input: nums = [-1,0,3,5,9,12], target = 9 -> Output: 4",
    "bruteForce": {
      "approach": "Linear search. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Binary Search: mid = l + (r - l) / 2. Shrink search space by half each iteration. O(log N) time, O(1) space.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Sorted array search -> Binary Search interval halving",
    "javaCode": "class Solution {\n    public int search(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] == target) return m;\n            else if (nums[m] < target) l = m + 1;\n            else r = m - 1;\n        }\n        return -1;\n    }\n}",
    "variations": [
      "Solve Binary Search in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 52,
    "title": "Search Insert Position",
    "slug": "search-insert-position",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Wipro",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=search-insert-position",
    "description": "Given sorted array of distinct integers and target, return index if found or index where it would be inserted.",
    "inputOutput": "Input: nums = [1,3,5,6], target = 5 -> Output: 2; target = 2 -> Output: 1",
    "bruteForce": {
      "approach": "Linear scan. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Binary Search (Lower Bound): when loop terminates with l > r, l is the exact insertion index. O(log N) time, O(1) space.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Insertion point in sorted array -> Lower bound binary search",
    "javaCode": "class Solution {\n    public int searchInsert(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] == target) return m;\n            else if (nums[m] < target) l = m + 1;\n            else r = m - 1;\n        }\n        return l;\n    }\n}",
    "variations": [
      "Solve Search Insert Position in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 53,
    "title": "First Bad Version",
    "slug": "first-bad-version",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Cognizant",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=first-bad-version",
    "description": "Find first bad version using API isBadVersion(version) minimizing API calls.",
    "inputOutput": "Input: n = 5, bad = 4 -> Output: 4",
    "bruteForce": {
      "approach": "Sequential check 1..n. O(N) calls.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Binary search over range [1, n]. If isBadVersion(mid), answer is at mid or left (r = mid), else l = mid + 1. O(log N) calls, O(1) space.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Monotonic boolean condition -> Binary search boundary convergence",
    "javaCode": "public class Solution /* extends VersionControl */ {\n    public int firstBadVersion(int n) {\n        int l = 1, r = n;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (isBadVersion(m)) r = m;\n            else l = m + 1;\n        }\n        return l;\n    }\n    private boolean isBadVersion(int v) { return v >= 4; }\n}",
    "variations": [
      "Solve First Bad Version in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 54,
    "title": "Find First and Last Position of Element in Sorted Array",
    "slug": "find-first-and-last-position-of-element-in-sorted-array",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Google",
      "Microsoft",
      "Payoda",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=find-first-and-last-position-of-element-in-sorted-array",
    "description": "Find starting and ending position of a given target value in sorted array in O(log N) time.",
    "inputOutput": "Input: nums = [5,7,7,8,8,10], target = 8 -> Output: [3,4]",
    "bruteForce": {
      "approach": "Linear scan for bounds. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Two binary searches: one finding leftmost occurrence (r = mid - 1 on match), second finding rightmost (l = mid + 1 on match). O(log N) time, O(1) space.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "First and last index in sorted list -> Two binary searches (lower & upper)",
    "javaCode": "class Solution {\n    public int[] searchRange(int[] nums, int target) {\n        return new int[]{findBound(nums, target, true), findBound(nums, target, false)};\n    }\n    private int findBound(int[] nums, int target, boolean isFirst) {\n        int l = 0, r = nums.length - 1, ans = -1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] == target) {\n                ans = m;\n                if (isFirst) r = m - 1; else l = m + 1;\n            } else if (nums[m] < target) l = m + 1; else r = m - 1;\n        }\n        return ans;\n    }\n}",
    "variations": [
      "Solve Find First and Last Position of Element in Sorted Array in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 55,
    "title": "Search in Rotated Sorted Array",
    "slug": "search-in-rotated-sorted-array",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Zoho",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=search-in-rotated-sorted-array",
    "description": "Given sorted array rotated at unknown pivot and target, return index of target, or -1 in O(log N).",
    "inputOutput": "Input: nums = [4,5,6,7,0,1,2], target = 0 -> Output: 4",
    "bruteForce": {
      "approach": "Linear search. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Modified binary search: at least one half (left or right) is always sorted. Check if target lies within the sorted half to discard the other half. O(log N) time, O(1) space.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Rotated sorted array search -> Check which half is sorted, halve range",
    "javaCode": "class Solution {\n    public int search(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] == target) return m;\n            if (nums[l] <= nums[m]) { // left half sorted\n                if (nums[l] <= target && target < nums[m]) r = m - 1;\n                else l = m + 1;\n            } else { // right half sorted\n                if (nums[m] < target && target <= nums[r]) l = m + 1;\n                else r = m - 1;\n            }\n        }\n        return -1;\n    }\n}",
    "variations": [
      "Solve Search in Rotated Sorted Array in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 56,
    "title": "Find Minimum in Rotated Sorted Array",
    "slug": "find-minimum-in-rotated-sorted-array",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=find-minimum-in-rotated-sorted-array",
    "description": "Given sorted rotated array of unique elements, return the minimum element in O(log N).",
    "inputOutput": "Input: nums = [3,4,5,1,2] -> Output: 1",
    "bruteForce": {
      "approach": "Linear search. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Binary search comparing nums[mid] with nums[r]. If nums[m] > nums[r], inflection point is to right (l = m + 1); else r = m. O(log N) time, O(1) space.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Inflection point in rotated array -> Binary search against right boundary",
    "javaCode": "class Solution {\n    public int findMin(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] > nums[r]) l = m + 1;\n            else r = m;\n        }\n        return nums[l];\n    }\n}",
    "variations": [
      "Solve Find Minimum in Rotated Sorted Array in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 57,
    "title": "Search a 2D Matrix",
    "slug": "search-a-2d-matrix",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Microsoft",
      "Deloitte",
      "IBM"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=search-a-2d-matrix",
    "description": "Given m x n integer matrix with sorted rows and first int of each row > last of previous row, return true if target exists.",
    "inputOutput": "Input: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3 -> Output: true",
    "bruteForce": {
      "approach": "Traverse entire matrix. O(M * N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Treat 2D matrix as virtual 1D array of size m * n: mid in 2D is matrix[mid / n][mid % n]. Standard binary search. O(log(M * N)) time, O(1) space.",
      "timeComplexity": "O(log(M * N))",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log(M * N))",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Fully sorted matrix -> Map 1D index to [mid/cols][mid%cols]",
    "javaCode": "class Solution {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        int m = matrix.length, n = matrix[0].length;\n        int l = 0, r = m * n - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            int val = matrix[mid / n][mid % n];\n            if (val == target) return true;\n            else if (val < target) l = mid + 1;\n            else r = mid - 1;\n        }\n        return false;\n    }\n}",
    "variations": [
      "Solve Search a 2D Matrix in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 58,
    "title": "Find Peak Element",
    "slug": "find-peak-element",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=find-peak-element",
    "description": "A peak element is strictly greater than its neighbors. Find peak element index in O(log N).",
    "inputOutput": "Input: nums = [1,2,3,1] -> Output: 2 (Index of value 3)",
    "bruteForce": {
      "approach": "Linear scan checking both neighbors. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Binary search: if nums[m] < nums[m + 1], a peak must exist to the right (l = m + 1); otherwise a peak exists to the left including m (r = m). O(log N) time, O(1) space.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Local maximum / peak -> Follow increasing slope with binary search",
    "javaCode": "class Solution {\n    public int findPeakElement(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (nums[m] < nums[m + 1]) l = m + 1;\n            else r = m;\n        }\n        return l;\n    }\n}",
    "variations": [
      "Solve Find Peak Element in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 59,
    "title": "Koko Eating Bananas",
    "slug": "koko-eating-bananas",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Freshworks",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=koko-eating-bananas",
    "description": "Return minimum integer k such that Koko can eat all bananas within h hours.",
    "inputOutput": "Input: piles = [3,6,7,11], h = 8 -> Output: 4",
    "bruteForce": {
      "approach": "Try every speed k from 1 to max(piles). O(N * max(piles)).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Binary search on answer space: speed k ranges from 1 to max(piles). Calculate total hours needed. If hours <= h, search lower half; else higher half. O(N log(max(piles))) time, O(1) space.",
      "timeComplexity": "O(N log(max(piles)))",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N log(max(piles)))",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Find minimum feasible rate/speed -> Binary Search on Answer Space",
    "javaCode": "class Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        int l = 1, r = 1_000_000_000;\n        for (int p : piles) r = Math.max(r, p);\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            int hours = 0;\n            for (int p : piles) hours += (p + m - 1) / m;\n            if (hours <= h) r = m;\n            else l = m + 1;\n        }\n        return l;\n    }\n}",
    "variations": [
      "Solve Koko Eating Bananas in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 60,
    "title": "Median of Two Sorted Arrays",
    "slug": "median-of-two-sorted-arrays",
    "patternId": 6,
    "patternName": "Binary Search",
    "patternImportance": "High",
    "difficulty": "Hard",
    "tier": 1,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=median-of-two-sorted-arrays",
    "description": "Given two sorted arrays nums1 and nums2, return the median of the two sorted arrays in O(log(min(m, n))).",
    "inputOutput": "Input: nums1 = [1,3], nums2 = [2] -> Output: 2.0",
    "bruteForce": {
      "approach": "Merge arrays and take middle. O(M + N) time, O(M + N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Search",
      "approach": "Binary search on partition: partition smaller array at i, then partition larger array at j = (m + n + 1) / 2 - i. Check if maxLeftA <= minRightB and maxLeftB <= minRightA. O(log(min(m, n))) time, O(1) space.",
      "timeComplexity": "O(log(min(M, N)))",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log(min(M, N)))",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Standard binary search",
      "Lower bound and upper bound",
      "Modified binary search",
      "Binary search on answer",
      "Rotated arrays"
    ],
    "clue": "Median of two sorted arrays -> Binary search partitioning smaller array",
    "javaCode": "class Solution {\n    public double findMedianSortedArrays(int[] A, int[] B) {\n        if (A.length > B.length) return findMedianSortedArrays(B, A);\n        int m = A.length, n = B.length, l = 0, r = m;\n        while (l <= r) {\n            int pA = l + (r - l) / 2;\n            int pB = (m + n + 1) / 2 - pA;\n            int maxLA = (pA == 0) ? Integer.MIN_VALUE : A[pA - 1];\n            int minRA = (pA == m) ? Integer.MAX_VALUE : A[pA];\n            int maxLB = (pB == 0) ? Integer.MIN_VALUE : B[pB - 1];\n            int minRB = (pB == n) ? Integer.MAX_VALUE : B[pB];\n            if (maxLA <= minRB && maxLB <= minRA) {\n                if ((m + n) % 2 == 0) return (Math.max(maxLA, maxLB) + Math.min(minRA, minRB)) / 2.0;\n                else return Math.max(maxLA, maxLB);\n            } else if (maxLA > minRB) r = pA - 1;\n            else l = pA + 1;\n        }\n        return 0.0;\n    }\n}",
    "variations": [
      "Solve Median of Two Sorted Arrays in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 61,
    "title": "Reverse Linked List",
    "slug": "reverse-linked-list",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "TCS",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=reverse-linked-list",
    "description": "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    "inputOutput": "Input: head = [1,2,3,4,5] -> Output: [5,4,3,2,1]",
    "bruteForce": {
      "approach": "Put nodes in ArrayList, reverse, re-link. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "Three pointers (prev = null, curr = head, next). In each step: next = curr.next; curr.next = prev; prev = curr; curr = next. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Reverse linked list -> Three pointers (prev, curr, next) pointer redirection",
    "javaCode": "class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode prev = null, curr = head;\n        while (curr != null) {\n            ListNode next = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = next;\n        }\n        return prev;\n    }\n}",
    "variations": [
      "Solve Reverse Linked List in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 62,
    "title": "Middle of the Linked List",
    "slug": "middle-of-the-linked-list",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Wipro",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=middle-of-the-linked-list",
    "description": "Given the head of a singly linked list, return the middle node of the linked list.",
    "inputOutput": "Input: head = [1,2,3,4,5] -> Output: Node with value 3",
    "bruteForce": {
      "approach": "Two passes: count total nodes, then traverse half. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "Tortoise and Hare (Slow & Fast pointers): slow moves 1 step, fast moves 2 steps. When fast reaches end, slow is at the middle. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Find middle of linked list -> Slow and Fast Pointers",
    "javaCode": "class Solution {\n    public ListNode middleNode(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return slow;\n    }\n}",
    "variations": [
      "Solve Middle of the Linked List in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 63,
    "title": "Linked List Cycle",
    "slug": "linked-list-cycle",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Infosys",
      "Zoho",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=linked-list-cycle",
    "description": "Determine if the linked list has a cycle in it in O(1) memory.",
    "inputOutput": "Input: head = [3,2,0,-4], pos = 1 -> Output: true",
    "bruteForce": {
      "approach": "HashSet storing visited node references. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "Floyd's Cycle-Finding Algorithm: slow moves 1 step, fast moves 2 steps. If fast meets slow, cycle exists. If fast reaches null, no cycle. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Detect linked list cycle -> Floyd's Cycle Detection (Slow & Fast)",
    "javaCode": "public class Solution {\n    public boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return false;\n    }\n}",
    "variations": [
      "Solve Linked List Cycle in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 64,
    "title": "Merge Two Sorted Lists",
    "slug": "merge-two-sorted-lists",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "Accenture",
      "TCS",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=merge-two-sorted-lists",
    "description": "Merge two sorted linked lists and return it as a sorted list by splicing together nodes.",
    "inputOutput": "Input: list1 = [1,2,4], list2 = [1,3,4] -> Output: [1,1,2,3,4,4]",
    "bruteForce": {
      "approach": "Read all values into array, sort, build new list. O(N log N).",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "Dummy head node: compare l1.val and l2.val, attach smaller node to tail and advance pointer. Attach remaining tail. O(N + M) time, O(1) space.",
      "timeComplexity": "O(N + M)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Merge sorted streams -> Dummy head with tail pointer comparison",
    "javaCode": "class Solution {\n    public ListNode mergeTwoLists(ListNode l1, ListNode l2) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        while (l1 != null && l2 != null) {\n            if (l1.val <= l2.val) { cur.next = l1; l1 = l1.next; }\n            else { cur.next = l2; l2 = l2.next; }\n            cur = cur.next;\n        }\n        cur.next = (l1 != null) ? l1 : l2;\n        return dummy.next;\n    }\n}",
    "variations": [
      "Solve Merge Two Sorted Lists in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 65,
    "title": "Remove Nth Node From End of List",
    "slug": "remove-nth-node-from-end-of-list",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Google",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=remove-nth-node-from-end-of-list",
    "description": "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
    "inputOutput": "Input: head = [1,2,3,4,5], n = 2 -> Output: [1,2,3,5]",
    "bruteForce": {
      "approach": "First pass counts length L, second pass removes (L - n)th node. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "One-pass two pointers with dummy node: advance fast pointer n + 1 steps ahead. Then move slow and fast together until fast == null. Remove slow.next. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Nth from end -> Gap of N pointers + Dummy head node",
    "javaCode": "class Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode dummy = new ListNode(0);\n        dummy.next = head;\n        ListNode fast = dummy, slow = dummy;\n        for (int i = 0; i <= n; i++) fast = fast.next;\n        while (fast != null) { slow = slow.next; fast = fast.next; }\n        slow.next = slow.next.next;\n        return dummy.next;\n    }\n}",
    "variations": [
      "Solve Remove Nth Node From End of List in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 66,
    "title": "Reorder List",
    "slug": "reorder-list",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=reorder-list",
    "description": "Reorder list to L0 -> Ln -> L1 -> Ln-1 -> L2 -> Ln-2 in-place without altering node values.",
    "inputOutput": "Input: head = [1,2,3,4] -> Output: [1,4,2,3]",
    "bruteForce": {
      "approach": "Store nodes in array/deque, re-link. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "1. Find middle with slow/fast pointers. 2. Reverse second half. 3. Merge two halves alternating nodes. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Complex list rearrangement -> Middle split, reverse half, alternating merge",
    "javaCode": "class Solution {\n    public void reorderList(ListNode head) {\n        if (head == null || head.next == null) return;\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode prev = null, curr = slow.next;\n        slow.next = null;\n        while (curr != null) { ListNode n = curr.next; curr.next = prev; prev = curr; curr = n; }\n        ListNode first = head, second = prev;\n        while (second != null) {\n            ListNode t1 = first.next, t2 = second.next;\n            first.next = second; second.next = t1;\n            first = t1; second = t2;\n        }\n    }\n}",
    "variations": [
      "Solve Reorder List in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 67,
    "title": "Add Two Numbers",
    "slug": "add-two-numbers",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "TCS",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=add-two-numbers",
    "description": "Add two numbers represented by linked lists in reverse order. Return sum as a linked list.",
    "inputOutput": "Input: l1 = [2,4,3], l2 = [5,6,4] -> Output: [7,0,8] (342 + 465 = 807)",
    "bruteForce": {
      "approach": "Convert to BigInteger and convert back (fails on arbitrarily long lists).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "Traverse both lists with carry: sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry. carry = sum / 10, digit = sum % 10. O(max(N, M)) time, O(max(N, M)) space.",
      "timeComplexity": "O(max(N, M))",
      "spaceComplexity": "O(max(N, M))"
    },
    "timeComplexity": "O(max(N, M))",
    "spaceComplexity": "O(max(N, M))",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Digit-by-digit simulation with carry -> Dummy node and running quotient/remainder",
    "javaCode": "class Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        ListNode dummy = new ListNode(0), cur = dummy;\n        int carry = 0;\n        while (l1 != null || l2 != null || carry != 0) {\n            int sum = carry;\n            if (l1 != null) { sum += l1.val; l1 = l1.next; }\n            if (l2 != null) { sum += l2.val; l2 = l2.next; }\n            carry = sum / 10;\n            cur.next = new ListNode(sum % 10);\n            cur = cur.next;\n        }\n        return dummy.next;\n    }\n}",
    "variations": [
      "Solve Add Two Numbers in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 68,
    "title": "Intersection of Two Linked Lists",
    "slug": "intersection-of-two-linked-lists",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "Cognizant",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=intersection-of-two-linked-lists",
    "description": "Return the node at which two singly linked lists intersect, or null if no intersection.",
    "inputOutput": "Input: intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5] -> Output: Node 8",
    "bruteForce": {
      "approach": "HashSet of visited nodes of list A. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "Two pointers: pA starts at headA, pB starts at headB. When pointer reaches end, switch to head of opposite list. They travel identical total distance (a + b) and meet at intersection. O(N + M) time, O(1) space.",
      "timeComplexity": "O(N + M)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N + M)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Linked list intersection -> Switch to opposite head on null to equalize lengths",
    "javaCode": "public class Solution {\n    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {\n        ListNode a = headA, b = headB;\n        while (a != b) {\n            a = (a == null) ? headB : a.next;\n            b = (b == null) ? headA : b.next;\n        }\n        return a;\n    }\n}",
    "variations": [
      "Solve Intersection of Two Linked Lists in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 69,
    "title": "Palindrome Linked List",
    "slug": "palindrome-linked-list",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "TCS",
      "Accenture",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=palindrome-linked-list",
    "description": "Given the head of a singly linked list, return true if it is a palindrome or false otherwise.",
    "inputOutput": "Input: head = [1,2,2,1] -> Output: true",
    "bruteForce": {
      "approach": "Copy values into an ArrayList and use two pointers. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "1. Find middle with slow/fast pointers. 2. Reverse second half. 3. Compare values of first and second halves. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Check linked list symmetry -> Fast/slow middle find + reverse second half",
    "javaCode": "class Solution {\n    public boolean isPalindrome(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }\n        ListNode prev = null, curr = slow;\n        while (curr != null) { ListNode n = curr.next; curr.next = prev; prev = curr; curr = n; }\n        ListNode p1 = head, p2 = prev;\n        while (p2 != null) {\n            if (p1.val != p2.val) return false;\n            p1 = p1.next; p2 = p2.next;\n        }\n        return true;\n    }\n}",
    "variations": [
      "Solve Palindrome Linked List in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 70,
    "title": "Reverse Nodes in K-Group",
    "slug": "reverse-nodes-in-k-group",
    "patternId": 7,
    "patternName": "Linked Lists",
    "patternImportance": "High",
    "difficulty": "Hard",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=reverse-nodes-in-k-group",
    "description": "Reverse nodes of a linked list k at a time and return its modified list. Nodes left over at end remain as-is.",
    "inputOutput": "Input: head = [1,2,3,4,5], k = 2 -> Output: [2,1,4,3,5]",
    "bruteForce": {
      "approach": "Recursively extract k elements into array and rebuild.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Linked Lists",
      "approach": "Iterative or recursive reversal of k nodes: verify k nodes exist from current head; reverse the k nodes; link previous group tail to new head; repeat. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Slow and fast pointers",
      "Reversing linked lists",
      "Dummy node",
      "Pointer manipulation",
      "Cycle detection"
    ],
    "clue": "Group-wise linked list reversal -> Count k ahead, reverse chunk, recurse on remainder",
    "javaCode": "class Solution {\n    public ListNode reverseKGroup(ListNode head, int k) {\n        ListNode curr = head;\n        int count = 0;\n        while (curr != null && count < k) { curr = curr.next; count++; }\n        if (count == k) {\n            curr = reverseKGroup(curr, k);\n            while (count-- > 0) {\n                ListNode temp = head.next;\n                head.next = curr;\n                curr = head;\n                head = temp;\n            }\n            head = curr;\n        }\n        return head;\n    }\n}",
    "variations": [
      "Solve Reverse Nodes in K-Group in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 71,
    "title": "Valid Parentheses",
    "slug": "valid-parentheses",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=valid-parentheses",
    "description": "Given a string s containing '()[]{}', determine if the input string is valid.",
    "inputOutput": "Input: s = \"()[]{}\" -> Output: true; Input: s = \"(]\" -> Output: false",
    "bruteForce": {
      "approach": "Repeatedly replace '()', '[]', '{}' with empty string. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Stack: iterate chars; push corresponding closing bracket onto Deque. On closing bracket, pop and verify match. Stack must be empty at end. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "Matching brackets / syntax validation -> Stack push closing symbols",
    "javaCode": "class Solution {\n    public boolean isValid(String s) {\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') st.push(')');\n            else if (c == '{') st.push('}');\n            else if (c == '[') st.push(']');\n            else if (st.isEmpty() || st.pop() != c) return false;\n        }\n        return st.isEmpty();\n    }\n}",
    "variations": [
      "Solve Valid Parentheses in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 72,
    "title": "Min Stack",
    "slug": "min-stack",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=min-stack",
    "description": "Design a stack that supports push, pop, top, and retrieving the minimum element in O(1) time.",
    "inputOutput": "Input: [\"MinStack\",\"push\",\"push\",\"push\",\"getMin\",\"pop\",\"top\",\"getMin\"] -> All operations O(1)",
    "bruteForce": {
      "approach": "Linear search through stack for minimum on getMin. O(N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Two stacks: primary stack stores values; minStack stores running minimums. Or single stack storing (val, currentMin) pairs. O(1) time for all ops, O(N) space.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "O(1) minimum retrieval in LIFO -> Auxiliary Min Stack",
    "javaCode": "class MinStack {\n    private Deque<Integer> stack = new ArrayDeque<>();\n    private Deque<Integer> minStack = new ArrayDeque<>();\n    public void push(int val) {\n        stack.push(val);\n        if (minStack.isEmpty() || val <= minStack.peek()) minStack.push(val);\n    }\n    public void pop() {\n        if (stack.pop().equals(minStack.peek())) minStack.pop();\n    }\n    public int top() { return stack.peek(); }\n    public int getMin() { return minStack.peek(); }\n}",
    "variations": [
      "Solve Min Stack in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 73,
    "title": "Implement Queue Using Stacks",
    "slug": "implement-queue-using-stacks",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "Accenture",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=implement-queue-using-stacks",
    "description": "Implement a FIFO queue using only two stacks (push, pop, peek, empty in amortized O(1)).",
    "inputOutput": "Input: [\"MyQueue\",\"push\",\"push\",\"peek\",\"pop\",\"empty\"]",
    "bruteForce": {
      "approach": "Transfer all elements between stacks on every push. O(N) per push.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Two stacks: inStack and outStack. push goes to inStack. For peek/pop, if outStack is empty, transfer all from inStack to outStack (reversing order to FIFO). Amortized O(1) time, O(N) space.",
      "timeComplexity": "O(1) amortized",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(1) amortized",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "FIFO using LIFO -> Input stack and Output stack transfer",
    "javaCode": "class MyQueue {\n    private Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();\n    public void push(int x) { in.push(x); }\n    public int pop() { peek(); return out.pop(); }\n    public int peek() {\n        if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());\n        return out.peek();\n    }\n    public boolean empty() { return in.isEmpty() && out.isEmpty(); }\n}",
    "variations": [
      "Solve Implement Queue Using Stacks in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 74,
    "title": "Implement Stack Using Queues",
    "slug": "implement-stack-using-queues",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Capgemini",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=implement-stack-using-queues",
    "description": "Implement a LIFO stack using queues (push, top, pop, empty).",
    "inputOutput": "Input: [\"MyStack\",\"push\",\"push\",\"top\",\"pop\",\"empty\"]",
    "bruteForce": {
      "approach": "Transfer all elements between two queues on pop. O(N) per pop.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Single queue: on push(x), enqueue x, then rotate previous size elements by dequeueing and re-enqueueing. Top is always at queue front. O(N) push, O(1) pop/top.",
      "timeComplexity": "O(1) pop, O(N) push",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(1) pop, O(N) push",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "LIFO using FIFO -> Rotate queue by size-1 on push",
    "javaCode": "class MyStack {\n    private Queue<Integer> q = new LinkedList<>();\n    public void push(int x) {\n        q.add(x);\n        for (int i = 0; i < q.size() - 1; i++) q.add(q.remove());\n    }\n    public int pop() { return q.remove(); }\n    public int top() { return q.peek(); }\n    public boolean empty() { return q.isEmpty(); }\n}",
    "variations": [
      "Solve Implement Stack Using Queues in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 75,
    "title": "Next Greater Element I",
    "slug": "next-greater-element-i",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Zoho",
      "Cognizant",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=next-greater-element-i",
    "description": "Find next greater element for each value in nums1 within its position in nums2.",
    "inputOutput": "Input: nums1 = [4,1,2], nums2 = [1,3,4,2] -> Output: [-1,3,-1]",
    "bruteForce": {
      "approach": "Nested search for each element. O(N1 * N2) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Monotonic decreasing stack over nums2: when current element > stack.peek(), map.put(stack.pop(), current). Remaining stack elements have -1. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "Next greater element -> Monotonic decreasing Stack",
    "javaCode": "class Solution {\n    public int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        Map<Integer, Integer> map = new HashMap<>();\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int n : nums2) {\n            while (!st.isEmpty() && st.peek() < n) map.put(st.pop(), n);\n            st.push(n);\n        }\n        int[] res = new int[nums1.length];\n        for (int i = 0; i < nums1.length; i++) res[i] = map.getOrDefault(nums1[i], -1);\n        return res;\n    }\n}",
    "variations": [
      "Solve Next Greater Element I in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 76,
    "title": "Daily Temperatures",
    "slug": "daily-temperatures",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=daily-temperatures",
    "description": "Given array temperatures, return array answer where answer[i] is number of days to wait for warmer temperature.",
    "inputOutput": "Input: temperatures = [73,74,75,71,69,72,76,73] -> Output: [1,1,4,2,1,1,0,0]",
    "bruteForce": {
      "approach": "Nested loops scanning future days. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Monotonic decreasing stack of indices: while current temp > temps[stack.peek()], pop index prev and answer[prev] = i - prev. Push current index. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "Days until higher value -> Monotonic stack storing indices",
    "javaCode": "class Solution {\n    public int[] dailyTemperatures(int[] temps) {\n        int n = temps.length;\n        int[] res = new int[n];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i < n; i++) {\n            while (!st.isEmpty() && temps[i] > temps[st.peek()]) {\n                int prev = st.pop();\n                res[prev] = i - prev;\n            }\n            st.push(i);\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Daily Temperatures in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 77,
    "title": "Evaluate Reverse Polish Notation",
    "slug": "evaluate-reverse-polish-notation",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "Payoda",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=evaluate-reverse-polish-notation",
    "description": "Evaluate value of an arithmetic expression in Reverse Polish Notation (postfix).",
    "inputOutput": "Input: tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"] -> Output: 9 ((2 + 1) * 3)",
    "bruteForce": {
      "approach": "Recursive expression tree.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Stack: push numbers; on operator, pop second operand, pop first operand, apply operation, push result back. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "Postfix evaluation -> Stack operand evaluation",
    "javaCode": "class Solution {\n    public int evalRPN(String[] tokens) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (String t : tokens) {\n            if (\"+\".equals(t)) st.push(st.pop() + st.pop());\n            else if (\"*\".equals(t)) st.push(st.pop() * st.pop());\n            else if (\"-\".equals(t)) { int b = st.pop(), a = st.pop(); st.push(a - b); }\n            else if (\"/\".equals(t)) { int b = st.pop(), a = st.pop(); st.push(a / b); }\n            else st.push(Integer.parseInt(t));\n        }\n        return st.pop();\n    }\n}",
    "variations": [
      "Solve Evaluate Reverse Polish Notation in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 78,
    "title": "Generate Parentheses",
    "slug": "generate-parentheses",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=generate-parentheses",
    "description": "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
    "inputOutput": "Input: n = 3 -> Output: [\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]",
    "bruteForce": {
      "approach": "Generate all 2^(2n) combinations and validate each with stack. O(2^(2n) * n).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Backtracking: add '(' if open < n; add ')' if close < open. When length == 2*n, add to result. O(4^n / sqrt(n)) time (Catalan number).",
      "timeComplexity": "O(4^n / sqrt(n))",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(4^n / sqrt(n))",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "Valid combinations generation -> Backtracking with balance constraints",
    "javaCode": "class Solution {\n    public List<String> generateParenthesis(int n) {\n        List<String> res = new ArrayList<>();\n        backtrack(res, new StringBuilder(), 0, 0, n);\n        return res;\n    }\n    private void backtrack(List<String> res, StringBuilder cur, int open, int close, int max) {\n        if (cur.length() == max * 2) { res.add(cur.toString()); return; }\n        if (open < max) { cur.append('('); backtrack(res, cur, open + 1, close, max); cur.deleteCharAt(cur.length() - 1); }\n        if (close < open) { cur.append(')'); backtrack(res, cur, open, close + 1, max); cur.deleteCharAt(cur.length() - 1); }\n    }\n}",
    "variations": [
      "Solve Generate Parentheses in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 79,
    "title": "Largest Rectangle in Histogram",
    "slug": "largest-rectangle-in-histogram",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Hard",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=largest-rectangle-in-histogram",
    "description": "Given an array of integers heights representing histogram's bar height, return area of largest rectangle.",
    "inputOutput": "Input: heights = [2,1,5,6,2,3] -> Output: 10",
    "bruteForce": {
      "approach": "For every pair of bars, find minimum height. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Monotonic increasing stack: push indices. When current height < heights[stack.peek()], pop h. Width is i - stack.peek() - 1 (or i if stack empty). Area = h * width. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "Largest rectangle in histogram -> Monotonic increasing stack width calculation",
    "javaCode": "class Solution {\n    public int largestRectangleArea(int[] heights) {\n        Deque<Integer> st = new ArrayDeque<>();\n        int maxArea = 0, n = heights.length;\n        for (int i = 0; i <= n; i++) {\n            int h = (i == n) ? 0 : heights[i];\n            while (!st.isEmpty() && h < heights[st.peek()]) {\n                int height = heights[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                maxArea = Math.max(maxArea, height * width);\n            }\n            st.push(i);\n        }\n        return maxArea;\n    }\n}",
    "variations": [
      "Solve Largest Rectangle in Histogram in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 80,
    "title": "Asteroid Collision",
    "slug": "asteroid-collision",
    "patternId": 8,
    "patternName": "Stack and Queue",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Freshworks",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=asteroid-collision",
    "description": "Asteroids moving right (+) or left (-). Find the state of the asteroids after all collisions.",
    "inputOutput": "Input: asteroids = [5,10,-5] -> Output: [5,10]; Input: [10,2,-5] -> Output: [10]",
    "bruteForce": {
      "approach": "Multiple simulation passes. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Stack and Queue",
      "approach": "Stack: iterate asteroids; while current < 0 and stack.peek() > 0 (collision), if stack top is smaller, pop top; if equal, pop top and discard current; if stack top larger, discard current. Else push. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "LIFO and FIFO",
      "Monotonic stack",
      "Parentheses matching",
      "Next greater element",
      "Stack-based expression evaluation"
    ],
    "clue": "Collision simulation -> Stack opposing direction collision resolution",
    "javaCode": "class Solution {\n    public int[] asteroidCollision(int[] asteroids) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int a : asteroids) {\n            boolean alive = true;\n            while (alive && a < 0 && !st.isEmpty() && st.peek() > 0) {\n                if (st.peek() < -a) { st.pop(); continue; }\n                else if (st.peek() == -a) st.pop();\n                alive = false;\n            }\n            if (alive) st.push(a);\n        }\n        int[] res = new int[st.size()];\n        for (int i = res.length - 1; i >= 0; i--) res[i] = st.pop();\n        return res;\n    }\n}",
    "variations": [
      "Solve Asteroid Collision in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 81,
    "title": "Fibonacci Number",
    "slug": "fibonacci-number",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "TCS",
      "Accenture",
      "Cognizant",
      "Wipro",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=fibonacci-number",
    "description": "The Fibonacci numbers form a sequence where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2). Return F(n).",
    "inputOutput": "Input: n = 4 -> Output: 3 (0, 1, 1, 2, 3)",
    "bruteForce": {
      "approach": "Naive recursion F(n-1) + F(n-2). O(2^N) time.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Iterative dynamic programming with two variables: a = 0, b = 1; loop n times updating c = a + b, a = b, b = c. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "Recurrence relation -> Dynamic programming variable swap",
    "javaCode": "class Solution {\n    public int fib(int n) {\n        if (n <= 1) return n;\n        int a = 0, b = 1;\n        for (int i = 2; i <= n; i++) {\n            int c = a + b; a = b; b = c;\n        }\n        return b;\n    }\n}",
    "variations": [
      "Solve Fibonacci Number in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 82,
    "title": "Subsets",
    "slug": "subsets",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=subsets",
    "description": "Given integer array nums of unique elements, return all possible subsets (the power set).",
    "inputOutput": "Input: nums = [1,2,3] -> Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
    "bruteForce": {
      "approach": "Bit manipulation from 0 to 2^n - 1.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Backtracking: at each step, add current path to result. Iterate from start to n-1: add nums[i], recurse with i + 1, remove last element. O(N * 2^N) time, O(N) auxiliary space.",
      "timeComplexity": "O(N * 2^N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N * 2^N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "All possible subsets / powerset -> Backtracking (Choose, Explore, Undo)",
    "javaCode": "class Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        List<List<Integer>> res = new ArrayList<>();\n        backtrack(res, new ArrayList<>(), nums, 0);\n        return res;\n    }\n    private void backtrack(List<List<Integer>> res, List<Integer> temp, int[] nums, int start) {\n        res.add(new ArrayList<>(temp));\n        for (int i = start; i < nums.length; i++) {\n            temp.add(nums[i]);\n            backtrack(res, temp, nums, i + 1);\n            temp.remove(temp.size() - 1);\n        }\n    }\n}",
    "variations": [
      "Solve Subsets in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 83,
    "title": "Permutations",
    "slug": "permutations",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "Freshworks",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=permutations",
    "description": "Given an array nums of distinct integers, return all the possible permutations in any order.",
    "inputOutput": "Input: nums = [1,2,3] -> Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
    "bruteForce": {
      "approach": "Swap based recursive permutation.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Backtracking with visited boolean array or temp.contains check: explore picking every unvisited element until path size equals nums.length. O(N! * N) time, O(N) space.",
      "timeComplexity": "O(N! * N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N! * N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "All orderings / permutations -> Backtracking with visited state",
    "javaCode": "class Solution {\n    public List<List<Integer>> permute(int[] nums) {\n        List<List<Integer>> res = new ArrayList<>();\n        backtrack(res, new ArrayList<>(), nums, new boolean[nums.length]);\n        return res;\n    }\n    private void backtrack(List<List<Integer>> res, List<Integer> temp, int[] nums, boolean[] used) {\n        if (temp.size() == nums.length) { res.add(new ArrayList<>(temp)); return; }\n        for (int i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; temp.add(nums[i]);\n            backtrack(res, temp, nums, used);\n            used[i] = false; temp.remove(temp.size() - 1);\n        }\n    }\n}",
    "variations": [
      "Solve Permutations in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 84,
    "title": "Combination Sum",
    "slug": "combination-sum",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Microsoft",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=combination-sum",
    "description": "Return list of all unique combinations of candidates where chosen numbers sum to target. Same number can be used unlimited times.",
    "inputOutput": "Input: candidates = [2,3,6,7], target = 7 -> Output: [[2,2,3],[7]]",
    "bruteForce": {
      "approach": "Exhaustive DFS without index tracking generating duplicates.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Backtracking with candidate index i: if remain == 0 add path; if remain < 0 return. Loop from current start index i (allowing reuse): pick candidates[i], recurse with target - candidates[i], backtrack. O(2^T) time, O(T/min) space.",
      "timeComplexity": "O(2^target)",
      "spaceComplexity": "O(target / min)"
    },
    "timeComplexity": "O(2^target)",
    "spaceComplexity": "O(target / min)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "Target sum with element reuse -> Backtracking passing current index i",
    "javaCode": "class Solution {\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        List<List<Integer>> res = new ArrayList<>();\n        Arrays.sort(candidates);\n        backtrack(res, new ArrayList<>(), candidates, target, 0);\n        return res;\n    }\n    private void backtrack(List<List<Integer>> res, List<Integer> temp, int[] cand, int remain, int start) {\n        if (remain == 0) { res.add(new ArrayList<>(temp)); return; }\n        for (int i = start; i < cand.length; i++) {\n            if (cand[i] > remain) break;\n            temp.add(cand[i]);\n            backtrack(res, temp, cand, remain - cand[i], i);\n            temp.remove(temp.size() - 1);\n        }\n    }\n}",
    "variations": [
      "Solve Combination Sum in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 85,
    "title": "Letter Combinations of a Phone Number",
    "slug": "letter-combinations-of-a-phone-number",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Payoda",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=letter-combinations-of-a-phone-number",
    "description": "Given a string containing digits from 2-9, return all possible letter combinations that the number could represent.",
    "inputOutput": "Input: digits = \"23\" -> Output: [\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]",
    "bruteForce": {
      "approach": "Nested loops per digit (inflexible with variable length).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Backtracking: map digits 2-9 to letters. Recurse index from 0 to digits.length(), picking each letter corresponding to current digit. O(4^N * N) time, O(N) space.",
      "timeComplexity": "O(4^N * N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(4^N * N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "Cartesian product combinations -> Backtracking indexed recursion",
    "javaCode": "class Solution {\n    private static final String[] KEYS = {\"\", \"\", \"abc\", \"def\", \"ghi\", \"jkl\", \"mno\", \"pqrs\", \"tuv\", \"wxyz\"};\n    public List<String> letterCombinations(String digits) {\n        List<String> res = new ArrayList<>();\n        if (digits.isEmpty()) return res;\n        backtrack(res, new StringBuilder(), digits, 0);\n        return res;\n    }\n    private void backtrack(List<String> res, StringBuilder cur, String digits, int idx) {\n        if (idx == digits.length()) { res.add(cur.toString()); return; }\n        String letters = KEYS[digits.charAt(idx) - '0'];\n        for (char c : letters.toCharArray()) {\n            cur.append(c);\n            backtrack(res, cur, digits, idx + 1);\n            cur.deleteCharAt(cur.length() - 1);\n        }\n    }\n}",
    "variations": [
      "Solve Letter Combinations of a Phone Number in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 86,
    "title": "Word Search",
    "slug": "word-search",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Goldman Sachs",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=word-search",
    "description": "Given an m x n grid of characters and string word, return true if word exists in grid with adjacent cells.",
    "inputOutput": "Input: board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\" -> Output: true",
    "bruteForce": {
      "approach": "BFS with visited set allocating new states. O(4^(M*N)).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "DFS Backtracking in-place: check bounds and character match. Mark visited by board[r][c] = '#', explore 4 directions, restore character upon return. O(M * N * 3^L) time, O(L) recursion stack.",
      "timeComplexity": "O(M * N * 3^L)",
      "spaceComplexity": "O(L)"
    },
    "timeComplexity": "O(M * N * 3^L)",
    "spaceComplexity": "O(L)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "2D Grid word search -> DFS with in-place cell mark & restore",
    "javaCode": "class Solution {\n    public boolean exist(char[][] board, String word) {\n        for (int r = 0; r < board.length; r++) {\n            for (int c = 0; c < board[0].length; c++) {\n                if (dfs(board, word, r, c, 0)) return true;\n            }\n        }\n        return false;\n    }\n    private boolean dfs(char[][] b, String w, int r, int c, int i) {\n        if (i == w.length()) return true;\n        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;\n        char temp = b[r][c]; b[r][c] = '#';\n        boolean found = dfs(b, w, r + 1, c, i + 1) || dfs(b, w, r - 1, c, i + 1) ||\n                        dfs(b, w, r, c + 1, i + 1) || dfs(b, w, r, c - 1, i + 1);\n        b[r][c] = temp;\n        return found;\n    }\n}",
    "variations": [
      "Solve Word Search in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 87,
    "title": "Palindrome Partitioning",
    "slug": "palindrome-partitioning",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=palindrome-partitioning",
    "description": "Partition string s such that every substring of the partition is a palindrome. Return all possible palindrome partitionings.",
    "inputOutput": "Input: s = \"aab\" -> Output: [[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]",
    "bruteForce": {
      "approach": "Generate all partitions then validate. O(2^N * N).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Backtracking: for each index i from start to n-1, if s.substring(start, i + 1) is a palindrome, add to path and recurse with i + 1. O(N * 2^N) time, O(N) space.",
      "timeComplexity": "O(N * 2^N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N * 2^N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "Partitioning into valid constraints -> Backtracking prefix check",
    "javaCode": "class Solution {\n    public List<List<String>> partition(String s) {\n        List<List<String>> res = new ArrayList<>();\n        backtrack(res, new ArrayList<>(), s, 0);\n        return res;\n    }\n    private void backtrack(List<List<String>> res, List<String> temp, String s, int start) {\n        if (start == s.length()) { res.add(new ArrayList<>(temp)); return; }\n        for (int i = start; i < s.length(); i++) {\n            if (isPal(s, start, i)) {\n                temp.add(s.substring(start, i + 1));\n                backtrack(res, temp, s, i + 1);\n                temp.remove(temp.size() - 1);\n            }\n        }\n    }\n    private boolean isPal(String s, int l, int r) {\n        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;\n        return true;\n    }\n}",
    "variations": [
      "Solve Palindrome Partitioning in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 88,
    "title": "N-Queens",
    "slug": "n-queens",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Hard",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "Google"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=n-queens",
    "description": "Place n queens on an n x n chessboard such that no two queens attack each other. Return all distinct board configurations.",
    "inputOutput": "Input: n = 4 -> Output: [[ \".Q..\",\"...Q\",\"Q...\",\"..Q.\"], [\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]",
    "bruteForce": {
      "approach": "Try all n^n placements and check pairwise safety. O(N^N).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Backtracking row by row: maintain boolean arrays for cols, diag1 (r + c), diag2 (r - c + n). Only place queen if all 3 are free. O(N!) time, O(N) space.",
      "timeComplexity": "O(N!)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N!)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "Constraint placement on board -> Row-by-row backtracking with diagonal bitsets",
    "javaCode": "class Solution {\n    public List<List<String>> solveNQueens(int n) {\n        List<List<String>> res = new ArrayList<>();\n        char[][] board = new char[n][n];\n        for (char[] row : board) Arrays.fill(row, '.');\n        boolean[] cols = new boolean[n], d1 = new boolean[2 * n], d2 = new boolean[2 * n];\n        backtrack(res, board, 0, n, cols, d1, d2);\n        return res;\n    }\n    private void backtrack(List<List<String>> res, char[][] b, int r, int n, boolean[] c, boolean[] d1, boolean[] d2) {\n        if (r == n) {\n            List<String> list = new ArrayList<>();\n            for (char[] row : b) list.add(new String(row));\n            res.add(list);\n            return;\n        }\n        for (int col = 0; col < n; col++) {\n            int id1 = r + col, id2 = r - col + n;\n            if (c[col] || d1[id1] || d2[id2]) continue;\n            b[r][col] = 'Q'; c[col] = d1[id1] = d2[id2] = true;\n            backtrack(res, b, r + 1, n, c, d1, d2);\n            b[r][col] = '.'; c[col] = d1[id1] = d2[id2] = false;\n        }\n    }\n}",
    "variations": [
      "Solve N-Queens in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 89,
    "title": "Sudoku Solver",
    "slug": "sudoku-solver",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Hard",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=sudoku-solver",
    "description": "Solve a Sudoku puzzle by filling the empty cells (marked '.') satisfying 1-9 in every row, column, and 3x3 box.",
    "inputOutput": "Input: 9x9 board with numbers and '.' -> Output: Completed board in-place",
    "bruteForce": {
      "approach": "Try all 9^81 digit combinations.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Backtracking: find next empty cell; try digits '1'-'9'; check isValid(r, c, digit); place digit and recurse. If subcall succeeds return true; else undo and try next. O(9^empty) time.",
      "timeComplexity": "O(9^(M*N))",
      "spaceComplexity": "O(81)"
    },
    "timeComplexity": "O(9^(M*N))",
    "spaceComplexity": "O(81)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "Exact constraint satisfaction -> Recursive cell-by-cell backtracking with early prune",
    "javaCode": "class Solution {\n    public void solveSudoku(char[][] board) {\n        solve(board);\n    }\n    private boolean solve(char[][] b) {\n        for (int r = 0; r < 9; r++) {\n            for (int c = 0; c < 9; c++) {\n                if (b[r][c] == '.') {\n                    for (char ch = '1'; ch <= '9'; ch++) {\n                        if (isValid(b, r, c, ch)) {\n                            b[r][c] = ch;\n                            if (solve(b)) return true;\n                            b[r][c] = '.';\n                        }\n                    }\n                    return false;\n                }\n            }\n        }\n        return true;\n    }\n    private boolean isValid(char[][] b, int r, int c, char ch) {\n        for (int i = 0; i < 9; i++) {\n            if (b[r][i] == ch || b[i][c] == ch || b[3*(r/3) + i/3][3*(c/3) + i%3] == ch) return false;\n        }\n        return true;\n    }\n}",
    "variations": [
      "Solve Sudoku Solver in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 90,
    "title": "Combination Sum II",
    "slug": "combination-sum-ii",
    "patternId": 9,
    "patternName": "Recursion and Backtracking",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=combination-sum-ii",
    "description": "Find all unique combinations in candidates where numbers sum to target. Each number may only be used once. Duplicates exist in candidates.",
    "inputOutput": "Input: candidates = [10,1,2,7,6,1,5], target = 8 -> Output: [[1,1,6],[1,2,5],[1,7],[2,6]]",
    "bruteForce": {
      "approach": "Generate all combinations with set deduplication.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Recursion and Backtracking",
      "approach": "Sort candidates. Backtrack: skip duplicate siblings at same recursion level if i > start && candidates[i] == candidates[i-1]. Recurse with i + 1. O(2^N) time, O(N) space.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(2^N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Recursive function calls",
      "Base conditions",
      "Backtracking",
      "Choose, explore, undo",
      "Recursion tree"
    ],
    "clue": "Combinations without reuse & unique -> Sort + Skip sibling duplicates",
    "javaCode": "class Solution {\n    public List<List<Integer>> combinationSum2(int[] candidates, int target) {\n        List<List<Integer>> res = new ArrayList<>();\n        Arrays.sort(candidates);\n        backtrack(res, new ArrayList<>(), candidates, target, 0);\n        return res;\n    }\n    private void backtrack(List<List<Integer>> res, List<Integer> temp, int[] cand, int remain, int start) {\n        if (remain == 0) { res.add(new ArrayList<>(temp)); return; }\n        for (int i = start; i < cand.length; i++) {\n            if (i > start && cand[i] == cand[i - 1]) continue;\n            if (cand[i] > remain) break;\n            temp.add(cand[i]);\n            backtrack(res, temp, cand, remain - cand[i], i + 1);\n            temp.remove(temp.size() - 1);\n        }\n    }\n}",
    "variations": [
      "Solve Combination Sum II in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 91,
    "title": "Maximum Depth of Binary Tree",
    "slug": "maximum-depth-of-binary-tree",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=maximum-depth-of-binary-tree",
    "description": "Given the root of a binary tree, return its maximum depth (number of nodes along longest path from root to leaf).",
    "inputOutput": "Input: root = [3,9,20,null,null,15,7] -> Output: 3",
    "bruteForce": {
      "approach": "BFS counting levels with queue. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "DFS Postorder: return 1 + Math.max(maxDepth(root.left), maxDepth(root.right)). O(N) time, O(H) recursion stack.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Tree depth / height -> DFS postorder max(left, right) + 1",
    "javaCode": "class Solution {\n    public int maxDepth(TreeNode root) {\n        if (root == null) return 0;\n        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n    }\n}",
    "variations": [
      "Solve Maximum Depth of Binary Tree in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 92,
    "title": "Invert Binary Tree",
    "slug": "invert-binary-tree",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=invert-binary-tree",
    "description": "Given the root of a binary tree, invert the tree (mirror left and right children) and return its root.",
    "inputOutput": "Input: root = [4,2,7,1,3,6,9] -> Output: [4,7,2,9,6,3,1]",
    "bruteForce": {
      "approach": "Iterative queue swapping nodes level by level.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "Recursive DFS: swap root.left and root.right, then recurse on both subtrees. O(N) time, O(H) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Mirror binary tree -> Swap left and right subtrees recursively",
    "javaCode": "class Solution {\n    public TreeNode invertTree(TreeNode root) {\n        if (root == null) return null;\n        TreeNode temp = root.left;\n        root.left = invertTree(root.right);\n        root.right = invertTree(temp);\n        return root;\n    }\n}",
    "variations": [
      "Solve Invert Binary Tree in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 93,
    "title": "Same Tree",
    "slug": "same-tree",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Infosys",
      "Wipro"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=same-tree",
    "description": "Given the roots of two binary trees p and q, return true if they are structurally identical and have the same node values.",
    "inputOutput": "Input: p = [1,2,3], q = [1,2,3] -> Output: true",
    "bruteForce": {
      "approach": "Level order comparison of both trees with null placeholders.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "DFS recursion: if both null, return true; if one null or values differ, return false; return isSameTree(p.left, q.left) && isSameTree(p.right, q.right). O(N) time, O(H) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Tree equality -> Recursive simultaneous DFS comparison",
    "javaCode": "class Solution {\n    public boolean isSameTree(TreeNode p, TreeNode q) {\n        if (p == null && q == null) return true;\n        if (p == null || q == null || p.val != q.val) return false;\n        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);\n    }\n}",
    "variations": [
      "Solve Same Tree in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 94,
    "title": "Diameter of Binary Tree",
    "slug": "diameter-of-binary-tree",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Google",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=diameter-of-binary-tree",
    "description": "Given root of binary tree, return length of diameter (length of longest path between any two nodes in tree).",
    "inputOutput": "Input: root = [1,2,3,4,5] -> Output: 3 (Path [4,2,1,3] or [5,2,1,3])",
    "bruteForce": {
      "approach": "Compute maxDepth(left) + maxDepth(right) for every node separately. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "Bottom-up DFS: helper returns height of subtree. Global max is updated with leftHeight + rightHeight at each node. O(N) time, O(H) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Longest path in tree -> Bottom-up height calculation updating global diameter",
    "javaCode": "class Solution {\n    private int maxDiameter = 0;\n    public int diameterOfBinaryTree(TreeNode root) {\n        height(root);\n        return maxDiameter;\n    }\n    private int height(TreeNode node) {\n        if (node == null) return 0;\n        int lh = height(node.left), rh = height(node.right);\n        maxDiameter = Math.max(maxDiameter, lh + rh);\n        return 1 + Math.max(lh, rh);\n    }\n}",
    "variations": [
      "Solve Diameter of Binary Tree in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 95,
    "title": "Balanced Binary Tree",
    "slug": "balanced-binary-tree",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Accenture",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=balanced-binary-tree",
    "description": "Determine if a binary tree is height-balanced (depth of the two subtrees of every node never differs by more than 1).",
    "inputOutput": "Input: root = [3,9,20,null,null,15,7] -> Output: true",
    "bruteForce": {
      "approach": "Call height() at every node. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "Bottom-up DFS: return -1 immediately if subtree is unbalanced. Otherwise return 1 + max(lh, rh). O(N) time, O(H) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Height-balanced tree check -> Bottom-up DFS returning -1 on violation",
    "javaCode": "class Solution {\n    public boolean isBalanced(TreeNode root) {\n        return checkHeight(root) != -1;\n    }\n    private int checkHeight(TreeNode node) {\n        if (node == null) return 0;\n        int lh = checkHeight(node.left);\n        if (lh == -1) return -1;\n        int rh = checkHeight(node.right);\n        if (rh == -1) return -1;\n        if (Math.abs(lh - rh) > 1) return -1;\n        return 1 + Math.max(lh, rh);\n    }\n}",
    "variations": [
      "Solve Balanced Binary Tree in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 96,
    "title": "Binary Tree Level Order Traversal",
    "slug": "binary-tree-level-order-traversal",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Freshworks",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=binary-tree-level-order-traversal",
    "description": "Given root of binary tree, return the level order traversal of its nodes' values (left to right, level by level).",
    "inputOutput": "Input: root = [3,9,20,null,null,15,7] -> Output: [[3],[9,20],[15,7]]",
    "bruteForce": {
      "approach": "DFS with level index parameter.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "BFS with Queue: loop while queue is not empty; get current level size = queue.size(); dequeue all nodes for this level and enqueue non-null children. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Level-by-level tree traversal -> BFS with Queue and level size capture",
    "javaCode": "class Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (root == null) return res;\n        Queue<TreeNode> q = new LinkedList<>();\n        q.offer(root);\n        while (!q.isEmpty()) {\n            int sz = q.size();\n            List<Integer> level = new ArrayList<>();\n            for (int i = 0; i < sz; i++) {\n                TreeNode cur = q.poll();\n                level.add(cur.val);\n                if (cur.left != null) q.offer(cur.left);\n                if (cur.right != null) q.offer(cur.right);\n            }\n            res.add(level);\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Binary Tree Level Order Traversal in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 97,
    "title": "Binary Tree Right Side View",
    "slug": "binary-tree-right-side-view",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=binary-tree-right-side-view",
    "description": "Given root of binary tree, return values of the nodes you can see ordered from top to bottom standing on right side.",
    "inputOutput": "Input: root = [1,2,3,null,5,null,4] -> Output: [1,3,4]",
    "bruteForce": {
      "approach": "BFS saving last node of each level.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "Reverse preorder DFS (Root, Right, Left): track current depth. If depth == result.size(), add node value (first node seen from right). O(N) time, O(H) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Visible side profile of tree -> Root-Right-Left DFS or BFS level tail",
    "javaCode": "class Solution {\n    public List<Integer> rightSideView(TreeNode root) {\n        List<Integer> res = new ArrayList<>();\n        dfs(root, res, 0);\n        return res;\n    }\n    private void dfs(TreeNode node, List<Integer> res, int depth) {\n        if (node == null) return;\n        if (depth == res.size()) res.add(node.val);\n        dfs(node.right, res, depth + 1);\n        dfs(node.left, res, depth + 1);\n    }\n}",
    "variations": [
      "Solve Binary Tree Right Side View in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 98,
    "title": "Lowest Common Ancestor of a Binary Tree",
    "slug": "lowest-common-ancestor-of-a-binary-tree",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=lowest-common-ancestor-of-a-binary-tree",
    "description": "Find lowest common ancestor (LCA) node of two given nodes p and q in a binary tree.",
    "inputOutput": "Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1 -> Output: 3",
    "bruteForce": {
      "approach": "Store root-to-node paths for p and q in lists, find last shared node. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "Postorder DFS: if root is null or root == p or root == q, return root. Recurse left and right. If both return non-null, root is LCA; otherwise return non-null child. O(N) time, O(H) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Lowest Common Ancestor -> Postorder DFS propagation",
    "javaCode": "class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        if (root == null || root == p || root == q) return root;\n        TreeNode left = lowestCommonAncestor(root.left, p, q);\n        TreeNode right = lowestCommonAncestor(root.right, p, q);\n        if (left != null && right != null) return root;\n        return (left != null) ? left : right;\n    }\n}",
    "variations": [
      "Solve Lowest Common Ancestor of a Binary Tree in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 99,
    "title": "Validate Binary Search Tree",
    "slug": "validate-binary-search-tree",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Facebook",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=validate-binary-search-tree",
    "description": "Given root of binary tree, determine if it is a valid binary search tree (BST).",
    "inputOutput": "Input: root = [2,1,3] -> Output: true; Input: root = [5,1,4,null,null,3,6] -> Output: false",
    "bruteForce": {
      "approach": "Only check left.val < root.val < right.val (misses ancestor bounds).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "Inorder traversal should be strictly increasing, OR DFS with (min, max) range boundaries using Long values to handle integer overflow. O(N) time, O(H) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Valid BST property -> DFS passing (min, max) valid interval",
    "javaCode": "class Solution {\n    public boolean isValidBST(TreeNode root) {\n        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);\n    }\n    private boolean validate(TreeNode node, long min, long max) {\n        if (node == null) return true;\n        if (node.val <= min || node.val >= max) return false;\n        return validate(node.left, min, node.val) && validate(node.right, node.val, max);\n    }\n}",
    "variations": [
      "Solve Validate Binary Search Tree in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 100,
    "title": "Binary Tree Maximum Path Sum",
    "slug": "binary-tree-maximum-path-sum",
    "patternId": 10,
    "patternName": "Binary Trees",
    "patternImportance": "Very High",
    "difficulty": "Hard",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Facebook"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=binary-tree-maximum-path-sum",
    "description": "A path in a binary tree is a sequence of nodes. Return maximum path sum of any non-empty path.",
    "inputOutput": "Input: root = [-10,9,20,null,null,15,7] -> Output: 42 (Path [15, 20, 7])",
    "bruteForce": {
      "approach": "Compute all paths between all node pairs. O(N^2).",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Binary Trees",
      "approach": "Bottom-up DFS: helper returns max gain from single branch (Math.max(0, dfs(child))). At current node, update globalMax = Math.max(globalMax, node.val + leftGain + rightGain). Return node.val + max(leftGain, rightGain). O(N) time, O(H) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "DFS",
      "BFS",
      "Preorder, inorder, postorder",
      "Recursive tree traversal",
      "Binary Search Tree properties"
    ],
    "clue": "Max path sum in tree -> Postorder DFS max gain from children",
    "javaCode": "class Solution {\n    private int maxSum = Integer.MIN_VALUE;\n    public int maxPathSum(TreeNode root) {\n        gain(root);\n        return maxSum;\n    }\n    private int gain(TreeNode node) {\n        if (node == null) return 0;\n        int left = Math.max(0, gain(node.left));\n        int right = Math.max(0, gain(node.right));\n        maxSum = Math.max(maxSum, node.val + left + right);\n        return node.val + Math.max(left, right);\n    }\n}",
    "variations": [
      "Solve Binary Tree Maximum Path Sum in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 101,
    "title": "Kth Largest Element in an Array",
    "slug": "kth-largest-element-in-an-array",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Microsoft",
      "Payoda",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=kth-largest-element-in-an-array",
    "description": "Given integer array nums and integer k, return the kth largest element in the array.",
    "inputOutput": "Input: nums = [3,2,1,5,6,4], k = 2 -> Output: 5",
    "bruteForce": {
      "approach": "Arrays.sort and pick n - k. O(N log N) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Min Heap of size k: add elements; when pq.size() > k, pq.poll(). Top is kth largest. O(N log K) time, O(K) space.",
      "timeComplexity": "O(N log K)",
      "spaceComplexity": "O(K)"
    },
    "timeComplexity": "O(N log K)",
    "spaceComplexity": "O(K)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "Top K elements -> Min Heap of size K",
    "javaCode": "class Solution {\n    public int findKthLargest(int[] nums, int k) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>();\n        for (int n : nums) {\n            pq.offer(n);\n            if (pq.size() > k) pq.poll();\n        }\n        return pq.peek();\n    }\n}",
    "variations": [
      "Solve Kth Largest Element in an Array in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 102,
    "title": "Last Stone Weight",
    "slug": "last-stone-weight",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Accenture",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=last-stone-weight",
    "description": "Smash heaviest two stones y and x (x <= y). If x != y, stone has weight y - x. Return weight of last stone, or 0.",
    "inputOutput": "Input: stones = [2,7,4,1,8,1] -> Output: 1",
    "bruteForce": {
      "approach": "Re-sort array after every smash. O(N^2 log N).",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Max Heap: insert all stones into PriorityQueue with reverse order. Poll two heaviest stones, smash, re-insert difference if > 0. O(N log N) time, O(N) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N log N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "Repeatedly extract max two values -> Max Heap (PriorityQueue Collections.reverseOrder)",
    "javaCode": "class Solution {\n    public int lastStoneWeight(int[] stones) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());\n        for (int s : stones) pq.offer(s);\n        while (pq.size() > 1) {\n            int y = pq.poll(), x = pq.poll();\n            if (y != x) pq.offer(y - x);\n        }\n        return pq.isEmpty() ? 0 : pq.peek();\n    }\n}",
    "variations": [
      "Solve Last Stone Weight in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 103,
    "title": "K Closest Points to Origin",
    "slug": "k-closest-points-to-origin",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Facebook",
      "Google",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=k-closest-points-to-origin",
    "description": "Given an array of points where points[i] = [xi, yi], return the k closest points to origin (0, 0).",
    "inputOutput": "Input: points = [[1,3],[-2,2]], k = 1 -> Output: [[-2,2]]",
    "bruteForce": {
      "approach": "Sort all points by distance. O(N log N) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Max Heap of size k: order by distance descending. If heap size > k, remove farthest point. O(N log K) time, O(K) space.",
      "timeComplexity": "O(N log K)",
      "spaceComplexity": "O(K)"
    },
    "timeComplexity": "O(N log K)",
    "spaceComplexity": "O(K)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "K closest items to metric -> Max Heap maintaining smallest K distances",
    "javaCode": "class Solution {\n    public int[][] kClosest(int[][] points, int k) {\n        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> (b[0]*b[0] + b[1]*b[1]) - (a[0]*a[0] + a[1]*a[1]));\n        for (int[] p : points) {\n            pq.offer(p);\n            if (pq.size() > k) pq.poll();\n        }\n        int[][] res = new int[k][2];\n        for (int i = 0; i < k; i++) res[i] = pq.poll();\n        return res;\n    }\n}",
    "variations": [
      "Solve K Closest Points to Origin in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 104,
    "title": "Top K Frequent Elements (PriorityQueue)",
    "slug": "top-k-frequent-elements-priorityqueue",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=top-k-frequent-elements-priorityqueue",
    "description": "Find top k frequent elements using min-heap priority queue.",
    "inputOutput": "Input: nums = [1,1,1,2,2,3], k = 2 -> Output: [1,2]",
    "bruteForce": {
      "approach": "Sort map entries by value. O(N log N) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "HashMap frequency count followed by Min-Heap of size k comparing map frequencies. O(N log K) time, O(N) space.",
      "timeComplexity": "O(N log K)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N log K)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "Top K frequent items -> Frequency Map + Min Heap size K",
    "javaCode": "class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int n : nums) map.put(n, map.getOrDefault(n, 0) + 1);\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.comparingInt(map::get));\n        for (int n : map.keySet()) {\n            pq.offer(n);\n            if (pq.size() > k) pq.poll();\n        }\n        int[] res = new int[k];\n        for (int i = 0; i < k; i++) res[i] = pq.poll();\n        return res;\n    }\n}",
    "variations": [
      "Solve Top K Frequent Elements (PriorityQueue) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 105,
    "title": "Find Median from Data Stream",
    "slug": "find-median-from-data-stream",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Hard",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=find-median-from-data-stream",
    "description": "Design a data structure that supports adding numbers and finding the median of all elements in O(log N) and O(1).",
    "inputOutput": "Input: addNum(1), addNum(2), findMedian() -> 1.5, addNum(3), findMedian() -> 2",
    "bruteForce": {
      "approach": "Sort array on each query. O(N log N) per query.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Two Heaps: Max-Heap for lower half, Min-Heap for upper half. Balance sizes so maxHeap.size() == minHeap.size() or maxHeap.size() == minHeap.size() + 1. O(log N) add, O(1) median.",
      "timeComplexity": "O(log N) add, O(1) find",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(log N) add, O(1) find",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "Continuous stream median -> Two Heaps (Max-Heap lower, Min-Heap upper)",
    "javaCode": "class MedianFinder {\n    private PriorityQueue<Integer> small = new PriorityQueue<>(Collections.reverseOrder());\n    private PriorityQueue<Integer> large = new PriorityQueue<>();\n    public void addNum(int num) {\n        small.offer(num);\n        large.offer(small.poll());\n        if (large.size() > small.size()) small.offer(large.poll());\n    }\n    public double findMedian() {\n        return small.size() > large.size() ? small.peek() : (small.peek() + large.peek()) / 2.0;\n    }\n}",
    "variations": [
      "Solve Find Median from Data Stream in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 106,
    "title": "Merge K Sorted Lists",
    "slug": "merge-k-sorted-lists",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Hard",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Facebook"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=merge-k-sorted-lists",
    "description": "Merge k sorted linked lists and return it as one sorted list.",
    "inputOutput": "Input: lists = [[1,4,5],[1,3,4],[2,6]] -> Output: [1,1,2,3,4,4,5,6]",
    "bruteForce": {
      "approach": "Iteratively merge lists one by one. O(K^2 * N) time.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Min Heap of size k: add heads of all k lists. Poll min node, append to result, and add next node from same list to heap. O(N log K) time, O(K) space.",
      "timeComplexity": "O(N log K)",
      "spaceComplexity": "O(K)"
    },
    "timeComplexity": "O(N log K)",
    "spaceComplexity": "O(K)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "Merge K sorted streams -> Min Heap maintaining heads of K lists",
    "javaCode": "class Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        if (lists == null || lists.length == 0) return null;\n        PriorityQueue<ListNode> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a.val));\n        for (ListNode node : lists) if (node != null) pq.offer(node);\n        ListNode dummy = new ListNode(0), cur = dummy;\n        while (!pq.isEmpty()) {\n            ListNode minNode = pq.poll();\n            cur.next = minNode;\n            cur = cur.next;\n            if (minNode.next != null) pq.offer(minNode.next);\n        }\n        return dummy.next;\n    }\n}",
    "variations": [
      "Solve Merge K Sorted Lists in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 107,
    "title": "Kth Smallest Element in a BST",
    "slug": "kth-smallest-element-in-a-bst",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Cognizant",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=kth-smallest-element-in-a-bst",
    "description": "Given root of a binary search tree and integer k, return the kth smallest value in the tree.",
    "inputOutput": "Input: root = [3,1,4,null,2], k = 1 -> Output: 1",
    "bruteForce": {
      "approach": "Collect all values, sort. O(N log N) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Inorder traversal of BST visits nodes in strictly ascending order. Stop and return when counter reaches k. O(H + K) time, O(H) space.",
      "timeComplexity": "O(H + K)",
      "spaceComplexity": "O(H)"
    },
    "timeComplexity": "O(H + K)",
    "spaceComplexity": "O(H)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "Kth element in BST -> Inorder traversal stops at Kth element",
    "javaCode": "class Solution {\n    private int count = 0, result = -1;\n    public int kthSmallest(TreeNode root, int k) {\n        inorder(root, k);\n        return result;\n    }\n    private void inorder(TreeNode node, int k) {\n        if (node == null || count >= k) return;\n        inorder(node.left, k);\n        if (++count == k) { result = node.val; return; }\n        inorder(node.right, k);\n    }\n}",
    "variations": [
      "Solve Kth Smallest Element in a BST in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 108,
    "title": "Sort Characters By Frequency",
    "slug": "sort-characters-by-frequency",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "TCS",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=sort-characters-by-frequency",
    "description": "Given a string s, sort it in decreasing order based on the frequency of the characters.",
    "inputOutput": "Input: s = \"tree\" -> Output: \"eert\" (or \"eetr\")",
    "bruteForce": {
      "approach": "Sort with custom comparator. O(N log N) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Frequency map + Max Heap (or bucket sort): poll characters from heap ordered by frequency, append char freq times. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "Sort items by occurrences -> Max Heap on frequency map",
    "javaCode": "class Solution {\n    public String frequencySort(String s) {\n        Map<Character, Integer> map = new HashMap<>();\n        for (char c : s.toCharArray()) map.put(c, map.getOrDefault(c, 0) + 1);\n        PriorityQueue<Character> pq = new PriorityQueue<>((a, b) -> map.get(b) - map.get(a));\n        pq.addAll(map.keySet());\n        StringBuilder sb = new StringBuilder();\n        while (!pq.isEmpty()) {\n            char c = pq.poll();\n            sb.append(String.valueOf(c).repeat(map.get(c)));\n        }\n        return sb.toString();\n    }\n}",
    "variations": [
      "Solve Sort Characters By Frequency in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 109,
    "title": "Task Scheduler",
    "slug": "task-scheduler",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Microsoft",
      "Amazon",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=task-scheduler",
    "description": "Given characters array tasks and cool-down period n between same tasks, return least units of CPU time required.",
    "inputOutput": "Input: tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 2 -> Output: 8",
    "bruteForce": {
      "approach": "Simulate round-robin scheduling. O(time * log 26).",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Greedy math formula: find max task frequency (maxFreq) and count how many tasks have that max frequency (maxCount). result = Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount). O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "Task scheduling with cooldown -> Greedy slot filling formula",
    "javaCode": "class Solution {\n    public int leastInterval(char[] tasks, int n) {\n        int[] count = new int[26];\n        int maxFreq = 0;\n        for (char t : tasks) {\n            count[t - 'A']++;\n            maxFreq = Math.max(maxFreq, count[t - 'A']);\n        }\n        int maxCount = 0;\n        for (int c : count) if (c == maxFreq) maxCount++;\n        return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);\n    }\n}",
    "variations": [
      "Solve Task Scheduler in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 110,
    "title": "Find K Pairs with Smallest Sums",
    "slug": "find-k-pairs-with-smallest-sums",
    "patternId": 11,
    "patternName": "Heap and Priority Queue",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=find-k-pairs-with-smallest-sums",
    "description": "Given two integer arrays nums1 and nums2 sorted in ascending order and integer k, return k pairs with smallest sums.",
    "inputOutput": "Input: nums1 = [1,7,11], nums2 = [2,4,6], k = 3 -> Output: [[1,2],[1,4],[1,6]]",
    "bruteForce": {
      "approach": "Generate all N1 * N2 pairs, sort. O(N1 * N2 log(N1 * N2)).",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Heap and Priority Queue",
      "approach": "Min Heap: initialize heap with pairs (nums1[i], nums2[0], 0) for i up to min(k, n1). When pair is polled, push next candidate from nums2 (nums1[i], nums2[j + 1], j + 1). O(K log K) time, O(K) space.",
      "timeComplexity": "O(K log K)",
      "spaceComplexity": "O(K)"
    },
    "timeComplexity": "O(K log K)",
    "spaceComplexity": "O(K)",
    "patternsToMaster": [
      "Min Heap",
      "Max Heap",
      "PriorityQueue",
      "Top K elements",
      "Two heaps"
    ],
    "clue": "K smallest pairs from sorted lists -> PriorityQueue frontier expansion",
    "javaCode": "class Solution {\n    public List<List<Integer>> kSmallestPairs(int[] nums1, int[] nums2, int k) {\n        List<List<Integer>> res = new ArrayList<>();\n        if (nums1.length == 0 || nums2.length == 0 || k == 0) return res;\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> nums1[a[0]] + nums2[a[1]]));\n        for (int i = 0; i < Math.min(nums1.length, k); i++) pq.offer(new int[]{i, 0});\n        while (k-- > 0 && !pq.isEmpty()) {\n            int[] cur = pq.poll();\n            res.add(Arrays.asList(nums1[cur[0]], nums2[cur[1]]));\n            if (cur[1] + 1 < nums2.length) pq.offer(new int[]{cur[0], cur[1] + 1});\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Find K Pairs with Smallest Sums in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 111,
    "title": "Number of Islands",
    "slug": "number-of-islands",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Zoho",
      "Payoda",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=number-of-islands",
    "description": "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.",
    "inputOutput": "Input: grid with '1's and '0's -> Output: 3",
    "bruteForce": {
      "approach": "Disjoint set union or BFS with visited matrix.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "DFS Connected Components: for each cell with '1', increment island count and trigger DFS to sink all connected land cells by setting grid[r][c] = '0'. O(M * N) time, O(M * N) space.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N)"
    },
    "timeComplexity": "O(M * N)",
    "spaceComplexity": "O(M * N)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Connected components in grid -> DFS land sinking (grid[r][c] = '0')",
    "javaCode": "class Solution {\n    public int numIslands(char[][] grid) {\n        int count = 0;\n        for (int r = 0; r < grid.length; r++) {\n            for (int c = 0; c < grid[0].length; c++) {\n                if (grid[r][c] == '1') {\n                    count++;\n                    dfs(grid, r, c);\n                }\n            }\n        }\n        return count;\n    }\n    private void dfs(char[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';\n        dfs(g, r + 1, c); dfs(g, r - 1, c); dfs(g, r, c + 1); dfs(g, r, c - 1);\n    }\n}",
    "variations": [
      "Solve Number of Islands in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 112,
    "title": "Flood Fill",
    "slug": "flood-fill",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Cognizant",
      "Wipro",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=flood-fill",
    "description": "Perform flood fill on image starting from (sr, sc) with color, changing original color to new color.",
    "inputOutput": "Input: image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2 -> Output: [[2,2,2],[2,2,0],[2,0,1]]",
    "bruteForce": {
      "approach": "BFS queue with visited set.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "DFS: check if starting pixel color != target color. Recurse in 4 directions updating matching pixels to new color. O(M * N) time, O(M * N) space.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N)"
    },
    "timeComplexity": "O(M * N)",
    "spaceComplexity": "O(M * N)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Flood fill / canvas fill -> 4-directional DFS replacement",
    "javaCode": "class Solution {\n    public int[][] floodFill(int[][] image, int sr, int sc, int color) {\n        if (image[sr][sc] != color) dfs(image, sr, sc, image[sr][sc], color);\n        return image;\n    }\n    private void dfs(int[][] img, int r, int c, int oldColor, int newColor) {\n        if (r < 0 || c < 0 || r >= img.length || c >= img[0].length || img[r][c] != oldColor) return;\n        img[r][c] = newColor;\n        dfs(img, r + 1, c, oldColor, newColor); dfs(img, r - 1, c, oldColor, newColor);\n        dfs(img, r, c + 1, oldColor, newColor); dfs(img, r, c - 1, oldColor, newColor);\n    }\n}",
    "variations": [
      "Solve Flood Fill in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 113,
    "title": "Clone Graph",
    "slug": "clone-graph",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Google",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=clone-graph",
    "description": "Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph.",
    "inputOutput": "Input: adjList = [[2,4],[1,3],[2,4],[1,3]] -> Output: Deep clone",
    "bruteForce": {
      "approach": "BFS cloning without cycle tracking (infinite loop).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "DFS with HashMap<Node, Node> to record cloned nodes. If node already in map, return clone; else create clone, put in map, and recursively clone neighbors. O(V + E) time, O(V) space.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V)"
    },
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Deep copy graph with cycles -> DFS + HashMap<Original, Clone>",
    "javaCode": "class Solution {\n    private Map<Node, Node> visited = new HashMap<>();\n    public Node cloneGraph(Node node) {\n        if (node == null) return null;\n        if (visited.containsKey(node)) return visited.get(node);\n        Node clone = new Node(node.val, new ArrayList<>());\n        visited.put(node, clone);\n        for (Node neighbor : node.neighbors) {\n            clone.neighbors.add(cloneGraph(neighbor));\n        }\n        return clone;\n    }\n}",
    "variations": [
      "Solve Clone Graph in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 114,
    "title": "Rotting Oranges",
    "slug": "rotting-oranges",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Accenture",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=rotting-oranges",
    "description": "Return minimum number of minutes until no fresh orange remains, or -1 if impossible.",
    "inputOutput": "Input: grid = [[2,1,1],[1,1,0],[0,1,1]] -> Output: 4",
    "bruteForce": {
      "approach": "Simulate minute-by-minute with new matrix copying. O((M*N)^2).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "Multi-source BFS: initialize queue with all rotten oranges (2). Count fresh oranges. Process level by level; each level represents 1 minute. When fresh == 0 return minutes. O(M * N) time, O(M * N) space.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N)"
    },
    "timeComplexity": "O(M * N)",
    "spaceComplexity": "O(M * N)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Simultaneous spreading / contagion -> Multi-source BFS with time levels",
    "javaCode": "class Solution {\n    public int orangesRotting(int[][] grid) {\n        Queue<int[]> q = new LinkedList<>();\n        int fresh = 0, minutes = 0;\n        for (int r = 0; r < grid.length; r++) {\n            for (int c = 0; c < grid[0].length; c++) {\n                if (grid[r][c] == 2) q.offer(new int[]{r, c});\n                else if (grid[r][c] == 1) fresh++;\n            }\n        }\n        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};\n        while (!q.isEmpty() && fresh > 0) {\n            int sz = q.size();\n            for (int i = 0; i < sz; i++) {\n                int[] cur = q.poll();\n                for (int[] d : dirs) {\n                    int nr = cur[0] + d[0], nc = cur[1] + d[1];\n                    if (nr >= 0 && nc >= 0 && nr < grid.length && nc < grid[0].length && grid[nr][nc] == 1) {\n                        grid[nr][nc] = 2; fresh--;\n                        q.offer(new int[]{nr, nc});\n                    }\n                }\n            }\n            minutes++;\n        }\n        return fresh == 0 ? minutes : -1;\n    }\n}",
    "variations": [
      "Solve Rotting Oranges in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 115,
    "title": "Course Schedule",
    "slug": "course-schedule",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=course-schedule",
    "description": "There are numCourses courses labeled 0 to numCourses - 1. Return true if you can finish all courses given prerequisite pairs.",
    "inputOutput": "Input: numCourses = 2, prerequisites = [[1,0]] -> Output: true; [[1,0],[0,1]] -> Output: false",
    "bruteForce": {
      "approach": "Exhaustive path checking. O(V!).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "Cycle detection in directed graph using Kahn's algorithm (BFS with indegree) or DFS 3-coloring (UNVISITED, VISITING, VISITED). If processed nodes count == numCourses, no cycle exists. O(V + E) time, O(V + E) space.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V + E)"
    },
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V + E)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Dependency ordering / cycle in directed graph -> Topological Sort (Kahn's BFS)",
    "javaCode": "class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());\n        int[] indegree = new int[numCourses];\n        for (int[] p : prerequisites) {\n            adj.get(p[1]).add(p[0]);\n            indegree[p[0]]++;\n        }\n        Queue<Integer> q = new LinkedList<>();\n        for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) q.offer(i);\n        int count = 0;\n        while (!q.isEmpty()) {\n            int cur = q.poll(); count++;\n            for (int next : adj.get(cur)) {\n                if (--indegree[next] == 0) q.offer(next);\n            }\n        }\n        return count == numCourses;\n    }\n}",
    "variations": [
      "Solve Course Schedule in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 116,
    "title": "Course Schedule II",
    "slug": "course-schedule-ii",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Freshworks",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=course-schedule-ii",
    "description": "Return the ordering of courses you should take to finish all courses. If impossible, return an empty array.",
    "inputOutput": "Input: numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]] -> Output: [0,2,1,3] (or [0,1,2,3])",
    "bruteForce": {
      "approach": "Brute force permutations checking prerequisites.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "Kahn's algorithm: append each zero-indegree course dequeued to result array order[idx++]. If idx == numCourses return order; else return empty int[0]. O(V + E) time, O(V + E) space.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V + E)"
    },
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V + E)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Valid execution sequence -> Topological sort recording dequeue order",
    "javaCode": "class Solution {\n    public int[] findOrder(int numCourses, int[][] prerequisites) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());\n        int[] indegree = new int[numCourses];\n        for (int[] p : prerequisites) {\n            adj.get(p[1]).add(p[0]);\n            indegree[p[0]]++;\n        }\n        Queue<Integer> q = new LinkedList<>();\n        for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) q.offer(i);\n        int[] order = new int[numCourses];\n        int idx = 0;\n        while (!q.isEmpty()) {\n            int cur = q.poll(); order[idx++] = cur;\n            for (int next : adj.get(cur)) if (--indegree[next] == 0) q.offer(next);\n        }\n        return idx == numCourses ? order : new int[0];\n    }\n}",
    "variations": [
      "Solve Course Schedule II in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 117,
    "title": "Number of Connected Components in an Undirected Graph",
    "slug": "number-of-connected-components-in-an-undirected-graph",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=number-of-connected-components-in-an-undirected-graph",
    "description": "Given n nodes and edges, return the number of connected components in the graph.",
    "inputOutput": "Input: n = 5, edges = [[0,1],[1,2],[3,4]] -> Output: 2",
    "bruteForce": {
      "approach": "Matrix multiplication / adjacency matrix reachability.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "Disjoint Set Union (Union-Find) with path compression and rank. Start with n components. Each successful union of edge (u, v) decrements component count. O(E * alpha(V)) time, O(V) space.",
      "timeComplexity": "O(E * alpha(V))",
      "spaceComplexity": "O(V)"
    },
    "timeComplexity": "O(E * alpha(V))",
    "spaceComplexity": "O(V)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Connected components count -> Disjoint Set Union (Union-Find)",
    "javaCode": "class Solution {\n    public int countComponents(int n, int[][] edges) {\n        int[] parent = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        int count = n;\n        for (int[] e : edges) {\n            int r1 = find(parent, e[0]), r2 = find(parent, e[1]);\n            if (r1 != r2) { parent[r1] = r2; count--; }\n        }\n        return count;\n    }\n    private int find(int[] p, int i) {\n        if (p[i] != i) p[i] = find(p, p[i]);\n        return p[i];\n    }\n}",
    "variations": [
      "Solve Number of Connected Components in an Undirected Graph in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 118,
    "title": "Pacific Atlantic Water Flow",
    "slug": "pacific-atlantic-water-flow",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=pacific-atlantic-water-flow",
    "description": "Return list of grid coordinates where water can flow to both Pacific (top/left) and Atlantic (bottom/right) oceans.",
    "inputOutput": "Input: heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]] -> Output: Coordinates reaching both",
    "bruteForce": {
      "approach": "Simulate flow from every cell individually. O((M*N)^2).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "Reverse flow from oceans: run DFS/BFS uphill from Pacific borders (pacific[r][c] = true) and Atlantic borders (atlantic[r][c] = true). Cells true in both reach both oceans. O(M * N) time, O(M * N) space.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N)"
    },
    "timeComplexity": "O(M * N)",
    "spaceComplexity": "O(M * N)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Bi-directional border reachability -> Reverse DFS flow from boundaries",
    "javaCode": "class Solution {\n    public List<List<Integer>> pacificAtlantic(int[][] heights) {\n        int m = heights.length, n = heights[0].length;\n        boolean[][] pac = new boolean[m][n], atl = new boolean[m][n];\n        for (int i = 0; i < m; i++) {\n            dfs(heights, pac, i, 0, heights[i][0]);\n            dfs(heights, atl, i, n - 1, heights[i][n - 1]);\n        }\n        for (int j = 0; j < n; j++) {\n            dfs(heights, pac, 0, j, heights[0][j]);\n            dfs(heights, atl, m - 1, j, heights[m - 1][j]);\n        }\n        List<List<Integer>> res = new ArrayList<>();\n        for (int r = 0; r < m; r++) {\n            for (int c = 0; c < n; c++) {\n                if (pac[r][c] && atl[r][c]) res.add(Arrays.asList(r, c));\n            }\n        }\n        return res;\n    }\n    private void dfs(int[][] h, boolean[][] vis, int r, int c, int prevH) {\n        if (r < 0 || c < 0 || r >= h.length || c >= h[0].length || vis[r][c] || h[r][c] < prevH) return;\n        vis[r][c] = true;\n        dfs(h, vis, r + 1, c, h[r][c]); dfs(h, vis, r - 1, c, h[r][c]);\n        dfs(h, vis, r, c + 1, h[r][c]); dfs(h, vis, r, c - 1, h[r][c]);\n    }\n}",
    "variations": [
      "Solve Pacific Atlantic Water Flow in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 119,
    "title": "Graph Valid Tree",
    "slug": "graph-valid-tree",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Google",
      "Amazon"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=graph-valid-tree",
    "description": "Given n nodes labeled 0 to n-1 and list of undirected edges, return true if edges make a valid tree.",
    "inputOutput": "Input: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]] -> Output: false (Cycle [1,2,3])",
    "bruteForce": {
      "approach": "Construct all paths.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "A valid tree must have exactly n - 1 edges and no cycles (fully connected). Use Union-Find: if find(u) == find(v), cycle detected. If edge count == n - 1 and no cycle, it is a valid tree. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Valid tree criteria -> edges == n - 1 && Union-Find cycle check",
    "javaCode": "class Solution {\n    public boolean validTree(int n, int[][] edges) {\n        if (edges.length != n - 1) return false;\n        int[] parent = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n        for (int[] e : edges) {\n            int p1 = find(parent, e[0]), p2 = find(parent, e[1]);\n            if (p1 == p2) return false;\n            parent[p1] = p2;\n        }\n        return true;\n    }\n    private int find(int[] p, int i) {\n        if (p[i] != i) p[i] = find(p, p[i]);\n        return p[i];\n    }\n}",
    "variations": [
      "Solve Graph Valid Tree in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 120,
    "title": "Word Ladder",
    "slug": "word-ladder",
    "patternId": 12,
    "patternName": "Graphs",
    "patternImportance": "High",
    "difficulty": "Hard",
    "tier": 2,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Facebook"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=word-ladder",
    "description": "Return number of words in shortest transformation sequence from beginWord to endWord using wordList.",
    "inputOutput": "Input: beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"] -> Output: 5",
    "bruteForce": {
      "approach": "DFS exploring all branches (stack overflow/TLE).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Graphs",
      "approach": "Shortest path in unweighted graph -> BFS: put wordList into HashSet. Start BFS from beginWord. For each word, try all 26 character variations. On match with endWord return level + 1. O(M^2 * N) time, O(M * N) space.",
      "timeComplexity": "O(M^2 * N)",
      "spaceComplexity": "O(M * N)"
    },
    "timeComplexity": "O(M^2 * N)",
    "spaceComplexity": "O(M * N)",
    "patternsToMaster": [
      "BFS",
      "DFS",
      "Graph representation",
      "Adjacency List",
      "Cycle detection",
      "Topological sorting",
      "Disjoint Set Union"
    ],
    "clue": "Shortest transformation path -> BFS level-order traversal with set removal",
    "javaCode": "class Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        Set<String> set = new HashSet<>(wordList);\n        if (!set.contains(endWord)) return 0;\n        Queue<String> q = new LinkedList<>();\n        q.offer(beginWord);\n        int level = 1;\n        while (!q.isEmpty()) {\n            int sz = q.size();\n            for (int k = 0; k < sz; k++) {\n                char[] ch = q.poll().toCharArray();\n                for (int i = 0; i < ch.length; i++) {\n                    char orig = ch[i];\n                    for (char c = 'a'; c <= 'z'; c++) {\n                        ch[i] = c;\n                        String next = new String(ch);\n                        if (next.equals(endWord)) return level + 1;\n                        if (set.remove(next)) q.offer(next);\n                    }\n                    ch[i] = orig;\n                }\n            }\n            level++;\n        }\n        return 0;\n    }\n}",
    "variations": [
      "Solve Word Ladder in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 121,
    "title": "Climbing Stairs",
    "slug": "climbing-stairs",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Easy",
    "tier": 3,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=climbing-stairs",
    "description": "You are climbing a staircase taking 1 or 2 steps each time. How many distinct ways can you climb to the top?",
    "inputOutput": "Input: n = 3 -> Output: 3 (1+1+1, 1+2, 2+1)",
    "bruteForce": {
      "approach": "Recursive climb(n) = climb(n-1) + climb(n-2). O(2^N) time.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "Fibonacci DP: ways(n) = ways(n-1) + ways(n-2). Maintain two variables for previous two steps. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Distinct step combinations -> 1D DP / Fibonacci recurrence",
    "javaCode": "class Solution {\n    public int climbStairs(int n) {\n        if (n <= 2) return n;\n        int prev2 = 1, prev1 = 2;\n        for (int i = 3; i <= n; i++) {\n            int cur = prev1 + prev2;\n            prev2 = prev1;\n            prev1 = cur;\n        }\n        return prev1;\n    }\n}",
    "variations": [
      "Solve Climbing Stairs in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 122,
    "title": "House Robber",
    "slug": "house-robber",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Zoho",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=house-robber",
    "description": "Determine the maximum amount of money you can rob tonight without alerting the police (cannot rob adjacent houses).",
    "inputOutput": "Input: nums = [1,2,3,1] -> Output: 4 (Rob house 1 and 3: 1 + 3 = 4)",
    "bruteForce": {
      "approach": "Recursive branching: rob or skip. O(2^N) time.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "1D DP with space optimization: rob = Math.max(rob1 + n, rob2). Maintain two variables representing previous bests. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Max sum with non-adjacent restriction -> DP rob = max(prev2 + n, prev1)",
    "javaCode": "class Solution {\n    public int rob(int[] nums) {\n        int rob1 = 0, rob2 = 0;\n        for (int n : nums) {\n            int newRob = Math.max(rob1 + n, rob2);\n            rob1 = rob2;\n            rob2 = newRob;\n        }\n        return rob2;\n    }\n}",
    "variations": [
      "Solve House Robber in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 123,
    "title": "House Robber II",
    "slug": "house-robber-ii",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=house-robber-ii",
    "description": "Houses are arranged in a circle (first house is neighbor of last house). Return max money without robbing adjacent houses.",
    "inputOutput": "Input: nums = [2,3,2] -> Output: 3 (Cannot rob house 0 and 2)",
    "bruteForce": {
      "approach": "Check all combinations.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "Solve two linear House Robber subproblems: 1) exclude first house nums[1..n-1]; 2) exclude last house nums[0..n-2]. Return max of both. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Circular non-adjacent optimization -> Max of two linear DP ranges",
    "javaCode": "class Solution {\n    public int rob(int[] nums) {\n        if (nums.length == 1) return nums[0];\n        return Math.max(robLinear(nums, 0, nums.length - 2), robLinear(nums, 1, nums.length - 1));\n    }\n    private int robLinear(int[] nums, int start, int end) {\n        int r1 = 0, r2 = 0;\n        for (int i = start; i <= end; i++) {\n            int cur = Math.max(r1 + nums[i], r2);\n            r1 = r2; r2 = cur;\n        }\n        return r2;\n    }\n}",
    "variations": [
      "Solve House Robber II in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 124,
    "title": "Coin Change",
    "slug": "coin-change",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=coin-change",
    "description": "Return the fewest number of coins that you need to make up that amount, or -1 if impossible.",
    "inputOutput": "Input: coins = [1,2,5], amount = 11 -> Output: 3 (5 + 5 + 1)",
    "bruteForce": {
      "approach": "Greedy picking largest fails (e.g. coins=[1,3,4,5], amount=7: greedy takes 5+1+1=3, optimal is 3+4=2).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "Bottom-up DP: dp[i] = min coins for amount i. Initialize dp array with amount + 1. For each coin, if i - coin >= 0, dp[i] = min(dp[i], dp[i - coin] + 1). O(amount * len(coins)) time, O(amount) space.",
      "timeComplexity": "O(amount * coins)",
      "spaceComplexity": "O(amount)"
    },
    "timeComplexity": "O(amount * coins)",
    "spaceComplexity": "O(amount)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Minimum coins for amount -> 1D Tabulation dp[i] = min(dp[i], dp[i - c] + 1)",
    "javaCode": "class Solution {\n    public int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int i = 1; i <= amount; i++) {\n            for (int c : coins) {\n                if (i - c >= 0) dp[i] = Math.min(dp[i], dp[i - c] + 1);\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n}",
    "variations": [
      "Solve Coin Change in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 125,
    "title": "Longest Increasing Subsequence",
    "slug": "longest-increasing-subsequence",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=longest-increasing-subsequence",
    "description": "Given integer array nums, return the length of the longest strictly increasing subsequence.",
    "inputOutput": "Input: nums = [10,9,2,5,3,7,101,18] -> Output: 4 ([2,3,7,101])",
    "bruteForce": {
      "approach": "Brute force all 2^N subsequences. O(2^N).",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "Binary Search + Tails array (Patience sorting): maintain tails array. For each num, binary search insertion position. If greater than all tails, append; else overwrite first tail >= num. O(N log N) time, O(N) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N log N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Longest Increasing Subsequence in O(N log N) -> Patience sorting with binary search",
    "javaCode": "class Solution {\n    public int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int i = 0, j = size;\n            while (i < j) {\n                int m = (i + j) / 2;\n                if (tails[m] < x) i = m + 1;\n                else j = m;\n            }\n            tails[i] = x;\n            if (i == size) size++;\n        }\n        return size;\n    }\n}",
    "variations": [
      "Solve Longest Increasing Subsequence in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 126,
    "title": "Longest Common Subsequence",
    "slug": "longest-common-subsequence",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=longest-common-subsequence",
    "description": "Given two strings text1 and text2, return length of their longest common subsequence.",
    "inputOutput": "Input: text1 = \"abcde\", text2 = \"ace\" -> Output: 3 (\"ace\")",
    "bruteForce": {
      "approach": "Recursive exponential search. O(2^(N+M)).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "2D DP table: if text1[i] == text2[j], dp[i][j] = 1 + dp[i-1][j-1]; else dp[i][j] = max(dp[i-1][j], dp[i][j-1]). O(M * N) time, O(M * N) space.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N)"
    },
    "timeComplexity": "O(M * N)",
    "spaceComplexity": "O(M * N)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Common subsequence -> 2D Grid DP comparing characters",
    "javaCode": "class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        int m = text1.length(), n = text2.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (text1.charAt(i - 1) == text2.charAt(j - 1)) dp[i][j] = 1 + dp[i - 1][j - 1];\n                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n        return dp[m][n];\n    }\n}",
    "variations": [
      "Solve Longest Common Subsequence in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 127,
    "title": "Word Break",
    "slug": "word-break",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Google",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=word-break",
    "description": "Given string s and dictionary of strings wordDict, return true if s can be segmented into space-separated dictionary words.",
    "inputOutput": "Input: s = \"leetcode\", wordDict = [\"leet\",\"code\"] -> Output: true",
    "bruteForce": {
      "approach": "Recursive prefix matching. O(2^N) time.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "1D DP: boolean dp[i] is true if s[0..i] can be segmented. For each i, for each word, if dp[i - len] is true and substring matches word, dp[i] = true. O(N * M * K) time, O(N) space.",
      "timeComplexity": "O(N * M * K)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N * M * K)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "String segmentation into dictionary words -> 1D Boolean DP checking suffix match",
    "javaCode": "class Solution {\n    public boolean wordBreak(String s, List<String> wordDict) {\n        boolean[] dp = new boolean[s.length() + 1];\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++) {\n            for (String w : wordDict) {\n                if (i >= w.length() && dp[i - w.length()] && s.startsWith(w, i - w.length())) {\n                    dp[i] = true;\n                    break;\n                }\n            }\n        }\n        return dp[s.length()];\n    }\n}",
    "variations": [
      "Solve Word Break in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 128,
    "title": "Unique Paths",
    "slug": "unique-paths",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=unique-paths",
    "description": "A robot is on an m x n grid. Can only move down or right. Return number of unique paths to bottom-right corner.",
    "inputOutput": "Input: m = 3, n = 7 -> Output: 28",
    "bruteForce": {
      "approach": "DFS exploring all branches. O(2^(M+N)).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "Combinatorics formula (m+n-2) C (m-1), or DP: dp[r][c] = dp[r-1][c] + dp[r][c-1]. Space can be optimized to 1D row array. O(M * N) time, O(N) space.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(M * N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Grid traversal to corner -> dp[j] += dp[j - 1] (Down + Right)",
    "javaCode": "class Solution {\n    public int uniquePaths(int m, int n) {\n        int[] row = new int[n];\n        Arrays.fill(row, 1);\n        for (int i = 1; i < m; i++) {\n            for (int j = 1; j < n; j++) {\n                row[j] += row[j - 1];\n            }\n        }\n        return row[n - 1];\n    }\n}",
    "variations": [
      "Solve Unique Paths in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 129,
    "title": "Partition Equal Subset Sum",
    "slug": "partition-equal-subset-sum",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Facebook",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=partition-equal-subset-sum",
    "description": "Given integer array nums, return true if you can partition array into two subsets with equal sums.",
    "inputOutput": "Input: nums = [1,5,11,5] -> Output: true (Subset [1, 5, 5] and [11])",
    "bruteForce": {
      "approach": "Recursively check all subset sums. O(2^N).",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "0/1 Knapsack: total sum must be even; target = total / 2. dp[j] indicates if subset sum j is possible. Iterate numbers and update dp from target down to num. O(N * target) time, O(target) space.",
      "timeComplexity": "O(N * target)",
      "spaceComplexity": "O(target)"
    },
    "timeComplexity": "O(N * target)",
    "spaceComplexity": "O(target)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Equal partition sum -> 0/1 Knapsack with target = sum / 2",
    "javaCode": "class Solution {\n    public boolean canPartition(int[] nums) {\n        int sum = 0;\n        for (int n : nums) sum += n;\n        if (sum % 2 != 0) return false;\n        int target = sum / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int n : nums) {\n            for (int j = target; j >= n; j--) {\n                dp[j] = dp[j] || dp[j - n];\n            }\n        }\n        return dp[target];\n    }\n}",
    "variations": [
      "Solve Partition Equal Subset Sum in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 130,
    "title": "Edit Distance",
    "slug": "edit-distance",
    "patternId": 13,
    "patternName": "Dynamic Programming",
    "patternImportance": "Very High for product-based interviews",
    "difficulty": "Hard",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=edit-distance",
    "description": "Return minimum number of operations (insert, delete, replace) required to convert word1 to word2.",
    "inputOutput": "Input: word1 = \"horse\", word2 = \"ros\" -> Output: 3 (replace 'h'->'r', remove 'r', remove 'e')",
    "bruteForce": {
      "approach": "Recursive search with 3 branches at each mismatch. O(3^(M+N)).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Dynamic Programming",
      "approach": "2D DP: if word1[i-1] == word2[j-1], dp[i][j] = dp[i-1][j-1]; else dp[i][j] = 1 + min(insert: dp[i][j-1], delete: dp[i-1][j], replace: dp[i-1][j-1]). O(M * N) time, O(M * N) space.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N)"
    },
    "timeComplexity": "O(M * N)",
    "spaceComplexity": "O(M * N)",
    "patternsToMaster": [
      "Memoization",
      "Tabulation",
      "1D DP",
      "2D DP",
      "Knapsack",
      "Subsequence DP"
    ],
    "clue": "Levenshtein distance -> 2D DP minimum of insert, delete, replace",
    "javaCode": "class Solution {\n    public int minDistance(String word1, String word2) {\n        int m = word1.length(), n = word2.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++) {\n            for (int j = 1; j <= n; j++) {\n                if (word1.charAt(i - 1) == word2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];\n                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n            }\n        }\n        return dp[m][n];\n    }\n}",
    "variations": [
      "Solve Edit Distance in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 131,
    "title": "Maximum Subarray (Greedy)",
    "slug": "maximum-subarray-greedy",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "Google",
      "TCS",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=maximum-subarray-greedy",
    "description": "Find contiguous subarray with maximum sum using greedy prefix reset.",
    "inputOutput": "Input: nums = [-2,1,-3,4,-1,2,1,-5,4] -> Output: 6",
    "bruteForce": {
      "approach": "Nested loops checking all subarrays. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Greedy Kadane's: maintain running sum. If running sum becomes negative, greedily discard it (reset to 0) because a negative prefix can never contribute to a maximum future subarray. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Contiguous subarray sum -> Greedily drop negative accumulated prefixes",
    "javaCode": "class Solution {\n    public int maxSubArray(int[] nums) {\n        int max = nums[0], cur = 0;\n        for (int n : nums) {\n            cur += n;\n            max = Math.max(max, cur);\n            if (cur < 0) cur = 0;\n        }\n        return max;\n    }\n}",
    "variations": [
      "Solve Maximum Subarray (Greedy) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 132,
    "title": "Jump Game",
    "slug": "jump-game",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Payoda",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=jump-game",
    "description": "Given integer array nums where nums[i] is max jump length from i, return true if you can reach the last index.",
    "inputOutput": "Input: nums = [2,3,1,1,4] -> Output: true; Input: [3,2,1,0,4] -> Output: false",
    "bruteForce": {
      "approach": "Backtracking / BFS. O(2^N) time.",
      "timeComplexity": "O(2^N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Greedy reach tracking: track maxReachable index. For each i, if i > maxReachable return false. Update maxReachable = max(maxReachable, i + nums[i]). If maxReachable >= n - 1 return true. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Reachability game -> Greedily maintain maximum reachable index frontier",
    "javaCode": "class Solution {\n    public boolean canJump(int[] nums) {\n        int maxReach = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (i > maxReach) return false;\n            maxReach = Math.max(maxReach, i + nums[i]);\n        }\n        return true;\n    }\n}",
    "variations": [
      "Solve Jump Game in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 133,
    "title": "Jump Game II",
    "slug": "jump-game-ii",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=jump-game-ii",
    "description": "Return the minimum number of jumps to reach the last index starting at index 0.",
    "inputOutput": "Input: nums = [2,3,1,1,4] -> Output: 2 (Jump 1 step from 0 to 1, then 3 steps to last)",
    "bruteForce": {
      "approach": "BFS over jump ranges. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Greedy interval window: maintain currentJumpEnd and farthest. When i reaches currentJumpEnd, must make another jump (jumps++) and set currentJumpEnd = farthest. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Minimum jumps to end -> Greedy BFS window update (curEnd = farthest)",
    "javaCode": "class Solution {\n    public int jump(int[] nums) {\n        int jumps = 0, curEnd = 0, farthest = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            farthest = Math.max(farthest, i + nums[i]);\n            if (i == curEnd) {\n                jumps++;\n                curEnd = farthest;\n            }\n        }\n        return jumps;\n    }\n}",
    "variations": [
      "Solve Jump Game II in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 134,
    "title": "Gas Station",
    "slug": "gas-station",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=gas-station",
    "description": "There are n gas stations along a circular route. Return starting gas station index if you can travel around circuit once.",
    "inputOutput": "Input: gas = [1,2,3,4,5], cost = [3,4,5,1,2] -> Output: 3",
    "bruteForce": {
      "approach": "Simulate trip starting from every station. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Greedy single pass: if total gas < total cost, return -1. Running tank = gas[i] - cost[i]. If running tank < 0, none of stations from start to i can be valid starting points; reset tank = 0 and candidate = i + 1. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Circular circuit deficit -> Total balance check + reset candidate on negative tank",
    "javaCode": "class Solution {\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < gas.length; i++) {\n            int diff = gas[i] - cost[i];\n            total += diff;\n            tank += diff;\n            if (tank < 0) {\n                start = i + 1;\n                tank = 0;\n            }\n        }\n        return total >= 0 ? start : -1;\n    }\n}",
    "variations": [
      "Solve Gas Station in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 135,
    "title": "Merge Intervals",
    "slug": "merge-intervals",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": true,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "TCS",
      "Accenture",
      "Zoho"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=merge-intervals",
    "description": "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals.",
    "inputOutput": "Input: intervals = [[1,3],[2,6],[8,10],[15,18]] -> Output: [[1,6],[8,10],[15,18]]",
    "bruteForce": {
      "approach": "Pairwise interval merging graph.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Sort intervals by start time. Iterate: if current interval overlaps with last merged interval (start <= last.end), merge by updating last.end = max(last.end, end); else add current interval. O(N log N) time, O(N) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N log N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Overlapping intervals -> Sort by start time, merge if next.start <= prev.end",
    "javaCode": "class Solution {\n    public int[][] merge(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));\n        List<int[]> res = new ArrayList<>();\n        for (int[] inv : intervals) {\n            if (res.isEmpty() || res.get(res.size() - 1)[1] < inv[0]) {\n                res.add(inv);\n            } else {\n                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], inv[1]);\n            }\n        }\n        return res.toArray(new int[res.size()][]);\n    }\n}",
    "variations": [
      "Solve Merge Intervals in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 136,
    "title": "Insert Interval",
    "slug": "insert-interval",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Google",
      "Facebook",
      "Amazon",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=insert-interval",
    "description": "Insert newInterval into sorted non-overlapping intervals and merge if necessary.",
    "inputOutput": "Input: intervals = [[1,3],[6,9]], newInterval = [2,5] -> Output: [[1,5],[6,9]]",
    "bruteForce": {
      "approach": "Append and re-sort using Merge Intervals. O(N log N) time.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Three-stage linear pass: 1) Add all intervals ending before newInterval starts. 2) Merge all overlapping intervals into newInterval by expanding bounds. 3) Add all remaining intervals. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Interval insertion -> 3 phases: before, overlap merge, after",
    "javaCode": "class Solution {\n    public int[][] insert(int[][] intervals, int[] newInterval) {\n        List<int[]> res = new ArrayList<>();\n        int i = 0, n = intervals.length;\n        while (i < n && intervals[i][1] < newInterval[0]) res.add(intervals[i++]);\n        while (i < n && intervals[i][0] <= newInterval[1]) {\n            newInterval[0] = Math.min(newInterval[0], intervals[i][0]);\n            newInterval[1] = Math.max(newInterval[1], intervals[i][1]);\n            i++;\n        }\n        res.add(newInterval);\n        while (i < n) res.add(intervals[i++]);\n        return res.toArray(new int[res.size()][]);\n    }\n}",
    "variations": [
      "Solve Insert Interval in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 137,
    "title": "Non-overlapping Intervals",
    "slug": "non-overlapping-intervals",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Microsoft",
      "Amazon",
      "Freshworks"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=non-overlapping-intervals",
    "description": "Given array of intervals, return minimum number of intervals to remove to make the rest non-overlapping.",
    "inputOutput": "Input: intervals = [[1,2],[2,3],[3,4],[1,3]] -> Output: 1 (Remove [1,3])",
    "bruteForce": {
      "approach": "Try removing all subsets of intervals.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Greedy interval scheduling: sort by end time. Keep interval with earliest end time (leaves max room for future intervals). If next interval starts before current ends, increment removals; else update current end. O(N log N) time, O(1) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Minimize removals -> Sort by end time, greedily pick earliest finishing",
    "javaCode": "class Solution {\n    public int eraseOverlapIntervals(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));\n        int count = 0, end = intervals[0][1];\n        for (int i = 1; i < intervals.length; i++) {\n            if (intervals[i][0] < end) count++;\n            else end = intervals[i][1];\n        }\n        return count;\n    }\n}",
    "variations": [
      "Solve Non-overlapping Intervals in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 138,
    "title": "Meeting Rooms",
    "slug": "meeting-rooms",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Easy",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Cognizant",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=meeting-rooms",
    "description": "Given array of meeting time intervals [start, end], determine if a person could attend all meetings.",
    "inputOutput": "Input: intervals = [[0,30],[5,10],[15,20]] -> Output: false; [[7,10],[2,4]] -> Output: true",
    "bruteForce": {
      "approach": "Compare all pairs for overlap. O(N^2) time.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Sort intervals by start time. Check if intervals[i][0] < intervals[i - 1][1] for any adjacent pair. If so, conflict exists. O(N log N) time, O(1) space.",
      "timeComplexity": "O(N log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Conflict detection -> Sort by start time, check adjacent overlaps",
    "javaCode": "class Solution {\n    public boolean canAttendMeetings(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));\n        for (int i = 1; i < intervals.length; i++) {\n            if (intervals[i][0] < intervals[i - 1][1]) return false;\n        }\n        return true;\n    }\n}",
    "variations": [
      "Solve Meeting Rooms in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 139,
    "title": "Meeting Rooms II",
    "slug": "meeting-rooms-ii",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Facebook",
      "Microsoft",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=meeting-rooms-ii",
    "description": "Return minimum number of conference rooms required to hold all meetings.",
    "inputOutput": "Input: intervals = [[0,30],[5,10],[15,20]] -> Output: 2",
    "bruteForce": {
      "approach": "Check concurrent meetings at every minute.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Chronological timeline: separate start times and end times into two arrays and sort both. Traverse starts: if start[s] < end[e], need new room (rooms++); else existing room freed (e++). O(N log N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Max concurrent overlapping intervals -> Separate and sort starts and ends",
    "javaCode": "class Solution {\n    public int minMeetingRooms(int[][] intervals) {\n        int n = intervals.length;\n        int[] start = new int[n], end = new int[n];\n        for (int i = 0; i < n; i++) {\n            start[i] = intervals[i][0]; end[i] = intervals[i][1];\n        }\n        Arrays.sort(start); Arrays.sort(end);\n        int rooms = 0, e = 0;\n        for (int s = 0; s < n; s++) {\n            if (start[s] < end[e]) rooms++;\n            else e++;\n        }\n        return rooms;\n    }\n}",
    "variations": [
      "Solve Meeting Rooms II in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 140,
    "title": "Partition Labels",
    "slug": "partition-labels",
    "patternId": 14,
    "patternName": "Greedy and Intervals",
    "patternImportance": "High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "TCS",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=partition-labels",
    "description": "Partition string s into as many parts as possible so that each letter appears in at most one part. Return partition sizes.",
    "inputOutput": "Input: s = \"ababcbacadefegdehijhklij\" -> Output: [9,7,8]",
    "bruteForce": {
      "approach": "Nested search for last occurrences of every character.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Greedy and Intervals",
      "approach": "Greedy: record last occurrence index of each character in int[26]. Traverse s; maintain boundary = max(boundary, last[c]). When current index == boundary, a valid partition boundary is reached. O(N) time, O(1) auxiliary space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "Greedy selection",
      "Sorting intervals",
      "Overlapping intervals",
      "Activity selection",
      "Local and global optimization"
    ],
    "clue": "Partition into disjoint letter segments -> Last seen index extension",
    "javaCode": "class Solution {\n    public List<Integer> partitionLabels(String s) {\n        int[] last = new int[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        List<Integer> res = new ArrayList<>();\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            end = Math.max(end, last[s.charAt(i) - 'a']);\n            if (i == end) {\n                res.add(end - start + 1);\n                start = i + 1;\n            }\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Partition Labels in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 141,
    "title": "Single Number",
    "slug": "single-number",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Easy",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "TCS",
      "Accenture",
      "Cognizant"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=single-number",
    "description": "Given non-empty array of integers nums, every element appears twice except for one. Find that single one in O(N) and O(1) space.",
    "inputOutput": "Input: nums = [4,1,2,1,2] -> Output: 4",
    "bruteForce": {
      "approach": "HashSet adding/removing elements. O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "XOR bit manipulation: a ^ a = 0 and a ^ 0 = a. XORing all elements cancels duplicate pairs, leaving the single unique number. O(N) time, O(1) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Unique element among duplicate pairs -> XOR reduction (a ^ a = 0)",
    "javaCode": "class Solution {\n    public int singleNumber(int[] nums) {\n        int res = 0;\n        for (int n : nums) res ^= n;\n        return res;\n    }\n}",
    "variations": [
      "Solve Single Number in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 142,
    "title": "Number of 1 Bits",
    "slug": "number-of-1-bits",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Easy",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Microsoft",
      "Amazon",
      "Apple",
      "Wipro",
      "Infosys"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=number-of-1-bits",
    "description": "Given a positive integer n, write a function that returns the number of set bits it has (Hamming weight).",
    "inputOutput": "Input: n = 11 (binary 0000...1011) -> Output: 3",
    "bruteForce": {
      "approach": "Loop 32 times testing (n >> i) & 1.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Brian Kernighan's Algorithm: n & (n - 1) always clears the lowest set bit. Repeat until n == 0. Number of iterations equals number of set bits. O(number of 1s) time, O(1) space.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Count set bits -> Brian Kernighan's trick: n &= (n - 1)",
    "javaCode": "public class Solution {\n    public int hammingWeight(int n) {\n        int count = 0;\n        while (n != 0) {\n            n &= (n - 1);\n            count++;\n        }\n        return count;\n    }\n}",
    "variations": [
      "Solve Number of 1 Bits in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 143,
    "title": "Counting Bits",
    "slug": "counting-bits",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Easy",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Google",
      "Amazon",
      "Facebook",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=counting-bits",
    "description": "Given integer n, return array ans of length n + 1 where ans[i] is number of 1's in binary representation of i.",
    "inputOutput": "Input: n = 5 -> Output: [0,1,1,2,1,2]",
    "bruteForce": {
      "approach": "Call Integer.bitCount(i) for each 0..n. O(N * 32).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Bit DP: ans[i] = ans[i >> 1] + (i & 1). The number of set bits in i is bits in (i / 2) plus lowest bit. O(N) time, O(N) space.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Bit count array -> Bit DP ans[i] = ans[i >> 1] + (i & 1)",
    "javaCode": "class Solution {\n    public int[] countBits(int n) {\n        int[] ans = new int[n + 1];\n        for (int i = 1; i <= n; i++) {\n            ans[i] = ans[i >> 1] + (i & 1);\n        }\n        return ans;\n    }\n}",
    "variations": [
      "Solve Counting Bits in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 144,
    "title": "Reverse Bits",
    "slug": "reverse-bits",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Easy",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Apple",
      "Microsoft",
      "Amazon",
      "Deloitte"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=reverse-bits",
    "description": "Reverse bits of a given 32 bits unsigned integer.",
    "inputOutput": "Input: n = 00000010100101000001111010011100 -> Output: 964176192",
    "bruteForce": {
      "approach": "Convert to string, reverse, parse.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Bit manipulation: iterate 32 times; left-shift result by 1; extract lowest bit (n & 1) and OR into result; right-shift n by 1. O(1) time, O(1) space.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Reverse binary digits -> 32-bit shift accumulator (res << 1 | (n & 1))",
    "javaCode": "public class Solution {\n    public int reverseBits(int n) {\n        int res = 0;\n        for (int i = 0; i < 32; i++) {\n            res = (res << 1) | (n & 1);\n            n >>>= 1;\n        }\n        return res;\n    }\n}",
    "variations": [
      "Solve Reverse Bits in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 145,
    "title": "Sum of Two Integers",
    "slug": "sum-of-two-integers",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Microsoft",
      "Amazon"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=sum-of-two-integers",
    "description": "Given two integers a and b, return the sum of the two integers without using the operators + and -.",
    "inputOutput": "Input: a = 2, b = 3 -> Output: 5; a = 1, b = 2 -> Output: 3",
    "bruteForce": {
      "approach": "Increment / decrement loops.",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Bitwise Half Adder: sum without carry = a ^ b; carry = (a & b) << 1. Repeat until carry == 0. O(1) time (max 32 steps), O(1) space.",
      "timeComplexity": "O(1)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Addition without + operator -> XOR for sum, AND << 1 for carry",
    "javaCode": "class Solution {\n    public int getSum(int a, int b) {\n        while (b != 0) {\n            int carry = (a & b) << 1;\n            a = a ^ b;\n            b = carry;\n        }\n        return a;\n    }\n}",
    "variations": [
      "Solve Sum of Two Integers in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 146,
    "title": "Implement Trie (Prefix Tree)",
    "slug": "implement-trie-prefix-tree",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Zoho",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=implement-trie-prefix-tree",
    "description": "Implement a trie with insert, search, and startsWith methods.",
    "inputOutput": "Input: [\"Trie\",\"insert\",\"search\",\"startsWith\"] -> All operations O(L)",
    "bruteForce": {
      "approach": "HashSet of strings (search is O(1), but startsWith requires full scanning).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Trie tree node: each node contains TrieNode[26] children and boolean isEnd. Insert and search traverse character by character in O(word length) time and space.",
      "timeComplexity": "O(L)",
      "spaceComplexity": "O(Total Chars)"
    },
    "timeComplexity": "O(L)",
    "spaceComplexity": "O(Total Chars)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Prefix lookup and autocompletion -> Trie (Prefix Tree) node structure",
    "javaCode": "class Trie {\n    private class Node {\n        Node[] children = new Node[26];\n        boolean isEnd = false;\n    }\n    private Node root = new Node();\n    public void insert(String word) {\n        Node cur = root;\n        for (char c : word.toCharArray()) {\n            if (cur.children[c - 'a'] == null) cur.children[c - 'a'] = new Node();\n            cur = cur.children[c - 'a'];\n        }\n        cur.isEnd = true;\n    }\n    public boolean search(String word) {\n        Node cur = find(word);\n        return cur != null && cur.isEnd;\n    }\n    public boolean startsWith(String prefix) {\n        return find(prefix) != null;\n    }\n    private Node find(String s) {\n        Node cur = root;\n        for (char c : s.toCharArray()) {\n            if (cur.children[c - 'a'] == null) return null;\n            cur = cur.children[c - 'a'];\n        }\n        return cur;\n    }\n}",
    "variations": [
      "Solve Implement Trie (Prefix Tree) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 147,
    "title": "Word Search II",
    "slug": "word-search-ii",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Hard",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Google",
      "Microsoft"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=word-search-ii",
    "description": "Given an m x n board of characters and list of strings words, return all words on the board.",
    "inputOutput": "Input: board = [[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]], words = [\"oath\",\"pea\",\"eat\",\"rain\"] -> Output: [\"eat\",\"oath\"]",
    "bruteForce": {
      "approach": "Run Word Search I for every word individually. O(Words * M * N * 4^L).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Trie + Backtracking: insert all words into a Trie. DFS on grid following valid Trie branches simultaneously. Prune leaf words from Trie upon discovery to prevent duplicates. O(M * N * 4^L) time.",
      "timeComplexity": "O(M * N * 4^L)",
      "spaceComplexity": "O(Total Chars in words)"
    },
    "timeComplexity": "O(M * N * 4^L)",
    "spaceComplexity": "O(Total Chars in words)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Grid word search for dictionary -> Trie prefix tree + Grid DFS",
    "javaCode": "class Solution {\n    private class TrieNode { TrieNode[] next = new TrieNode[26]; String word; }\n    public List<String> findWords(char[][] board, String[] words) {\n        TrieNode root = new TrieNode();\n        for (String w : words) {\n            TrieNode p = root;\n            for (char c : w.toCharArray()) {\n                if (p.next[c - 'a'] == null) p.next[c - 'a'] = new TrieNode();\n                p = p.next[c - 'a'];\n            }\n            p.word = w;\n        }\n        List<String> res = new ArrayList<>();\n        for (int r = 0; r < board.length; r++) {\n            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, res);\n        }\n        return res;\n    }\n    private void dfs(char[][] b, int r, int c, TrieNode p, List<String> res) {\n        char ch = b[r][c];\n        if (ch == '#' || p.next[ch - 'a'] == null) return;\n        p = p.next[ch - 'a'];\n        if (p.word != null) { res.add(p.word); p.word = null; }\n        b[r][c] = '#';\n        if (r > 0) dfs(b, r - 1, c, p, res);\n        if (c > 0) dfs(b, r, c - 1, p, res);\n        if (r < b.length - 1) dfs(b, r + 1, c, p, res);\n        if (c < b[0].length - 1) dfs(b, r, c + 1, p, res);\n        b[r][c] = ch;\n    }\n}",
    "variations": [
      "Solve Word Search II in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 148,
    "title": "Pow(x, n)",
    "slug": "pow-x-n",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Facebook",
      "Amazon",
      "Google",
      "TCS"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=pow-x-n",
    "description": "Implement pow(x, n), which calculates x raised to the power n (i.e., x^n).",
    "inputOutput": "Input: x = 2.00000, n = 10 -> Output: 1024.00000",
    "bruteForce": {
      "approach": "Multiply x n times. O(N) time (TLE for large n).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Binary Exponentiation: if n is even, x^n = (x^2)^(n/2). If n is odd, x^n = x * x^(n-1). Handle n < 0 by x = 1/x and n = -n (use long to avoid overflow on Integer.MIN_VALUE). O(log N) time, O(1) space.",
      "timeComplexity": "O(log N)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Fast power calculation -> Binary exponentiation halving power",
    "javaCode": "class Solution {\n    public double myPow(double x, int n) {\n        long N = n;\n        if (N < 0) { x = 1 / x; N = -N; }\n        double ans = 1, currentProduct = x;\n        for (long i = N; i > 0; i /= 2) {\n            if (i % 2 == 1) ans = ans * currentProduct;\n            currentProduct = currentProduct * currentProduct;\n        }\n        return ans;\n    }\n}",
    "variations": [
      "Solve Pow(x, n) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 149,
    "title": "Sqrt(x)",
    "slug": "sqrt-x",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Easy",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Apple",
      "Amazon",
      "Microsoft",
      "Accenture"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=sqrt-x",
    "description": "Given a non-negative integer x, return the square root of x rounded down to the nearest integer without built-in exponents.",
    "inputOutput": "Input: x = 4 -> Output: 2; Input: x = 8 -> Output: 2",
    "bruteForce": {
      "approach": "Linear search checking i * i <= x. O(sqrt(x)).",
      "timeComplexity": "O(N)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Binary Search on integer range [1, x]: mid = l + (r - l) / 2. If mid <= x / mid, answer is at least mid (l = mid + 1, ans = mid); else r = mid - 1. O(log x) time, O(1) space.",
      "timeComplexity": "O(log X)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(log X)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Square root without built-ins -> Binary search with division to avoid overflow",
    "javaCode": "class Solution {\n    public int mySqrt(int x) {\n        if (x <= 1) return x;\n        int l = 1, r = x / 2, ans = 0;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (m <= x / m) { ans = m; l = m + 1; }\n            else r = m - 1;\n        }\n        return ans;\n    }\n}",
    "variations": [
      "Solve Sqrt(x) in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  },
  {
    "id": 150,
    "title": "Rotate Image",
    "slug": "rotate-image",
    "patternId": 15,
    "patternName": "Bit Manipulation, Trie and Mathematics",
    "patternImportance": "Medium to High",
    "difficulty": "Medium",
    "tier": 3,
    "isTop25": false,
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Cognizant",
      "Payoda"
    ],
    "leetcodeUrl": "https://leetcode.com/problem-list/top-interview-questions/?search=rotate-image",
    "description": "You are given an n x n 2D matrix representing an image. Rotate the image by 90 degrees (clockwise) in-place.",
    "inputOutput": "Input: matrix = [[1,2,3],[4,5,6],[7,8,9]] -> Output: [[7,4,1],[8,5,2],[9,6,3]]",
    "bruteForce": {
      "approach": "Create new matrix and copy matrix[r][c] to res[c][n - 1 - r]. O(N^2) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "optimized": {
      "pattern": "Bit Manipulation, Trie and Mathematics",
      "approach": "Two-step in-place transformation: 1. Transpose matrix (swap matrix[i][j] with matrix[j][i]). 2. Reverse each row horizontally (two pointers l, r). O(N^2) time, O(1) space.",
      "timeComplexity": "O(N^2)",
      "spaceComplexity": "O(1)"
    },
    "timeComplexity": "O(N^2)",
    "spaceComplexity": "O(1)",
    "patternsToMaster": [
      "XOR",
      "AND, OR, NOT",
      "Bit shifting",
      "Trie implementation",
      "Fast exponentiation",
      "Matrix manipulation"
    ],
    "clue": "Rotate matrix 90 degrees clockwise -> Transpose + Reverse each row",
    "javaCode": "class Solution {\n    public void rotate(int[][] matrix) {\n        int n = matrix.length;\n        // 1. Transpose\n        for (int i = 0; i < n; i++) {\n            for (int j = i + 1; j < n; j++) {\n                int t = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = t;\n            }\n        }\n        // 2. Reverse each row\n        for (int i = 0; i < n; i++) {\n            int l = 0, r = n - 1;\n            while (l < r) {\n                int t = matrix[i][l]; matrix[i][l++] = matrix[i][r]; matrix[i][r--] = t;\n            }\n        }\n    }\n}",
    "variations": [
      "Solve Rotate Image in a stream/real-time setting",
      "Analyze trade-offs if auxiliary memory is strictly O(1)",
      "Discuss edge cases with duplicates and negative values"
    ]
  }
];
