import os
import json
from pathlib import Path

# We will construct a complete data dictionary for all 150 DSA questions
# Pattern 1 to 15, 10 questions each = 150 questions total.

patterns_meta = [
    {
        "id": 1,
        "name": "Arrays",
        "importance": "Very High",
        "range": "1–10",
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
        "range": "11–20",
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
        "range": "21–30",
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
        "range": "31–40",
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
        "range": "41–50",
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
        "range": "51–60",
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
        "range": "61–70",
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
        "range": "71–80",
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
        "range": "81–90",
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
        "range": "91–100",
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
        "range": "101–110",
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
        "range": "111–120",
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
        "range": "121–130",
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
        "range": "131–140",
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
        "range": "141–150",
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
]

cheat_sheet_items = [
    {"clue": "Find duplicates", "pattern": "HashSet"},
    {"clue": "Count occurrences", "pattern": "HashMap"},
    {"clue": "Find a pair with target sum", "pattern": "HashMap / Two Pointers"},
    {"clue": "Sorted array", "pattern": "Binary Search / Two Pointers"},
    {"clue": "Contiguous subarray", "pattern": "Sliding Window / Prefix Sum"},
    {"clue": "Maximum sum of subarray", "pattern": "Kadane's / Sliding Window"},
    {"clue": "Longest substring", "pattern": "Sliding Window"},
    {"clue": "Reverse array/string", "pattern": "Two Pointers"},
    {"clue": "Find middle of linked list", "pattern": "Slow and Fast Pointers"},
    {"clue": "Detect linked list cycle", "pattern": "Floyd's Algorithm"},
    {"clue": "Matching brackets", "pattern": "Stack"},
    {"clue": "Next greater element", "pattern": "Monotonic Stack"},
    {"clue": "Top K elements", "pattern": "Heap"},
    {"clue": "Shortest path in unweighted graph", "pattern": "BFS"},
    {"clue": "Explore all graph connections", "pattern": "DFS"},
    {"clue": "Dependency ordering", "pattern": "Topological Sort"},
    {"clue": "All possible combinations", "pattern": "Backtracking"},
    {"clue": "Optimal solution with overlapping subproblems", "pattern": "Dynamic Programming"},
    {"clue": "Merge overlapping ranges", "pattern": "Intervals"},
    {"clue": "Find minimum feasible answer", "pattern": "Binary Search on Answer"},
    {"clue": "Find elements appearing once", "pattern": "XOR"},
    {"clue": "Prefix-based word search", "pattern": "Trie"}
]

strategy_60_days = [
    {"days": "Days 1–4", "topic": "Arrays", "count": 10, "patternId": 1},
    {"days": "Days 5–8", "topic": "HashMap and HashSet", "count": 10, "patternId": 2},
    {"days": "Days 9–12", "topic": "Two Pointers", "count": 10, "patternId": 3},
    {"days": "Days 13–16", "topic": "Sliding Window", "count": 10, "patternId": 4},
    {"days": "Days 17–20", "topic": "Strings", "count": 10, "patternId": 5},
    {"days": "Days 21–24", "topic": "Binary Search", "count": 10, "patternId": 6},
    {"days": "Days 25–28", "topic": "Linked Lists", "count": 10, "patternId": 7},
    {"days": "Days 29–32", "topic": "Stack and Queue", "count": 10, "patternId": 8},
    {"days": "Days 33–36", "topic": "Recursion and Backtracking", "count": 10, "patternId": 9},
    {"days": "Days 37–40", "topic": "Binary Trees", "count": 10, "patternId": 10},
    {"days": "Days 41–43", "topic": "Heap and Priority Queue", "count": 10, "patternId": 11},
    {"days": "Days 44–47", "topic": "Graphs", "count": 10, "patternId": 12},
    {"days": "Days 48–52", "topic": "Dynamic Programming", "count": 10, "patternId": 13},
    {"days": "Days 53–56", "topic": "Greedy and Intervals", "count": 10, "patternId": 14},
    {"days": "Days 57–60", "topic": "Bit Manipulation, Trie and Mathematics", "count": 10, "patternId": 15}
]

daily_schedule = [
    {"activity": "Learn one DSA pattern", "time": "30 minutes", "desc": "Study underlying data structure mechanics and invariants."},
    {"activity": "Solve 2–3 problems independently", "time": "75 minutes", "desc": "Write code from scratch without looking up solutions."},
    {"activity": "Dry run using examples", "time": "20 minutes", "desc": "Step-by-step trace through edge cases and pointer states."},
    {"activity": "Analyze time and space complexity", "time": "15 minutes", "desc": "Derive precise Big-O for best, average, and worst cases."},
    {"activity": "Revise previous problems", "time": "20 minutes", "desc": "Spaced repetition (re-solve after 1 day, 3 days, 7 days)."}
]

solving_rules = [
    {"step": 1, "title": "Understand the problem", "desc": "What is the input? What is expected output? What are the edge constraints (empty, single, negative, max size)?"},
    {"step": 2, "title": "Think of a brute-force approach", "desc": "Establish a working baseline and its time/space complexity before optimizing."},
    {"step": 3, "title": "Identify the optimized pattern", "desc": "Map problem clues to standard patterns (Two pointers, Sliding window, Monotonic stack, etc.)."},
    {"step": 4, "title": "Write Java code independently", "desc": "Use clean, idiomatic Java collections and variables without copy-pasting."},
    {"step": 5, "title": "Dry run with at least two examples", "desc": "Trace pointers and state on a standard test case and an extreme edge case (e.g., single element or duplicates)."},
    {"step": 6, "title": "Analyze complexity", "desc": "Explain Big-O time and space trade-offs clearly as expected in tech interviews."},
    {"step": 7, "title": "Re-solve with spaced repetition", "desc": "Re-visit problem after 1 day, 3 days, and 7 days to consolidate long-term algorithmic intuition."}
]

java_concepts = [
    {"concept": "Arrays", "usage": "Array problems, primitive fixed buffers", "codeSnippet": "int[] arr = new int[n]; Arrays.sort(arr);"},
    {"concept": "String & char[]", "usage": "String manipulation and indexing", "codeSnippet": "s.toCharArray(); s.charAt(i);"},
    {"concept": "StringBuilder", "usage": "Efficient string modifications in O(1) amortized", "codeSnippet": "StringBuilder sb = new StringBuilder(); sb.append('a'); sb.reverse();"},
    {"concept": "HashMap", "usage": "Frequency counting and O(1) key-value lookup", "codeSnippet": "map.put(key, map.getOrDefault(key, 0) + 1);"},
    {"concept": "HashSet", "usage": "Duplicate detection and set operations", "codeSnippet": "Set<Integer> set = new HashSet<>(); set.add(num);"},
    {"concept": "ArrayList", "usage": "Dynamic resizable collections", "codeSnippet": "List<Integer> list = new ArrayList<>(); list.add(x);"},
    {"concept": "LinkedList", "usage": "Queue / Deque implementation", "codeSnippet": "LinkedList<Integer> list = new LinkedList<>();"},
    {"concept": "ArrayDeque / Stack", "usage": "LIFO stack and FIFO queue", "codeSnippet": "Deque<Integer> stack = new ArrayDeque<>(); stack.push(x); stack.pop();"},
    {"concept": "PriorityQueue", "usage": "Min Heap / Max Heap for Top K problems", "codeSnippet": "PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> b - a);"},
    {"concept": "Comparator", "usage": "Custom sorting for intervals and objects", "codeSnippet": "Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));"},
    {"concept": "Recursion", "usage": "Trees, DFS, and Backtracking", "codeSnippet": "void dfs(TreeNode node) { if(node == null) return; dfs(node.left); }"},
    {"concept": "2D Arrays", "usage": "Matrix traversal, grids, and 2D DP", "codeSnippet": "int[][] grid = new int[m][n]; int rows = grid.length, cols = grid[0].length;"}
]

print("Base metadata structured.")
