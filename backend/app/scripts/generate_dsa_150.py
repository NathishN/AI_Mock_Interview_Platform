import os
import json
from pathlib import Path

# All 150 questions data definition
RAW_150_QUESTIONS = [
    # ---------------- PATTERN 1: ARRAYS (1-10) ----------------
    {
        "id": 1, "title": "Two Sum", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": True, "slug": "two-sum",
        "companies": ["Amazon", "Google", "Microsoft", "TCS", "Accenture", "Infosys"],
        "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
        "description": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
        "inputOutput": "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].",
        "bruteForce": "Nested loops checking every pair (nums[i] + nums[j] == target). Time: O(N^2), Space: O(1).",
        "optimized": "One-pass HashMap: store complement (target - nums[i]) as key and index as value. If current number exists in map, return indices. Time: O(N), Space: O(N).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(N)",
        "patternsToMaster": ["Array traversal", "Complement technique", "HashMap lookup"],
        "clue": "Find a pair with target sum -> HashMap / Two Pointers",
        "javaCode": """class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}""",
        "variations": ["Two Sum II - Input array sorted (Two Pointers)", "3Sum (Fix one, two pointers for rest)", "4Sum (K-Sum recursion)"]
    },
    {
        "id": 2, "title": "Best Time to Buy and Sell Stock", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": True, "slug": "best-time-to-buy-and-sell-stock",
        "companies": ["Amazon", "Microsoft", "Cognizant", "Payoda", "Zoho"],
        "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
        "description": "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction.",
        "inputOutput": "Input: prices = [7,1,5,3,6,4]\nOutput: 5\nExplanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5.",
        "bruteForce": "Check all possible buy and sell day pairs (i < j). Time: O(N^2), Space: O(1).",
        "optimized": "Track minPrice seen so far and maxProfit. In a single pass, update minPrice = min(minPrice, price) and maxProfit = max(maxProfit, price - minPrice). Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Single pass tracking", "Dynamic min/max update"],
        "clue": "Maximize difference with order constraint -> Track running minimum",
        "javaCode": """class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int price : prices) {
            if (price < minPrice) {
                minPrice = price;
            } else if (price - minPrice > maxProfit) {
                maxProfit = price - minPrice;
            }
        }
        return maxProfit;
    }
}""",
        "variations": ["Stock II (Unlimited transactions)", "Stock with Cooldown", "Stock with Transaction Fee"]
    },
    {
        "id": 3, "title": "Contains Duplicate", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": True, "slug": "contains-duplicate",
        "companies": ["Amazon", "Apple", "TCS", "Wipro", "Accenture"],
        "leetcodeUrl": "https://leetcode.com/problems/contains-duplicate/",
        "description": "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
        "inputOutput": "Input: nums = [1,2,3,1]\nOutput: true\nInput: nums = [1,2,3,4]\nOutput: false",
        "bruteForce": "Nested loop to compare each element with all other elements. Time: O(N^2), Space: O(1). Or sort first. Time: O(N log N), Space: O(1).",
        "optimized": "Use a HashSet. As you iterate, if set.contains(num) return true, else add to set. Time: O(N), Space: O(N).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(N)",
        "patternsToMaster": ["HashSet lookup", "Early exit on collision"],
        "clue": "Find duplicates -> HashSet",
        "javaCode": """class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int num : nums) {
            if (!set.add(num)) {
                return true;
            }
        }
        return false;
    }
}""",
        "variations": ["Contains Duplicate II (Within k distance)", "Contains Duplicate III (Within t value and k index)"]
    },
    {
        "id": 4, "title": "Maximum Subarray (Kadane's Algorithm)", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Medium", "tier": 1, "isTop25": True, "slug": "maximum-subarray",
        "companies": ["Microsoft", "Google", "Amazon", "Infosys", "IBM"],
        "leetcodeUrl": "https://leetcode.com/problems/maximum-subarray/",
        "description": "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
        "inputOutput": "Input: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nExplanation: The subarray [4,-1,2,1] has the largest sum 6.",
        "bruteForce": "Compute sum of all subarrays (i to j). Time: O(N^2), Space: O(1).",
        "optimized": "Kadane's Algorithm: Maintain currentSum = max(num, currentSum + num) and maxSum = max(maxSum, currentSum). If currentSum becomes negative, reset it. Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Kadane's Algorithm", "Dynamic Programming on Arrays"],
        "clue": "Maximum sum of subarray -> Kadane's Algorithm",
        "javaCode": """class Solution {
    public int maxSubArray(int[] nums) {
        int currentSum = nums[0];
        int maxSum = nums[0];
        for (int i = 1; i < nums.length; i++) {
            currentSum = Math.max(nums[i], currentSum + nums[i]);
            maxSum = Math.max(maxSum, currentSum);
        }
        return maxSum;
    }
}""",
        "variations": ["Maximum Product Subarray", "Print the actual subarray with max sum", "Maximum circular subarray sum"]
    },
    {
        "id": 5, "title": "Product of Array Except Self", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Medium", "tier": 1, "isTop25": False, "slug": "product-of-array-except-self",
        "companies": ["Amazon", "Microsoft", "Uber", "Cognizant", "Deloitte"],
        "leetcodeUrl": "https://leetcode.com/problems/product-of-array-except-self/",
        "description": "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i]. The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(N) time and without using the division operation.",
        "inputOutput": "Input: nums = [1,2,3,4]\nOutput: [24,12,8,6]",
        "bruteForce": "Calculate total product with division (fails on 0s and problem prohibits division). Nested loop is O(N^2).",
        "optimized": "Prefix and Suffix products: First pass builds left prefix products in answer array. Second pass maintains running right suffix product and multiplies it into answer[i]. Time: O(N), Space: O(1) auxiliary.",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Prefix and suffix products", "In-place result construction"],
        "clue": "Product except self without division -> Prefix & Suffix arrays",
        "javaCode": """class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        res[0] = 1;
        for (int i = 1; i < n; i++) {
            res[i] = res[i - 1] * nums[i - 1];
        }
        int right = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] = res[i] * right;
            right *= nums[i];
        }
        return res;
    }
}""",
        "variations": ["Trapping rain water (prefix/suffix max)", "Sum of array except self"]
    },
    {
        "id": 6, "title": "Maximum Product Subarray", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Medium", "tier": 1, "isTop25": False, "slug": "maximum-product-subarray",
        "companies": ["Google", "Amazon", "LinkedIn", "Infosys"],
        "leetcodeUrl": "https://leetcode.com/problems/maximum-product-subarray/",
        "description": "Given an integer array nums, find a subarray that has the largest product, and return the product.",
        "inputOutput": "Input: nums = [2,3,-2,4]\nOutput: 6\nExplanation: [2,3] has the largest product 6.",
        "bruteForce": "Calculate product for all subarrays. Time: O(N^2), Space: O(1).",
        "optimized": "Keep track of maxProduct and minProduct simultaneously (since multiplying two negatives yields a positive). When encountering a negative number, swap max and min. Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["State tracking (min & max)", "Handling negative multipliers"],
        "clue": "Subarray product with negative values -> Track running max & min",
        "javaCode": """class Solution {
    public int maxProduct(int[] nums) {
        int maxProd = nums[0], minProd = nums[0], result = nums[0];
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] < 0) {
                int temp = maxProd;
                maxProd = minProd;
                minProd = temp;
            }
            maxProd = Math.max(nums[i], maxProd * nums[i]);
            minProd = Math.min(nums[i], minProd * nums[i]);
            result = Math.max(result, maxProd);
        }
        return result;
    }
}""",
        "variations": ["Maximum Subarray (Kadane's)", "Bitonic Subarray"]
    },
    {
        "id": 7, "title": "Move Zeroes", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": True, "slug": "move-zeroes",
        "companies": ["Facebook", "Microsoft", "TCS", "Accenture", "Wipro"],
        "leetcodeUrl": "https://leetcode.com/problems/move-zeroes/",
        "description": "Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array.",
        "inputOutput": "Input: nums = [0,1,0,3,12]\nOutput: [1,3,12,0,0]",
        "bruteForce": "Use a new array to store non-zeros then fill remaining with zeros. Time: O(N), Space: O(N). Not in-place.",
        "optimized": "Two-pointer in-place: maintain insertPos pointer. Loop through array; whenever nums[i] != 0, write to nums[insertPos++] (or swap). Fill remaining indices from insertPos to end with 0. Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Two pointers (slow/fast)", "In-place array overwrite"],
        "clue": "In-place array modification -> Slow & Fast pointers",
        "javaCode": """class Solution {
    public void moveZeroes(int[] nums) {
        int insertPos = 0;
        for (int num : nums) {
            if (num != 0) {
                nums[insertPos++] = num;
            }
        }
        while (insertPos < nums.length) {
            nums[insertPos++] = 0;
        }
    }
}""",
        "variations": ["Remove element in-place", "Sort colors (0, 1, 2)"]
    },
    {
        "id": 8, "title": "Missing Number", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": True, "slug": "missing-number",
        "companies": ["Amazon", "Microsoft", "Capgemini", "Cognizant"],
        "leetcodeUrl": "https://leetcode.com/problems/missing-number/",
        "description": "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.",
        "inputOutput": "Input: nums = [3,0,1]\nOutput: 2\nExplanation: n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number.",
        "bruteForce": "Sort array and check if nums[i] != i. Time: O(N log N), Space: O(1).",
        "optimized": "Gauss formula: expected sum = n * (n + 1) / 2. Missing = expected - actualSum. OR use XOR: XOR all numbers 0..n and all array elements; duplicate numbers cancel out (a ^ a = 0). Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Math / Gauss summation", "XOR bit manipulation"],
        "clue": "Find elements appearing once / missing in range -> XOR or Sum difference",
        "javaCode": """class Solution {
    public int missingNumber(int[] nums) {
        int n = nums.length;
        int expectedSum = n * (n + 1) / 2;
        int actualSum = 0;
        for (int x : nums) {
            actualSum += x;
        }
        return expectedSum - actualSum;
    }
}""",
        "variations": ["Find the Duplicate Number (Floyd's Cycle)", "Single Number (XOR)"]
    },
    {
        "id": 9, "title": "Majority Element", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": True, "slug": "majority-element",
        "companies": ["Google", "Amazon", "Zoho", "Accenture", "TCS"],
        "leetcodeUrl": "https://leetcode.com/problems/majority-element/",
        "description": "Given an array nums of size n, return the majority element. The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.",
        "inputOutput": "Input: nums = [2,2,1,1,1,2,2]\nOutput: 2",
        "bruteForce": "Count frequency with HashMap. Time: O(N), Space: O(N).",
        "optimized": "Boyer-Moore Voting Algorithm: maintain candidate and count. If count == 0, pick current num as candidate. If num == candidate, count++, else count--. Since majority appears > n/2 times, it remains at the end. Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Boyer-Moore Voting Algorithm", "Frequency cancellation"],
        "clue": "Element appearing > n/2 times -> Boyer-Moore Voting",
        "javaCode": """class Solution {
    public int majorityElement(int[] nums) {
        int candidate = nums[0];
        int count = 0;
        for (int num : nums) {
            if (count == 0) {
                candidate = num;
            }
            count += (num == candidate) ? 1 : -1;
        }
        return candidate;
    }
}""",
        "variations": ["Majority Element II (> n/3 times)", "Top K Frequent Elements"]
    },
    {
        "id": 10, "title": "Next Permutation", "patternId": 1, "patternName": "Arrays", "importance": "Very High",
        "difficulty": "Medium", "tier": 1, "isTop25": False, "slug": "next-permutation",
        "companies": ["Google", "Microsoft", "Amazon", "Freshworks"],
        "leetcodeUrl": "https://leetcode.com/problems/next-permutation/",
        "description": "A permutation of an array of integers is an arrangement of its members into a sequence or linear order. Find the next lexicographical permutation of numbers. If no such arrangement is possible, rearrange into the lowest possible order (sorted in ascending order). Must be in-place.",
        "inputOutput": "Input: nums = [1,2,3]\nOutput: [1,3,2]\nInput: nums = [3,2,1]\nOutput: [1,2,3]",
        "bruteForce": "Generate all permutations, sort lexicographically, pick next. Time: O(N! * N), Space: O(N!).",
        "optimized": "1) Find largest pivot index i from right where nums[i] < nums[i+1]. 2) If found, find element from right nums[j] > nums[i] and swap. 3) Reverse subarray from i+1 to end. Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Lexicographical order", "In-place reversal"],
        "clue": "Next lexicographical arrangement -> Pivot find, swap, suffix reverse",
        "javaCode": """class Solution {
    public void nextPermutation(int[] nums) {
        int i = nums.length - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) {
            i--;
        }
        if (i >= 0) {
            int j = nums.length - 1;
            while (nums[j] <= nums[i]) {
                j--;
            }
            swap(nums, i, j);
        }
        reverse(nums, i + 1, nums.length - 1);
    }
    private void swap(int[] nums, int i, int j) {
        int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
    }
    private void reverse(int[] nums, int l, int r) {
        while (l < r) swap(nums, l++, r--);
    }
}""",
        "variations": ["Permutations I & II", "Previous Permutation"]
    },

    # ---------------- PATTERN 2: HASHMAP AND HASHSET (11-20) ----------------
    {
        "id": 11, "title": "Valid Anagram", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": True, "slug": "valid-anagram",
        "companies": ["Amazon", "Uber", "TCS", "Accenture", "Cognizant"],
        "leetcodeUrl": "https://leetcode.com/problems/valid-anagram/",
        "description": "Given two strings s and t, return true if t is an anagram of s, and false otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase.",
        "inputOutput": "Input: s = \"anagram\", t = \"nagaram\"\nOutput: true\nInput: s = \"rat\", t = \"car\"\nOutput: false",
        "bruteForce": "Sort both strings and compare character by character. Time: O(N log N), Space: O(N).",
        "optimized": "Frequency count: Array of size 26 (or HashMap). Increment for chars in s, decrement for chars in t. Check if all counts are 0. Time: O(N), Space: O(1) auxiliary.",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Character frequency counting", "Array as hash map"],
        "clue": "Permutation / anagram check -> Frequency count array / HashMap",
        "javaCode": """class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] counts = new int[26];
        for (int i = 0; i < s.length(); i++) {
            counts[s.charAt(i) - 'a']++;
            counts[t.charAt(i) - 'a']--;
        }
        for (int c : counts) {
            if (c != 0) return false;
        }
        return true;
    }
}""",
        "variations": ["Group Anagrams", "Find All Anagrams in a String"]
    },
    {
        "id": 12, "title": "Group Anagrams", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Medium", "tier": 1, "isTop25": True, "slug": "group-anagrams",
        "companies": ["Amazon", "Microsoft", "Google", "Zoho", "Payoda"],
        "leetcodeUrl": "https://leetcode.com/problems/group-anagrams/",
        "description": "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
        "inputOutput": "Input: strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]\nOutput: [[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]",
        "bruteForce": "Pairwise anagram comparison for every string. Time: O(N^2 * K), Space: O(N * K).",
        "optimized": "Use a HashMap<String, List<String>>. For each word, sort its characters (or build a 26-char frequency key like '#1#0...'). Use that canonical key to group strings in the map. Time: O(N * K log K), Space: O(N * K).",
        "timeComplexity": "O(N * K log K)", "spaceComplexity": "O(N * K)",
        "patternsToMaster": ["HashMap grouping with canonical key", "String sorting"],
        "clue": "Group items by shared signature -> HashMap<Key, List<Item>>",
        "javaCode": """class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String s : strs) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(map.values());
    }
}""",
        "variations": ["Group Shifted Strings", "Valid Anagram"]
    },
    {
        "id": 13, "title": "Two Sum (HashMap Approach)", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": False, "slug": "two-sum-hashmap",
        "companies": ["Amazon", "Google", "Infosys", "Deloitte"],
        "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
        "description": "Given an array of integers nums and an integer target, return indices using HashMap for O(1) lookup. Demonstrates map.put(num, map.getOrDefault(num, 0) + 1) and complement lookup.",
        "inputOutput": "Input: nums = [3,2,4], target = 6\nOutput: [1,2]",
        "bruteForce": "Double for loop checking all combinations. Time: O(N^2).",
        "optimized": "One pass with HashMap<Integer, Integer> mapping value -> index. Check map.containsKey(target - nums[i]). Time: O(N), Space: O(N).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(N)",
        "patternsToMaster": ["HashMap O(1) lookup", "Complement subtraction"],
        "clue": "Target sum pair -> Complement lookup in HashMap",
        "javaCode": """class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (map.containsKey(comp)) {
                return new int[] { map.get(comp), i };
            }
            map.put(nums[i], i);
        }
        return new int[0];
    }
}""",
        "variations": ["4Sum II", "Two Sum with duplicates"]
    },
    {
        "id": 14, "title": "Top K Frequent Elements", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Medium", "tier": 1, "isTop25": False, "slug": "top-k-frequent-elements",
        "companies": ["Amazon", "Microsoft", "Freshworks", "Payoda"],
        "leetcodeUrl": "https://leetcode.com/problems/top-k-frequent-elements/",
        "description": "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.",
        "inputOutput": "Input: nums = [1,1,1,2,2,3], k = 2\nOutput: [1,2]",
        "bruteForce": "Count frequency in HashMap, sort map entries by frequency. Time: O(N log N), Space: O(N).",
        "optimized": "Bucket Sort approach: Count frequencies using HashMap<Integer, Integer>. Create an array of lists bucket[] where index = frequency. Iterate bucket backwards from N to 0 to gather top k elements. Time: O(N), Space: O(N).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(N)",
        "patternsToMaster": ["Bucket Sort by frequency", "HashMap count tracking"],
        "clue": "Top K elements with frequencies -> Bucket Sort or Min Heap",
        "javaCode": """class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int n : nums) count.put(n, count.getOrDefault(n, 0) + 1);

        List<Integer>[] bucket = new List[nums.length + 1];
        for (int key : count.keySet()) {
            int freq = count.get(key);
            if (bucket[freq] == null) bucket[freq] = new ArrayList<>();
            bucket[freq].add(key);
        }

        int[] res = new int[k];
        int index = 0;
        for (int pos = bucket.length - 1; pos >= 0 && index < k; pos--) {
            if (bucket[pos] != null) {
                for (int val : bucket[pos]) {
                    res[index++] = val;
                    if (index == k) break;
                }
            }
        }
        return res;
    }
}""",
        "variations": ["Sort Characters By Frequency", "Kth Largest Element in an Array"]
    },
    {
        "id": 15, "title": "Longest Consecutive Sequence", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Medium", "tier": 1, "isTop25": True, "slug": "longest-consecutive-sequence",
        "companies": ["Google", "Amazon", "Microsoft", "TCS", "Accenture"],
        "leetcodeUrl": "https://leetcode.com/problems/longest-consecutive-sequence/",
        "description": "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(N) time.",
        "inputOutput": "Input: nums = [100,4,200,1,3,2]\nOutput: 4\nExplanation: The longest consecutive elements sequence is [1, 2, 3, 4]. Its length is 4.",
        "bruteForce": "Sort array first, then count consecutive elements. Time: O(N log N), Space: O(1).",
        "optimized": "Add all numbers to a HashSet. For each num, only start counting if it is the start of a streak (!set.contains(num - 1)). Then while set.contains(current + 1), expand. Each number is visited at most twice. Time: O(N), Space: O(N).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(N)",
        "patternsToMaster": ["HashSet streak starter", "O(N) sequence discovery"],
        "clue": "Consecutive sequence in unsorted array in O(N) -> HashSet start-of-streak check",
        "javaCode": """class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int num : nums) set.add(num);
        int longest = 0;
        for (int num : set) {
            if (!set.contains(num - 1)) {
                int current = num;
                int streak = 1;
                while (set.contains(current + 1)) {
                    current++;
                    streak++;
                }
                longest = Math.max(longest, streak);
            }
        }
        return longest;
    }
}""",
        "variations": ["Binary Tree Longest Consecutive Sequence", "Find contiguous subarrays"]
    },
    {
        "id": 16, "title": "First Non-Repeating Character", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": False, "slug": "first-unique-character-in-a-string",
        "companies": ["Amazon", "TCS", "Infosys", "Wipro", "Cognizant"],
        "leetcodeUrl": "https://leetcode.com/problems/first-unique-character-in-a-string/",
        "description": "Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.",
        "inputOutput": "Input: s = \"leetcode\"\nOutput: 0\nInput: s = \"loveleetcode\"\nOutput: 2",
        "bruteForce": "For each character, check if it appears elsewhere in the string. Time: O(N^2), Space: O(1).",
        "optimized": "Two passes: 1st pass counts character frequencies in an int[26] array. 2nd pass traverses the string; return index of first char with frequency == 1. Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Two-pass frequency scan", "Fixed array frequency map"],
        "clue": "First unique element -> Frequency count array + index scan",
        "javaCode": """class Solution {
    public int firstUniqChar(String s) {
        int[] freq = new int[26];
        for (char c : s.toCharArray()) freq[c - 'a']++;
        for (int i = 0; i < s.length(); i++) {
            if (freq[s.charAt(i) - 'a'] == 1) return i;
        }
        return -1;
    }
}""",
        "variations": ["First Unique Number in Data Stream (Queue + HashSet)"]
    },
    {
        "id": 17, "title": "Find the Difference Between Two Arrays", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": False, "slug": "find-the-difference-of-two-arrays",
        "companies": ["Microsoft", "Payoda", "Accenture", "Deloitte"],
        "leetcodeUrl": "https://leetcode.com/problems/find-the-difference-of-two-arrays/",
        "description": "Given two 0-indexed integer arrays nums1 and nums2, return a list answer of size 2 where answer[0] is a list of all distinct integers in nums1 which are not present in nums2, and answer[1] is a list of all distinct integers in nums2 not in nums1.",
        "inputOutput": "Input: nums1 = [1,2,3], nums2 = [2,4,6]\nOutput: [[1,3],[4,6]]",
        "bruteForce": "Nested loops to check membership in the other array. Time: O(N * M).",
        "optimized": "Store elements of both arrays in two separate HashSets (s1 and s2). Form result[0] by iterating s1 and checking !s2.contains(x). Form result[1] similarly. Time: O(N + M), Space: O(N + M).",
        "timeComplexity": "O(N + M)", "spaceComplexity": "O(N + M)",
        "patternsToMaster": ["Set difference operations", "HashSet membership test"],
        "clue": "Set difference / unique elements -> HashSets comparison",
        "javaCode": """class Solution {
    public List<List<Integer>> findDifference(int[] nums1, int[] nums2) {
        Set<Integer> s1 = new HashSet<>(), s2 = new HashSet<>();
        for (int n : nums1) s1.add(n);
        for (int n : nums2) s2.add(n);
        List<Integer> d1 = new ArrayList<>(), d2 = new ArrayList<>();
        for (int n : s1) if (!s2.contains(n)) d1.add(n);
        for (int n : s2) if (!s1.contains(n)) d2.add(n);
        return Arrays.asList(d1, d2);
    }
}""",
        "variations": ["Intersection of Two Arrays", "Disjoint Set operations"]
    },
    {
        "id": 18, "title": "Subarray Sum Equals K", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Medium", "tier": 1, "isTop25": True, "slug": "subarray-sum-equals-k",
        "companies": ["Facebook", "Amazon", "Microsoft", "Zoho", "Cognizant"],
        "leetcodeUrl": "https://leetcode.com/problems/subarray-sum-equals-k/",
        "description": "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k. A subarray is a contiguous non-empty sequence of elements within an array.",
        "inputOutput": "Input: nums = [1,1,1], k = 2\nOutput: 2\nInput: nums = [1,2,3], k = 3\nOutput: 2",
        "bruteForce": "Compute cumulative sums for all pairs (i, j). Time: O(N^2), Space: O(1).",
        "optimized": "Prefix Sum + HashMap: Running prefix sum S. The equation is S - previous_prefix_sum = k, so previous_prefix_sum = S - k. Maintain a map of prefixSum -> frequency, initialized with (0, 1). Time: O(N), Space: O(N).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(N)",
        "patternsToMaster": ["Prefix Sum + HashMap", "Subarray frequency counting"],
        "clue": "Contiguous subarray with sum k -> Prefix Sum + HashMap",
        "javaCode": """class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixMap = new HashMap<>();
        prefixMap.put(0, 1);
        int sum = 0, count = 0;
        for (int num : nums) {
            sum += num;
            if (prefixMap.containsKey(sum - k)) {
                count += prefixMap.get(sum - k);
            }
            prefixMap.put(sum, prefixMap.getOrDefault(sum, 0) + 1);
        }
        return count;
    }
}""",
        "variations": ["Continuous Subarray Sum", "Subarray Sums Divisible by K"]
    },
    {
        "id": 19, "title": "Intersection of Two Arrays", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": False, "slug": "intersection-of-two-arrays",
        "companies": ["Amazon", "TCS", "Accenture", "IBM"],
        "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-arrays/",
        "description": "Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must be unique and you may return the result in any order.",
        "inputOutput": "Input: nums1 = [1,2,2,1], nums2 = [2,2]\nOutput: [2]",
        "bruteForce": "Nested loop checking every element. Time: O(N * M).",
        "optimized": "Put nums1 into a HashSet. Iterate nums2; if element is present in set, add to result list and remove from set to guarantee uniqueness. Time: O(N + M), Space: O(N).",
        "timeComplexity": "O(N + M)", "spaceComplexity": "O(min(N, M))",
        "patternsToMaster": ["HashSet deduplication", "Set intersection"],
        "clue": "Intersection of collections -> HashSet membership filter",
        "javaCode": """class Solution {
    public int[] intersection(int[] nums1, int[] nums2) {
        Set<Integer> set = new HashSet<>();
        for (int n : nums1) set.add(n);
        List<Integer> res = new ArrayList<>();
        for (int n : nums2) {
            if (set.remove(n)) {
                res.add(n);
            }
        }
        int[] out = new int[res.size()];
        for (int i = 0; i < res.size(); i++) out[i] = res.get(i);
        return out;
    }
}""",
        "variations": ["Intersection of Two Arrays II (Preserve duplicates)"]
    },
    {
        "id": 20, "title": "Isomorphic Strings", "patternId": 2, "patternName": "HashMap and HashSet", "importance": "Very High",
        "difficulty": "Easy", "tier": 1, "isTop25": False, "slug": "isomorphic-strings",
        "companies": ["Google", "Amazon", "Infosys", "Zoho"],
        "leetcodeUrl": "https://leetcode.com/problems/isomorphic-strings/",
        "description": "Given two strings s and t, determine if they are isomorphic. Two strings s and t are isomorphic if the characters in s can be replaced to get t, preserving character order with a 1-to-1 mapping.",
        "inputOutput": "Input: s = \"egg\", t = \"add\"\nOutput: true\nInput: s = \"foo\", t = \"bar\"\nOutput: false",
        "bruteForce": "Check character replacements pairwise. Time: O(N^2).",
        "optimized": "Track last seen positions of characters in both strings using two int arrays of size 256. If lastSeenS[s.charAt(i)] != lastSeenT[t.charAt(i)], mapping is invalid. Otherwise update both with i + 1. Time: O(N), Space: O(1).",
        "timeComplexity": "O(N)", "spaceComplexity": "O(1)",
        "patternsToMaster": ["Bijective mapping", "Index encoding arrays"],
        "clue": "1-to-1 character mapping -> Two frequency/index mapping tables",
        "javaCode": """class Solution {
    public boolean isIsomorphic(String s, String t) {
        int[] mapS = new int[256];
        int[] mapT = new int[256];
        for (int i = 0; i < s.length(); i++) {
            char cs = s.charAt(i);
            char ct = t.charAt(i);
            if (mapS[cs] != mapT[ct]) return false;
            mapS[cs] = i + 1;
            mapT[ct] = i + 1;
        }
        return true;
    }
}""",
        "variations": ["Word Pattern", "Isomorphic graphs"]
    }
]

print("Loaded base definitions.")
