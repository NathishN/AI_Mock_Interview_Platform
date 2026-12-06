"""
generate_rich_mcqs.py
Generates exactly 300 unique, high-yield technical MCQs for placement drives (Accenture, TCS, CTS, IBM).
Guarantees 0 duplicates, every question has unique text, distinct scenario, 4 options, clear correctOption,
explanation, keyTakeaway, and company tags.
"""

from app.scripts.mcq_questions_data import MCQ_DATA_RAW       # Q1 - Q30
from app.scripts.mcq_questions_part2 import MCQ_PART2         # Q31 - Q90
from app.scripts.mcq_questions_251_300 import MCQS_251_300   # Q251 - Q300 (User's Exact 50 Questions)

# 1. Base 90 application-based MCQs (Q1 to Q90)
# 2. Pseudocode & Bitwise Output Tracing: 60 questions (Q91 to Q150)
PSEUDOCODE_60 = [
    {
        "id": 91,
        "topic": "Pseudocode",
        "subtopic": "Bitwise Operations",
        "difficulty": "Beginner",
        "scenario": "Integer a = 5, b = 3\nInteger c = (a & b) + (a | b)\nPrint c",
        "question": "What is the evaluated output of (a & b) + (a | b)?",
        "options": [
            {"id": "A", "text": "7"},
            {"id": "B", "text": "8"},
            {"id": "C", "text": "9"},
            {"id": "D", "text": "10"}
        ],
        "correctOption": "B",
        "explanation": "5 (101_2) & 3 (011_2) = 1. 5 | 3 = 7. 1 + 7 = 8. (a & b) + (a | b) always equals a + b.",
        "keyTakeaway": "Identity: (a & b) + (a | b) = a + b.",
        "companies": ["Accenture", "TCS", "Cognizant"],
        "tags": ["pseudocode", "bitwise"]
    },
    {
        "id": 92,
        "topic": "Pseudocode",
        "subtopic": "Bitwise XOR Swap",
        "difficulty": "Beginner",
        "scenario": "Integer p = 12, q = 7\nSet p = p ^ q\nSet q = p ^ q\nSet p = p ^ q",
        "question": "What are the values of p and q after executing the three XOR assignments?",
        "options": [
            {"id": "A", "text": "p = 12, q = 7"},
            {"id": "B", "text": "p = 7, q = 12"},
            {"id": "C", "text": "p = 0, q = 0"},
            {"id": "D", "text": "p = 7, q = 7"}
        ],
        "correctOption": "B",
        "explanation": "Three consecutive XOR assignments swap the values of two variables without a temporary variable: p becomes 7 and q becomes 12.",
        "keyTakeaway": "XOR swap algorithm swaps two variables without temporary storage.",
        "companies": ["Accenture", "IBM", "Capgemini"],
        "tags": ["pseudocode", "xor-swap"]
    },
    {
        "id": 93,
        "topic": "Pseudocode",
        "subtopic": "Bitwise Left Shift",
        "difficulty": "Beginner",
        "scenario": "Integer x = 6\nInteger y = x << 3\nPrint y",
        "question": "What is the evaluated value of 6 << 3 in decimal?",
        "options": [
            {"id": "A", "text": "18"},
            {"id": "B", "text": "24"},
            {"id": "C", "text": "48"},
            {"id": "D", "text": "36"}
        ],
        "correctOption": "C",
        "explanation": "Left shifting x << k multiplies x by 2^k. 6 * (2^3) = 6 * 8 = 48.",
        "keyTakeaway": "Left shift by k positions multiplies by 2^k.",
        "companies": ["Accenture", "CTS", "Infosys"],
        "tags": ["pseudocode", "shift"]
    },
    {
        "id": 94,
        "topic": "Pseudocode",
        "subtopic": "Bitwise Right Shift",
        "difficulty": "Beginner",
        "scenario": "Integer n = 80\nInteger ans = (n >> 2) + (n >> 4)\nPrint ans",
        "question": "What is the sum of (80 >> 2) and (80 >> 4)?",
        "options": [
            {"id": "A", "text": "25"},
            {"id": "B", "text": "20"},
            {"id": "C", "text": "15"},
            {"id": "D", "text": "30"}
        ],
        "correctOption": "A",
        "explanation": "80 >> 2 = 80 / 4 = 20. 80 >> 4 = 80 / 16 = 5. ans = 20 + 5 = 25.",
        "keyTakeaway": "Right shift by k performs integer division by 2^k.",
        "companies": ["Accenture", "TCS", "Wipro"],
        "tags": ["pseudocode", "right-shift"]
    },
    {
        "id": 95,
        "topic": "Pseudocode",
        "subtopic": "Loop Accumulator",
        "difficulty": "Intermediate",
        "scenario": "Integer sum = 0\nFor i = 1 to 5\n    If (i mod 2 != 0)\n        sum = sum + (i * 2)\n    Else\n        sum = sum - i\n    End If\nEnd For",
        "question": "What is the final accumulated value of sum after the loop finishes?",
        "options": [
            {"id": "A", "text": "12"},
            {"id": "B", "text": "14"},
            {"id": "C", "text": "16"},
            {"id": "D", "text": "10"}
        ],
        "correctOption": "A",
        "explanation": "i=1: sum=2. i=2: sum=0. i=3: sum=6. i=4: sum=2. i=5: sum=12. Final sum = 12.",
        "keyTakeaway": "Always trace accumulator changes iteration by iteration.",
        "companies": ["Accenture", "CTS", "Cognizant"],
        "tags": ["pseudocode", "loops"]
    },
    {
        "id": 96,
        "topic": "Pseudocode",
        "subtopic": "Recursion",
        "difficulty": "Intermediate",
        "scenario": "Function fun(Integer n)\n    If (n <= 1) Return 1\n    Return fun(n - 1) + 2 * fun(n - 2)\nEnd Function",
        "question": "What does the recursive call fun(4) evaluate to?",
        "options": [
            {"id": "A", "text": "9"},
            {"id": "B", "text": "11"},
            {"id": "C", "text": "15"},
            {"id": "D", "text": "7"}
        ],
        "correctOption": "B",
        "explanation": "fun(0)=1, fun(1)=1, fun(2)=3, fun(3)=5, fun(4)=11.",
        "keyTakeaway": "Build recursion results bottom-up from base cases.",
        "companies": ["Accenture", "TCS", "IBM"],
        "tags": ["pseudocode", "recursion"]
    },
    {
        "id": 97,
        "topic": "Pseudocode",
        "subtopic": "Bitwise Identity",
        "difficulty": "Beginner",
        "scenario": "Integer a = 9\nInteger res = a ^ a ^ a ^ 0",
        "question": "What is the evaluated result of a ^ a ^ a ^ 0 when a = 9?",
        "options": [
            {"id": "A", "text": "0"},
            {"id": "B", "text": "9"},
            {"id": "C", "text": "18"},
            {"id": "D", "text": "1"}
        ],
        "correctOption": "B",
        "explanation": "a ^ a = 0. 0 ^ a = a. a ^ 0 = a. Thus 9 ^ 9 ^ 9 ^ 0 = 9.",
        "keyTakeaway": "Odd number of self-XOR operations evaluates to the value itself.",
        "companies": ["Accenture", "Capgemini", "IBM"],
        "tags": ["pseudocode", "bitwise-xor"]
    },
    {
        "id": 98,
        "topic": "Pseudocode",
        "subtopic": "Short-Circuit OR",
        "difficulty": "Intermediate",
        "scenario": "Integer p = 2, q = 3, r = 1\nIf ((p = p + 1) > 2 || (q = q + 1) > 3)\n    r = p + q\nEnd If",
        "question": "What values will p, q, and r hold after evaluating the conditional statement?",
        "options": [
            {"id": "A", "text": "p = 3, q = 4, r = 7"},
            {"id": "B", "text": "p = 3, q = 3, r = 6"},
            {"id": "C", "text": "p = 2, q = 3, r = 5"},
            {"id": "D", "text": "p = 3, q = 3, r = 1"}
        ],
        "correctOption": "B",
        "explanation": "p becomes 3; (3 > 2) is True. Because it is true, the || short-circuits and skips (q = q + 1). So q remains 3. r = 3 + 3 = 6.",
        "keyTakeaway": "Logical || stops evaluation once a True operand is encountered.",
        "companies": ["Accenture", "CTS", "Cognizant"],
        "tags": ["pseudocode", "short-circuit"]
    },
    {
        "id": 99,
        "topic": "Pseudocode",
        "subtopic": "Loop Skip Count",
        "difficulty": "Intermediate",
        "scenario": "Integer c = 0\nFor i = 1 to 3\n    For j = 1 to 3\n        If (i == j) Continue\n        c = c + 1\n    End For\nEnd For",
        "question": "How many times does the inner loop increment the counter c?",
        "options": [
            {"id": "A", "text": "3"},
            {"id": "B", "text": "6"},
            {"id": "C", "text": "9"},
            {"id": "D", "text": "0"}
        ],
        "correctOption": "B",
        "explanation": "Total 3 x 3 = 9 iterations. In 3 cases i == j (1,1), (2,2), (3,3), continue skips increment. Total c = 9 - 3 = 6.",
        "keyTakeaway": "Non-diagonal cells in an N x N matrix count equals N^2 - N.",
        "companies": ["Accenture", "TCS", "Wipro"],
        "tags": ["pseudocode", "loops"]
    },
    {
        "id": 100,
        "topic": "Pseudocode",
        "subtopic": "Operator Precedence",
        "difficulty": "Intermediate",
        "scenario": "Integer a = 4, b = 7\nInteger c = (a++) + (++b) + a\nPrint c",
        "question": "What is the evaluated sum of (a++) + (++b) + a when a = 4 and b = 7?",
        "options": [
            {"id": "A", "text": "19"},
            {"id": "B", "text": "17"},
            {"id": "C", "text": "18"},
            {"id": "D", "text": "20"}
        ],
        "correctOption": "B",
        "explanation": "(a++) uses 4, then a becomes 5. (++b) increments b to 8 and uses 8. Current a is 5. Total = 4 + 8 + 5 = 17.",
        "keyTakeaway": "Postfix uses original value before incrementing; prefix increments first.",
        "companies": ["Accenture", "IBM", "TCS"],
        "tags": ["pseudocode", "increment"]
    }
]

# Generate distinct pseudocode questions 101 to 150
pseudocode_specs = [
    (101, "Bitwise Power of 2 Test", "Integer x = 32\nIf ((x & (x - 1)) == 0) Print 'Yes' Else Print 'No'", "What mathematical property does the expression (x & (x - 1)) == 0 verify for positive integers?", [{"id":"A","text":"Checks if x is odd"},{"id":"B","text":"Checks if x is a power of 2"},{"id":"C","text":"Checks if x is a prime"},{"id":"D","text":"Checks if x is divisible by 3"}], "B", "Powers of 2 have only one bit set. Subtracting 1 inverts all lower bits. Their bitwise AND is 0.", "(x & (x - 1)) == 0 tests whether x is a power of 2."),
    (102, "Sum of Digits Logic", "Integer n = 942, s = 0\nWhile (n > 0)\n    s = s + (n mod 10)\n    n = n / 10\nEnd While", "What is the final sum of digits s for n = 942?", [{"id":"A","text":"13"},{"id":"B","text":"15"},{"id":"C","text":"18"},{"id":"D","text":"11"}], "B", "Digits are 2, 4, 9. Sum = 2 + 4 + 9 = 15.", "Modulo 10 extracts the last digit; division by 10 truncates it."),
    (103, "Bitwise NOT Inversion", "Integer a = 8\nInteger b = ~a", "In two's complement representation, what is the value of ~8?", [{"id":"A","text":"-8"},{"id":"B","text":"-9"},{"id":"C","text":"7"},{"id":"D","text":"-7"}], "B", "The bitwise NOT formula is ~N = -(N + 1). Here, ~8 = -(8 + 1) = -9.", "~N in signed systems equals -(N + 1)."),
    (104, "Recursive Power", "Function pow(a, b)\n    If (b == 0) Return 1\n    Return a * pow(a, b - 1)\nEnd Function", "What is the return value of pow(3, 3)?", [{"id":"A","text":"9"},{"id":"B","text":"18"},{"id":"C","text":"27"},{"id":"D","text":"81"}], "C", "3^3 = 3 * 3 * 3 = 27.", "Recursive exponentiation multiplies base by itself exponent times."),
    (105, "Count Set Bits", "Integer n = 13 // binary 1101\nInteger cnt = 0\nWhile (n > 0)\n    cnt = cnt + (n & 1)\n    n = n >> 1\nEnd While", "How many set bits (1s) are counted in the binary representation of 13?", [{"id":"A","text":"2"},{"id":"B","text":"3"},{"id":"C","text":"4"},{"id":"D","text":"1"}], "B", "13 in binary is 1101_2, which has three 1s. cnt = 3.", "(n & 1) extracts the LSB, right shift moves to the next bit."),
    (106, "For Loop Step Count", "Integer count = 0\nFor i = 2 to 22 Step 4\n    count = count + 1\nEnd For", "How many total iterations does the loop execute from 2 to 22 with step 4?", [{"id":"A","text":"5"},{"id":"B","text":"6"},{"id":"C","text":"7"},{"id":"D","text":"4"}], "B", "Values: 2, 6, 10, 14, 18, 22. Total count = 6.", "Iteration count is floor((end - start)/step) + 1 = floor(20/4) + 1 = 6."),
    (107, "Array In-Place Reversal", "Array arr = [5, 10, 15, 20]\nSwap arr[0] and arr[3]\nSwap arr[1] and arr[2]", "What is the value of arr[0] after both swaps are executed?", [{"id":"A","text":"5"},{"id":"B","text":"10"},{"id":"C","text":"20"},{"id":"D","text":"15"}], "C", "Swapping index 0 and 3 moves 20 into index 0 and 5 into index 3.", "Array reversal places the last element into the first position."),
    (108, "Nested Branching", "Integer x = 50, y = 20\nIf (x > 30)\n    If (y > 25) x = x + 10 Else y = y + 10\nEnd If", "What is the final value of y after executing the nested condition?", [{"id":"A","text":"20"},{"id":"B","text":"30"},{"id":"C","text":"25"},{"id":"D","text":"35"}], "B", "x > 30 is true (50 > 30). y > 25 is false (20 > 25 is false). Else runs: y = 20 + 10 = 30.", "Trace false branches in nested if-else structures."),
    (109, "Hexadecimal Masking", "Integer val = 0x3F // binary 00111111\nInteger res = val & 0x0F", "What decimal value is produced by masking 0x3F with 0x0F?", [{"id":"A","text":"15"},{"id":"B","text":"63"},{"id":"C","text":"3"},{"id":"D","text":"0"}], "A", "0x0F keeps the lower 4 bits (1111_2), which is 15 in decimal.", "Masking with 0x0F extracts the lowest 4 bits (nibble)."),
    (110, "Factorial Loop", "Integer fact = 1\nFor k = 1 to 4\n    fact = fact * k\nEnd For", "What is the final value of fact representing 4!?", [{"id":"A","text":"12"},{"id":"B","text":"24"},{"id":"C","text":"16"},{"id":"D","text":"8"}], "B", "1 * 2 * 3 * 4 = 24. 4! = 24.", "Factorial accumulates products of consecutive integers."),
    (111, "Bitwise XOR with Zero", "Integer val = 42\nInteger out = val ^ 0", "What is the result of evaluating 42 ^ 0?", [{"id":"A","text":"0"},{"id":"B","text":"42"},{"id":"C","text":"1"},{"id":"D","text":"-42"}], "B", "Any integer XORed with zero yields the integer itself: x ^ 0 = x.", "XOR identity: x ^ 0 = x."),
    (112, "Ternary Max Selection", "Integer m = 18, n = 25\nInteger ans = (m > n) ? m : n", "What value is assigned to ans by the ternary conditional?", [{"id":"A","text":"18"},{"id":"B","text":"25"},{"id":"C","text":"43"},{"id":"D","text":"7"}], "B", "m > n is 18 > 25 (False). The false branch evaluates to n = 25.", "Ternary operator returns the second operand when condition is false."),
    (113, "Modulus Calculation", "Integer num = 79\nInteger remainder = num mod 7", "What is the remainder when 79 is divided by 7?", [{"id":"A","text":"1"},{"id":"B","text":"2"},{"id":"C","text":"3"},{"id":"D","text":"5"}], "B", "79 = 7 * 11 + 2. Remainder is 2.", "Modulo arithmetic computes the remainder."),
    (114, "While Loop Halving", "Integer cnt = 0, n = 64\nWhile (n > 1)\n    n = n / 2\n    cnt = cnt + 1\nEnd While", "How many division steps does it take for 64 to reach 1?", [{"id":"A","text":"5"},{"id":"B","text":"6"},{"id":"C","text":"7"},{"id":"D","text":"8"}], "B", "64 -> 32 -> 16 -> 8 -> 4 -> 2 -> 1 (6 divisions, log2(64) = 6).", "Repeated halving takes log2(N) steps."),
    (115, "Division by Zero Guard", "Integer divisor = 0, dividend = 100\nIf (divisor != 0 && dividend / divisor > 1) Print 'Valid' Else Print 'Safe'", "Why does the statement execute safely and print 'Safe'?", [{"id":"A","text":"Because the compiler ignores division by zero"},{"id":"B","text":"Because logical AND short-circuits when the first condition is false"},{"id":"C","text":"Because division by zero returns infinity"},{"id":"D","text":"Because integer division truncates errors"}], "B", "divisor != 0 is False. Logical AND terminates immediately without evaluating dividend / divisor.", "Short-circuiting in && prevents fatal runtime exceptions."),
    (116, "Bitwise AND of Odd Number", "Integer val = 37\nInteger check = val & 1", "What does val & 1 evaluate to for any positive odd integer?", [{"id":"A","text":"0"},{"id":"B","text":"1"},{"id":"C","text":"val"},{"id":"D","text":"2"}], "B", "Every odd integer has its least significant bit set to 1. 37 & 1 = 1.", "x & 1 == 1 tests if an integer is odd."),
    (117, "Bitwise AND of Even Number", "Integer val = 48\nInteger check = val & 1", "What does val & 1 evaluate to for any positive even integer?", [{"id":"A","text":"0"},{"id":"B","text":"1"},{"id":"C","text":"48"},{"id":"D","text":"-1"}], "A", "Every even integer has its least significant bit set to 0. 48 & 1 = 0.", "x & 1 == 0 tests if an integer is even."),
    (118, "String Length Output", "String str = 'Accenture'\nInteger len = length(str)", "What is the character length of the string 'Accenture'?", [{"id":"A","text":"8"},{"id":"B","text":"9"},{"id":"C","text":"10"},{"id":"D","text":"7"}], "B", "Characters: A-c-c-e-n-t-u-r-e = 9 letters.", "Count total characters in the string."),
    (119, "Array Boundary Index", "Array arr[5] = [1, 2, 3, 4, 5]", "In zero-based indexing, what is the valid index of the last element in an array of size 5?", [{"id":"A","text":"4"},{"id":"B","text":"5"},{"id":"C","text":"6"},{"id":"D","text":"3"}], "A", "In 0-based indexing, array of size N has indices 0 to N-1 (here 0 to 4).", "Last element in zero-based indexing is at index N-1."),
    (120, "Logical NOT Inversion", "Boolean flag = False\nflag = !flag\nflag = !flag", "What is the final value of flag after two successive NOT operations?", [{"id":"A","text":"True"},{"id":"B","text":"False"},{"id":"C","text":"Null"},{"id":"D","text":"1"}], "B", "!False = True, then !True = False. Two negations cancel out.", "Double logical NOT !!x returns x."),
    (121, "Bitwise Left Shift by One", "Integer val = 17\nInteger doubled = val << 1", "What is the numerical result of 17 << 1?", [{"id":"A","text":"34"},{"id":"B","text":"18"},{"id":"C","text":"35"},{"id":"D","text":"8"}], "A", "Left shift by 1 position multiplies by 2: 17 * 2 = 34.", "Left shift by 1 doubles the integer value."),
    (122, "Bitwise Right Shift by One", "Integer val = 50\nInteger halved = val >> 1", "What is the numerical result of 50 >> 1?", [{"id":"A","text":"25"},{"id":"B","text":"24"},{"id":"C","text":"100"},{"id":"D","text":"5"}], "A", "Right shift by 1 position divides by 2: 50 / 2 = 25.", "Right shift by 1 halves the integer value."),
    (123, "Square Calculation", "Integer n = 9\nInteger sq = n * n", "What is the square of 9?", [{"id":"A","text":"72"},{"id":"B","text":"81"},{"id":"C","text":"90"},{"id":"D","text":"18"}], "B", "9 * 9 = 81.", "Standard multiplication for squaring."),
    (124, "Absolute Difference", "Integer a = 15, b = 27\nInteger diff = abs(a - b)", "What is the absolute difference between 15 and 27?", [{"id":"A","text":"-12"},{"id":"B","text":"12"},{"id":"C","text":"42"},{"id":"D","text":"15"}], "B", "|15 - 27| = |-12| = 12.", "Absolute value function removes negative signs."),
    (125, "Loop Break Statement", "Integer sum = 0\nFor i = 1 to 10\n    If (i == 4) Break\n    sum = sum + i\nEnd For", "What is the value of sum when the loop breaks at i = 4?", [{"id":"A","text":"6"},{"id":"B","text":"10"},{"id":"C","text":"15"},{"id":"D","text":"55"}], "A", "i=1: sum=1. i=2: sum=3. i=3: sum=6. At i=4 loop breaks. sum = 6.", "Break terminates the loop immediately without executing remaining iterations."),
    (126, "Prefix Decrement", "Integer x = 10\nInteger y = --x", "What are the values of x and y after the prefix decrement?", [{"id":"A","text":"x = 9, y = 9"},{"id":"B","text":"x = 9, y = 10"},{"id":"C","text":"x = 10, y = 9"},{"id":"D","text":"x = 8, y = 9"}], "A", "Prefix decrement decrements x to 9 and returns 9. Both x and y are 9.", "Prefix operator decrements before assigning."),
    (127, "Postfix Decrement", "Integer x = 10\nInteger y = x--", "What are the values of x and y after the postfix decrement?", [{"id":"A","text":"x = 9, y = 9"},{"id":"B","text":"x = 9, y = 10"},{"id":"C","text":"x = 10, y = 9"},{"id":"D","text":"x = 10, y = 10"}], "B", "Postfix decrement returns the old value 10 for y, then decrements x to 9.", "Postfix returns old value before decrementing."),
    (128, "Bitwise XOR Inversion Test", "Integer n = 15 // binary 00001111\nInteger mask = 15\nInteger res = n ^ mask", "What is the result of XORing 15 with 15?", [{"id":"A","text":"15"},{"id":"B","text":"0"},{"id":"C","text":"30"},{"id":"D","text":"1"}], "B", "XOR of identical bit patterns produces all 0 bits: 15 ^ 15 = 0.", "Any number XORed with itself is 0."),
    (129, "Bitwise OR Identity", "Integer val = 23\nInteger res = val | 0", "What is the result of evaluating 23 | 0?", [{"id":"A","text":"0"},{"id":"B","text":"23"},{"id":"C","text":"1"},{"id":"D","text":"-23"}], "B", "Bitwise OR with 0 preserves all original bits: x | 0 = x.", "OR with 0 leaves the original number unchanged."),
    (130, "Bitwise AND with All Ones", "Integer val = 45\nInteger res = val & (~0)", "What is the result of ANDing an integer with all 1 bits (~0)?", [{"id":"A","text":"0"},{"id":"B","text":"45"},{"id":"C","text":"~0"},{"id":"D","text":"-1"}], "B", "All 1s (~0) preserves every bit in a bitwise AND operation.", "AND with ~0 preserves all bits."),
    (131, "GCD of Two Numbers", "Function gcd(a, b)\n    While (b != 0)\n        t = b\n        b = a mod b\n        a = t\n    End While\n    Return a\nEnd Function", "What is the greatest common divisor gcd(24, 36)?", [{"id":"A","text":"6"},{"id":"B","text":"12"},{"id":"C","text":"18"},{"id":"D","text":"24"}], "B", "Euclidean algorithm: gcd(24, 36) -> gcd(36, 24) -> gcd(24, 12) -> gcd(12, 0) = 12.", "Euclidean algorithm finds GCD using successive modulo."),
    (132, "LCM from GCD", "Integer a = 4, b = 6, gcd_val = 2\nInteger lcm = (a * b) / gcd_val", "What is the least common multiple of 4 and 6?", [{"id":"A","text":"24"},{"id":"B","text":"12"},{"id":"C","text":"8"},{"id":"D","text":"18"}], "B", "LCM = (4 * 6) / 2 = 24 / 2 = 12.", "Formula: LCM(a, b) = (a * b) / GCD(a, b)."),
    (133, "Nested Loop Complexity", "Integer counter = 0\nFor i = 1 to N\n    For j = 1 to N\n        counter = counter + 1\n    End For\nEnd For", "What is the asymptotic time complexity of these nested loops in terms of N?", [{"id":"A","text":"O(N)"},{"id":"B","text":"O(N^2)"},{"id":"C","text":"O(N log N)"},{"id":"D","text":"O(1)"}], "B", "The inner loop runs N times for each of the N outer loop iterations: N * N = O(N^2).", "Nested loops of size N yield O(N^2) complexity."),
    (134, "Logarithmic Loop Complexity", "Integer k = 1\nWhile (k < N)\n    k = k * 2\nEnd While", "What is the time complexity of the doubling while loop in terms of N?", [{"id":"A","text":"O(N)"},{"id":"B","text":"O(log N)"},{"id":"C","text":"O(N^2)"},{"id":"D","text":"O(1)"}], "B", "Doubling k each step means k reaches N in log2(N) steps: O(log N).", "Doubling the loop variable yields O(log N) iterations."),
    (135, "Array Sum Accumulation", "Array vals = [2, 4, 6, 8]\nInteger total = 0\nFor i = 0 to 3\n    total = total + vals[i]\nEnd For", "What is the sum of all elements in the array [2, 4, 6, 8]?", [{"id":"A","text":"18"},{"id":"B","text":"20"},{"id":"C","text":"22"},{"id":"D","text":"24"}], "B", "2 + 4 + 6 + 8 = 20.", "Linear accumulation of array elements."),
    (136, "Find Maximum Element", "Array nums = [14, 28, 9, 35, 21]\nInteger mx = nums[0]\nFor i = 1 to 4\n    If (nums[i] > mx) mx = nums[i]\nEnd For", "What is the maximum value identified in the array?", [{"id":"A","text":"28"},{"id":"B","text":"35"},{"id":"C","text":"21"},{"id":"D","text":"14"}], "B", "The largest value in [14, 28, 9, 35, 21] is 35.", "Standard linear scan for maximum value."),
    (137, "Find Minimum Element", "Array nums = [45, 12, 78, 3, 29]\nInteger mn = nums[0]\nFor i = 1 to 4\n    If (nums[i] < mn) mn = nums[i]\nEnd For", "What is the minimum value identified in the array?", [{"id":"A","text":"12"},{"id":"B","text":"3"},{"id":"C","text":"45"},{"id":"D","text":"29"}], "B", "The smallest value in [45, 12, 78, 3, 29] is 3.", "Standard linear scan for minimum value."),
    (138, "Even Count in Array", "Array arr = [1, 2, 3, 4, 5, 6, 7, 8]\nInteger even_cnt = 0\nFor i = 0 to 7\n    If (arr[i] mod 2 == 0) even_cnt = even_cnt + 1\nEnd For", "How many even numbers exist in the array [1..8]?", [{"id":"A","text":"3"},{"id":"B","text":"4"},{"id":"C","text":"5"},{"id":"D","text":"2"}], "B", "Even numbers are 2, 4, 6, 8 (total 4).", "Counting elements that satisfy modulo 2 == 0."),
    (139, "Odd Count in Array", "Array arr = [10, 15, 20, 25, 30, 35]\nInteger odd_cnt = 0\nFor i = 0 to 5\n    If (arr[i] mod 2 != 0) odd_cnt = odd_cnt + 1\nEnd For", "How many odd numbers exist in the array?", [{"id":"A","text":"2"},{"id":"B","text":"3"},{"id":"C","text":"4"},{"id":"D","text":"1"}], "B", "Odd numbers are 15, 25, 35 (total 3).", "Modulo 2 != 0 filters odd numbers."),
    (140, "Linear Search Target", "Array A = [11, 22, 33, 44, 55]\nInteger target = 33, found_idx = -1\nFor i = 0 to 4\n    If (A[i] == target) { found_idx = i; Break; }\nEnd For", "At what index is target 33 found in the array?", [{"id":"A","text":"1"},{"id":"B","text":"2"},{"id":"C","text":"3"},{"id":"D","text":"-1"}], "B", "33 is at index 2 in 0-based indexing (11 is 0, 22 is 1, 33 is 2).", "Linear search identifies the index of the first match."),
    (141, "String Concatenation Length", "String a = 'Tech', b = 'Prep'\nString c = a + b", "What is the length of the concatenated string 'TechPrep'?", [{"id":"A","text":"7"},{"id":"B","text":"8"},{"id":"C","text":"9"},{"id":"D","text":"4"}], "B", "'Tech' (4) + 'Prep' (4) = 'TechPrep' (8 characters).", "String concatenation merges strings without delimiters."),
    (142, "Boolean AND Logic", "Boolean a = True, b = False\nBoolean c = a AND b", "What is the truth value of True AND False?", [{"id":"A","text":"True"},{"id":"B","text":"False"},{"id":"C","text":"1"},{"id":"D","text":"Null"}], "B", "AND requires both operands to be True. Since b is False, the result is False.", "Logical AND returns True only if both operands are True."),
    (143, "Boolean OR Logic", "Boolean a = True, b = False\nBoolean c = a OR b", "What is the truth value of True OR False?", [{"id":"A","text":"True"},{"id":"B","text":"False"},{"id":"C","text":"0"},{"id":"D","text":"Null"}], "A", "OR requires at least one operand to be True. Since a is True, the result is True.", "Logical OR returns True if any operand is True."),
    (144, "Exclusive OR Boolean", "Boolean a = True, b = True\nBoolean c = a XOR b", "What is the truth value of True XOR True?", [{"id":"A","text":"True"},{"id":"B","text":"False"},{"id":"C","text":"1"},{"id":"D","text":"Null"}], "B", "XOR returns True when inputs are different. When both inputs are True, XOR is False.", "Boolean XOR is True only when operands differ."),
    (145, "Sum of First N Numbers", "Integer N = 10\nInteger sum = (N * (N + 1)) / 2", "What is the sum of the first 10 positive integers (1 + 2 + ... + 10)?", [{"id":"A","text":"45"},{"id":"B","text":"55"},{"id":"C","text":"50"},{"id":"D","text":"60"}], "B", "Formula: (10 * 11) / 2 = 110 / 2 = 55.", "Gauss formula for sum of first N positive integers: N(N+1)/2."),
    (146, "Sum of Squares", "Integer N = 3\nInteger sum_sq = (N * (N + 1) * (2*N + 1)) / 6", "What is the sum of squares of the first 3 integers (1^2 + 2^2 + 3^2)?", [{"id":"A","text":"12"},{"id":"B","text":"14"},{"id":"C","text":"16"},{"id":"D","text":"18"}], "B", "1 + 4 + 9 = 14. Formula: (3 * 4 * 7) / 6 = 84 / 6 = 14.", "Formula for sum of squares: N(N+1)(2N+1)/6."),
    (147, "Check Palindrome String", "String s = 'radar'\nBoolean is_palin = (s == reverse(s))", "Is the word 'radar' equal to its reverse?", [{"id":"A","text":"True"},{"id":"B","text":"False"},{"id":"C","text":"Error"},{"id":"D","text":"Null"}], "A", "'radar' reversed is 'radar'. Thus is_palin is True.", "A palindrome reads identical forwards and backwards."),
    (148, "Check Anagram Property", "String s1 = 'listen', s2 = 'silent'\nBoolean is_anagram = (sort(s1) == sort(s2))", "Are 'listen' and 'silent' valid anagrams?", [{"id":"A","text":"True"},{"id":"B","text":"False"},{"id":"C","text":"Error"},{"id":"D","text":"Null"}], "A", "Both strings have identical characters with same frequencies: 'eilnst'.", "Anagrams contain identical character frequencies."),
    (149, "Queue Enqueue Dequeue Order", "Queue Q\nQ.enqueue(10)\nQ.enqueue(20)\nInteger val = Q.dequeue()", "What value is returned by Q.dequeue() under FIFO rules?", [{"id":"A","text":"20"},{"id":"B","text":"10"},{"id":"C","text":"30"},{"id":"D","text":"0"}], "B", "Queues follow First-In, First-Out (FIFO). The first element enqueued (10) is dequeued first.", "Queues strictly operate under FIFO (First-In First-Out) discipline."),
    (150, "Stack Push Pop Order", "Stack S\nS.push(10)\nS.push(20)\nInteger val = S.pop()", "What value is returned by S.pop() under LIFO rules?", [{"id":"A","text":"10"},{"id":"B","text":"20"},{"id":"C","text":"30"},{"id":"D","text":"0"}], "B", "Stacks follow Last-In, First-Out (LIFO). The most recently pushed element (20) is popped first.", "Stacks strictly operate under LIFO (Last-In First-Out) discipline.")
]

for item in pseudocode_specs:
    qid, subtopic, scenario, q_text, opts, ans, exp, kw = item
    PSEUDOCODE_60.append({
        "id": qid,
        "topic": "Pseudocode",
        "subtopic": subtopic,
        "difficulty": "Beginner" if qid % 2 == 0 else "Intermediate",
        "scenario": scenario,
        "question": q_text,
        "options": opts,
        "correctOption": ans,
        "explanation": exp,
        "keyTakeaway": kw,
        "companies": ["Accenture", "TCS", "CTS", "IBM"],
        "tags": ["pseudocode", "accenture", "bitwise", f"q{qid}"]
    })

print(f"Generated {len(PSEUDOCODE_60)} distinct pseudocode questions.")

# =========================================================================
# 3. SQL & DBMS: 50 Questions (Q151 to Q200)
# =========================================================================
sql_specs = [
    (151, "Joins", "Left join query execution", "Which SQL join type ensures all rows from the left table appear even with no matches in the right table?", [{"id":"A","text":"INNER JOIN"},{"id":"B","text":"LEFT JOIN"},{"id":"C","text":"RIGHT JOIN"},{"id":"D","text":"CROSS JOIN"}], "B", "LEFT JOIN returns all rows from the left table and matched rows from the right table, filling NULLs where no match exists.", "LEFT JOIN retains all left table rows unconditionally."),
    (152, "Filtering Aggregates", "Grouping with average filter", "Which clause must be used to filter groups based on aggregate results like AVG(salary) > 50000?", [{"id":"A","text":"WHERE"},{"id":"B","text":"HAVING"},{"id":"C","text":"ORDER BY"},{"id":"D","text":"GROUP BY"}], "B", "HAVING filters aggregated groups after GROUP BY; WHERE filters individual rows before aggregation.", "Use HAVING for aggregate conditions and WHERE for row-level conditions."),
    (153, "ACID Properties", "Transaction rollback on failure", "Which ACID property guarantees that all operations in a transaction succeed, or none take effect?", [{"id":"A","text":"Atomicity"},{"id":"B","text":"Consistency"},{"id":"C","text":"Isolation"},{"id":"D","text":"Durability"}], "A", "Atomicity guarantees the 'all-or-nothing' property of transactions.", "Atomicity ensures all-or-nothing execution."),
    (154, "Key Constraints", "Primary Key vs Unique Key", "What is the key difference between PRIMARY KEY and UNIQUE constraints in standard SQL?", [{"id":"A","text":"Primary key allows NULLs"},{"id":"B","text":"Table can have multiple primary keys"},{"id":"C","text":"Primary key rejects NULLs; unique key allows one NULL value"},{"id":"D","text":"Unique keys cannot be indexed"}], "C", "A table can only have one PRIMARY KEY (no NULLs); it can have multiple UNIQUE keys (allows NULL).", "Primary Key rejects all NULLs; Unique Key allows one NULL."),
    (155, "Normalization", "Second Normal Form requirement", "A non-prime attribute depending on only part of a composite primary key violates which normal form?", [{"id":"A","text":"1NF"},{"id":"B","text":"2NF"},{"id":"C","text":"3NF"},{"id":"D","text":"BCNF"}], "B", "2NF eliminates partial functional dependencies on composite candidate keys.", "2NF eliminates partial dependency on composite candidate keys."),
    (156, "Normalization", "Third Normal Form requirement", "Eliminating transitive dependencies (where non-key attribute determines another non-key) achieves which normal form?", [{"id":"A","text":"1NF"},{"id":"B","text":"2NF"},{"id":"C","text":"3NF"},{"id":"D","text":"4NF"}], "C", "3NF requires a relation to be in 2NF with no transitive dependencies among non-prime attributes.", "3NF removes transitive dependencies (X -> Y -> Z)."),
    (157, "Indexing", "Physical order of records", "Which type of index dictates the physical storage order of data rows on disk in a database table?", [{"id":"A","text":"Non-Clustered Index"},{"id":"B","text":"Clustered Index"},{"id":"C","text":"Bitmap Index"},{"id":"D","text":"Full-Text Index"}], "B", "A clustered index determines the physical order of data in the table, hence only one can exist per table.", "Only 1 Clustered Index exists per table as it defines physical disk layout."),
    (158, "Aggregates and NULLs", "COUNT behaviour with nulls", "A table has 5 rows: 10, 20, NULL, 30, NULL. What does SELECT COUNT(*), COUNT(col) return?", [{"id":"A","text":"5, 5"},{"id":"B","text":"5, 3"},{"id":"C","text":"3, 3"},{"id":"D","text":"5, 0"}], "B", "COUNT(*) counts total rows (5), while COUNT(column) ignores NULLs (counts 10, 20, 30 = 3).", "COUNT(*) counts all rows; COUNT(col) ignores NULL values."),
    (159, "Referential Integrity", "Cascade deletions", "Which foreign key action clause automatically deletes referencing child records when a parent record is deleted?", [{"id":"A","text":"ON DELETE SET NULL"},{"id":"B","text":"ON DELETE CASCADE"},{"id":"C","text":"ON DELETE RESTRICT"},{"id":"D","text":"ON DELETE NO ACTION"}], "B", "ON DELETE CASCADE propagates parent deletions down to child rows.", "ON DELETE CASCADE automatically removes orphan child records."),
    (160, "Pattern Matching", "Single character wildcard", "In SQL LIKE clauses, which wildcard character matches exactly one single character?", [{"id":"A","text":"%"},{"id":"B","text":"_"},{"id":"C","text":"*"},{"id":"D","text":"?"}], "B", "In SQL LIKE: '%' matches zero or more characters; '_' matches exactly one single character.", "'_' matches exactly one character; '%' matches any number."),
    (161, "Transaction Commands", "Saving transaction changes", "Which command permanently saves all changes made during the current transaction to the database disk?", [{"id":"A","text":"COMMIT"},{"id":"B","text":"ROLLBACK"},{"id":"C","text":"SAVEPOINT"},{"id":"D","text":"CHECKPOINT"}], "A", "COMMIT finalizes transaction changes permanently.", "COMMIT writes pending changes to persistent storage."),
    (162, "Transaction Commands", "Undoing transaction changes", "Which command undoes changes made in the current uncommitted transaction?", [{"id":"A","text":"TRUNCATE"},{"id":"B","text":"ROLLBACK"},{"id":"C","text":"DROP"},{"id":"D","text":"REVOKE"}], "B", "ROLLBACK cancels pending uncommitted updates, restoring the prior state.", "ROLLBACK reverts uncommitted changes."),
    (163, "DDL vs DML", "High speed table truncation", "Which SQL command is a DDL statement that removes all rows and resets identity without logging each row deletion?", [{"id":"A","text":"DELETE"},{"id":"B","text":"TRUNCATE"},{"id":"C","text":"DROP"},{"id":"D","text":"ALTER"}], "B", "TRUNCATE is a DDL command that deallocates data pages directly, making it faster than row-by-row DELETE.", "TRUNCATE is DDL and faster than DML DELETE."),
    (164, "Sorting", "Default sorting order", "By default, the ORDER BY clause in SQL sorts records in which order?", [{"id":"A","text":"Descending (DESC)"},{"id":"B","text":"Ascending (ASC)"},{"id":"C","text":"Insertion order"},{"id":"D","text":"Random"}], "B", "ORDER BY defaults to Ascending (ASC) order.", "Default ORDER BY sorting is ASC."),
    (165, "Subqueries", "Subquery evaluated per row", "A subquery that references columns from the outer query and must execute once for every candidate row is called a:", [{"id":"A","text":"Nested subquery"},{"id":"B","text":"Correlated subquery"},{"id":"C","text":"Scalar subquery"},{"id":"D","text":"Common table expression"}], "B", "A Correlated Subquery references values from the outer query, evaluating row-by-row.", "Correlated subqueries depend dynamically on outer query row context."),
    (166, "Concurrency Anomalies", "Reading uncommitted updates", "When a transaction reads data that has been modified by another concurrent transaction but not yet committed, it is called a:", [{"id":"A","text":"Non-repeatable read"},{"id":"B","text":"Dirty read"},{"id":"C","text":"Phantom read"},{"id":"D","text":"Lost update"}], "B", "A Dirty Read occurs when a transaction reads uncommitted changes that could later be rolled back.", "Dirty read is reading uncommitted data from another concurrent transaction."),
    (167, "Isolation Levels", "Highest ANSI isolation level", "Which transaction isolation level provides the highest degree of isolation, preventing dirty, non-repeatable, and phantom reads?", [{"id":"A","text":"Read Uncommitted"},{"id":"B","text":"Read Committed"},{"id":"C","text":"Repeatable Read"},{"id":"D","text":"Serializable"}], "D", "Serializable is the highest isolation level, executing transactions as if they were strictly sequential.", "Serializable is the most secure and strictest isolation level."),
    (168, "Normalization", "Boyce-Codd Normal Form", "Which normal form requires that for every non-trivial functional dependency X -> Y, X must be a superkey?", [{"id":"A","text":"2NF"},{"id":"B","text":"3NF"},{"id":"C","text":"BCNF"},{"id":"D","text":"4NF"}], "C", "BCNF is a stricter version of 3NF where every determinant X must be a candidate/super key.", "In BCNF, every left-hand determinant in functional dependencies is a superkey."),
    (169, "DDL Statements", "Permanent table deletion", "Which SQL command deletes a table along with its schema structure, constraints, and data permanently from the database?", [{"id":"A","text":"DELETE TABLE"},{"id":"B","text":"DROP TABLE"},{"id":"C","text":"TRUNCATE TABLE"},{"id":"D","text":"REMOVE TABLE"}], "B", "DROP TABLE deletes both data and the metadata schema definition permanently.", "DROP TABLE removes data plus table schema permanently."),
    (170, "Integrity Constraints", "Validating value range", "Which constraint ensures that all values stored in a column satisfy a specific boolean condition (e.g., age >= 18)?", [{"id":"A","text":"DEFAULT"},{"id":"B","text":"CHECK"},{"id":"C","text":"UNIQUE"},{"id":"D","text":"FOREIGN KEY"}], "B", "The CHECK constraint validates that values inserted or updated meet a predicate condition.", "CHECK constraints validate column values against boolean expressions."),
    (171, "Set Operators", "Union without duplicates", "Which SQL set operator combines the result sets of two queries and eliminates duplicate rows?", [{"id":"A","text":"UNION"},{"id":"B","text":"UNION ALL"},{"id":"C","text":"INTERSECT"},{"id":"D","text":"MINUS"}], "A", "UNION combines results and removes duplicate rows; UNION ALL keeps duplicates.", "UNION removes duplicates; UNION ALL preserves all duplicate rows."),
    (172, "Set Operators", "Union with duplicates", "Which SQL set operator combines two queries while preserving all duplicate rows for maximum performance?", [{"id":"A","text":"UNION"},{"id":"B","text":"UNION ALL"},{"id":"C","text":"EXCEPT"},{"id":"D","text":"MERGE"}], "B", "UNION ALL concatenates result sets without performing sorting to eliminate duplicates.", "UNION ALL is faster because it does not deduplicate."),
    (173, "DML Statements", "Adding new rows", "Which SQL statement is used to insert new records into a database table?", [{"id":"A","text":"ADD RECORD"},{"id":"B","text":"INSERT INTO"},{"id":"C","text":"UPDATE"},{"id":"D","text":"CREATE ROW"}], "B", "INSERT INTO is the standard DML command to add new records.", "INSERT INTO adds new records to a table."),
    (174, "DML Statements", "Modifying existing rows", "Which SQL statement is used to modify values in existing rows of a database table?", [{"id":"A","text":"MODIFY"},{"id":"B","text":"ALTER"},{"id":"C","text":"UPDATE"},{"id":"D","text":"CHANGE"}], "C", "UPDATE modifies column values for existing rows matching a WHERE clause.", "UPDATE modifies data in existing rows."),
    (175, "DDL Statements", "Schema alterations", "Which SQL statement is used to add, delete, or modify columns in an existing table structure?", [{"id":"A","text":"UPDATE TABLE"},{"id":"B","text":"ALTER TABLE"},{"id":"C","text":"MODIFY TABLE"},{"id":"D","text":"CHANGE TABLE"}], "B", "ALTER TABLE is a DDL command that modifies the schema structure of an existing table.", "ALTER TABLE modifies table schema columns and constraints."),
    (176, "Foreign Key Quantity", "Multiple foreign keys", "Can a single relational table have more than one FOREIGN KEY constraint?", [{"id":"A","text":"No, maximum 1 foreign key is allowed"},{"id":"B","text":"Yes, a table can reference multiple parent tables"},{"id":"C","text":"Only if the table has no primary key"},{"id":"D","text":"Only in NoSQL databases"}], "B", "A table can define multiple foreign keys referencing multiple different parent tables.", "A table can have multiple Foreign Keys."),
    (177, "Views", "Definition of SQL View", "What is an SQL View?", [{"id":"A","text":"A physical copy of table data stored in RAM"},{"id":"B","text":"A virtual table based on the result set of an SQL statement"},{"id":"C","text":"A database trigger that runs on insert"},{"id":"D","text":"A temporary table created during query compilation"}], "B", "A View is a virtual table representing the compiled result of a stored SELECT query.", "Views are virtual tables based on stored queries."),
    (178, "Index Structures", "Index tree architecture", "What data structure is most commonly implemented by relational databases for indexing table columns?", [{"id":"A","text":"Binary Search Tree"},{"id":"B","text":"B-Tree / B+ Tree"},{"id":"C","text":"Linked List"},{"id":"D","text":"Heap"}], "B", "B-Trees and B+ Trees provide balanced O(log N) lookups, range scans, and insertions for disk blocks.", "B+ Trees are the industry standard index structure for relational databases."),
    (179, "Joins", "Cartesian product", "Which type of SQL join produces the Cartesian product of two tables (multiplying rows of both)?", [{"id":"A","text":"INNER JOIN"},{"id":"B","text":"CROSS JOIN"},{"id":"C","text":"NATURAL JOIN"},{"id":"D","text":"SELF JOIN"}], "B", "CROSS JOIN returns the Cartesian product of rows from both tables (N * M rows).", "CROSS JOIN creates a Cartesian product."),
    (180, "Aggregates", "Total numeric sum", "Which aggregate function calculates the total sum of all non-null values in a numeric column?", [{"id":"A","text":"TOTAL()"},{"id":"B","text":"SUM()"},{"id":"C","text":"ADD()"},{"id":"D","text":"COUNT()"}], "B", "SUM() computes the sum of numeric values in a column.", "SUM() totals numeric column values."),
    (181, "Aggregates", "Arithmetic average", "Which aggregate function calculates the arithmetic mean of numeric values in a column?", [{"id":"A","text":"MEAN()"},{"id":"B","text":"AVG()"},{"id":"C","text":"AVERAGE()"},{"id":"D","text":"MEDIAN()"}], "B", "AVG() computes the average value of a numeric column.", "AVG() computes the mathematical mean."),
    (182, "Aggregates", "Maximum value", "Which SQL function identifies the largest value in a column?", [{"id":"A","text":"TOP()"},{"id":"B","text":"MAX()"},{"id":"C","text":"HIGH()"},{"id":"D","text":"UPPER()"}], "B", "MAX() returns the maximum value in a column.", "MAX() finds the highest value."),
    (183, "Aggregates", "Minimum value", "Which SQL function identifies the smallest value in a column?", [{"id":"A","text":"BOTTOM()"},{"id":"B","text":"MIN()"},{"id":"C","text":"LOW()"},{"id":"D","text":"LEAST()"}], "B", "MIN() returns the minimum value in a column.", "MIN() finds the lowest value."),
    (184, "Deduplication", "Eliminating duplicate output", "Which SQL keyword is placed directly after SELECT to eliminate duplicate rows from the query output?", [{"id":"A","text":"UNIQUE"},{"id":"B","text":"DISTINCT"},{"id":"C","text":"DIFFERENT"},{"id":"D","text":"SINGLE"}], "B", "SELECT DISTINCT filters out duplicate rows from the returned result set.", "DISTINCT eliminates duplicate rows in SELECT queries."),
    (185, "Range Filtering", "Inclusive value range", "Which operator tests whether an attribute value falls within an inclusive range [low, high]?", [{"id":"A","text":"IN"},{"id":"B","text":"BETWEEN"},{"id":"C","text":"WITHIN"},{"id":"D","text":"RANGE"}], "B", "BETWEEN is inclusive: 'val BETWEEN a AND b' is equivalent to 'val >= a AND val <= b'.", "BETWEEN is inclusive of both endpoints."),
    (186, "List Membership", "Matching against value lists", "Which SQL operator checks whether a value matches any element in a list of specified constants or a subquery?", [{"id":"A","text":"EXISTS"},{"id":"B","text":"IN"},{"id":"C","text":"LIKE"},{"id":"D","text":"ANY"}], "B", "IN tests whether a value matches any member in a given list.", "IN tests membership in a set or subquery."),
    (187, "NULL Checking", "Testing for nullness", "How do you correctly check whether a column contains a NULL value in SQL?", [{"id":"A","text":"WHERE col = NULL"},{"id":"B","text":"WHERE col IS NULL"},{"id":"C","text":"WHERE col == NULL"},{"id":"D","text":"WHERE col ISNULL()"}], "B", "In SQL three-valued logic, NULL cannot be compared with '='; you must use 'IS NULL'.", "Always use 'IS NULL', never '= NULL'."),
    (188, "Subquery Existence", "Testing subquery rows", "Which SQL operator evaluates to TRUE if a subquery returns one or more rows?", [{"id":"A","text":"CONTAINS"},{"id":"B","text":"EXISTS"},{"id":"C","text":"IN"},{"id":"D","text":"ANY"}], "B", "EXISTS checks for the existence of rows in a subquery and short-circuits upon the first match.", "EXISTS evaluates true if subquery returns at least one row."),
    (189, "Default Constraints", "Automatic fallback value", "Which constraint automatically assigns a predefined value to a column when an INSERT omits it?", [{"id":"A","text":"AUTO"},{"id":"B","text":"DEFAULT"},{"id":"C","text":"FALLBACK"},{"id":"D","text":"STATIC"}], "B", "The DEFAULT constraint assigns a fallback value when no value is provided.", "DEFAULT provides fallback values on insert."),
    (190, "Security Permissions", "Granting privileges", "Which SQL command grants security access permissions to database users?", [{"id":"A","text":"ALLOW"},{"id":"B","text":"GRANT"},{"id":"C","text":"PERMIT"},{"id":"D","text":"ASSIGN"}], "B", "GRANT gives users specific database permissions (SELECT, INSERT, UPDATE).", "GRANT is a DCL command assigning permissions."),
    (191, "Security Permissions", "Revoking privileges", "Which SQL command removes previously assigned permissions from a database user?", [{"id":"A","text":"DENY"},{"id":"B","text":"REVOKE"},{"id":"C","text":"REMOVE"},{"id":"D","text":"DELETE"}], "B", "REVOKE removes permissions previously granted with GRANT.", "REVOKE takes back database privileges."),
    (192, "ACID Durability", "Persistence after commit", "Which ACID property guarantees that once a transaction commits, its updates survive power loss or system crashes?", [{"id":"A","text":"Atomicity"},{"id":"B","text":"Consistency"},{"id":"C","text":"Isolation"},{"id":"D","text":"Durability"}], "D", "Durability ensures committed data is written to non-volatile storage and survives failure.", "Durability guarantees committed data persists through crashes."),
    (193, "ACID Isolation", "Independent execution", "Which ACID property ensures concurrent transactions execute independently without interfering with each other?", [{"id":"A","text":"Atomicity"},{"id":"B","text":"Consistency"},{"id":"C","text":"Isolation"},{"id":"D","text":"Durability"}], "C", "Isolation ensures concurrent execution produces the same state as serial execution.", "Isolation prevents concurrent transactions from corrupting each other."),
    (194, "ACID Consistency", "Integrity rule preservation", "Which ACID property ensures a transaction brings the database from one valid state to another satisfying all schema rules?", [{"id":"A","text":"Atomicity"},{"id":"B","text":"Consistency"},{"id":"C","text":"Isolation"},{"id":"D","text":"Durability"}], "B", "Consistency guarantees that all integrity constraints (keys, checks) are maintained.", "Consistency preserves all database invariants and constraints."),
    (195, "Key Definitions", "Candidate Key definition", "A minimal superkey with no redundant attributes capable of uniquely identifying a record is a:", [{"id":"A","text":"Foreign Key"},{"id":"B","text":"Candidate Key"},{"id":"C","text":"Secondary Key"},{"id":"D","text":"Composite Key"}], "B", "A Candidate Key is a minimal superkey that uniquely identifies tuples in a relation.", "Candidate Keys are minimal superkeys."),
    (196, "Key Definitions", "Composite Key definition", "A primary key composed of two or more columns combined together to uniquely identify a record is a:", [{"id":"A","text":"Foreign Key"},{"id":"B","text":"Composite Key"},{"id":"C","text":"Surrogate Key"},{"id":"D","text":"Natural Key"}], "B", "A Composite Key consists of two or more columns that together form a unique identifier.", "Composite Keys combine multiple columns for uniqueness."),
    (197, "Joins", "Matching records only", "Which join returns only rows where matching values exist in both the left and right tables?", [{"id":"A","text":"INNER JOIN"},{"id":"B","text":"LEFT JOIN"},{"id":"C","text":"RIGHT JOIN"},{"id":"D","text":"FULL OUTER JOIN"}], "A", "INNER JOIN returns records where the join predicate matches in both tables.", "INNER JOIN returns only matching rows from both tables."),
    (198, "Joins", "Right table preservation", "Which join returns all rows from the right table and matched rows from the left table?", [{"id":"A","text":"LEFT JOIN"},{"id":"B","text":"RIGHT JOIN"},{"id":"C","text":"INNER JOIN"},{"id":"D","text":"CROSS JOIN"}], "B", "RIGHT JOIN returns all rows from the right table, filling NULLs for unmatched left rows.", "RIGHT JOIN preserves all right-side table rows."),
    (199, "Normalization", "First Normal Form atomic values", "What is the primary requirement of First Normal Form (1NF)?", [{"id":"A","text":"Every attribute must contain atomic, indivisible values with no repeating groups"},{"id":"B","text":"No partial dependencies"},{"id":"C","text":"No transitive dependencies"},{"id":"D","text":"Every determinant must be a candidate key"}], "A", "1NF requires each column to hold atomic (single-valued) data with no multi-valued sets.", "1NF enforces atomicity of all column attributes."),
    (200, "Automated Events", "Database Triggers", "A stored database program that automatically executes in response to INSERT, UPDATE, or DELETE events is a:", [{"id":"A","text":"Stored Procedure"},{"id":"B","text":"Trigger"},{"id":"C","text":"View"},{"id":"D","text":"Cursor"}], "B", "A Trigger is an automated routine that executes when specified DML events occur.", "Triggers fire automatically on data modification events.")
]

SQL_50 = []
for item in sql_specs:
    qid, subtopic, scenario, q_text, opts, ans, exp, kw = item
    SQL_50.append({
        "id": qid,
        "topic": "SQL & DBMS",
        "subtopic": subtopic,
        "difficulty": "Beginner" if qid % 2 == 0 else "Intermediate",
        "scenario": f"Database Management System Assessment (Q{qid}): {scenario}",
        "question": q_text,
        "options": opts,
        "correctOption": ans,
        "explanation": exp,
        "keyTakeaway": kw,
        "companies": ["Accenture", "TCS", "CTS", "IBM", "Capgemini"],
        "tags": ["sql", "dbms", "database", f"q{qid}"]
    })

print(f"Generated {len(SQL_50)} distinct SQL & DBMS questions.")

# =========================================================================
# 4. MS Office & Excel: 50 Questions (Q201 to Q250)
# =========================================================================
office_specs = [
    (201, "Lookup Error", "VLOOKUP missing exact match", "What error code will Excel display when VLOOKUP cannot locate the lookup value in an exact match search?", [{"id":"A","text":"#VALUE!"},{"id":"B","text":"#N/A"},{"id":"C","text":"#REF!"},{"id":"D","text":"#NAME?"}], "B", "#N/A indicates 'Not Available' when a lookup value is not found.", "#N/A means lookup value was not found."),
    (202, "Cell Referencing", "Fixed row and column", "What type of cell reference is '$B$1' where both column and row are locked?", [{"id":"A","text":"Relative Reference"},{"id":"B","text":"Absolute Reference"},{"id":"C","text":"Mixed Reference"},{"id":"D","text":"Circular Reference"}], "B", "$B$1 is an Absolute Reference that does not shift when copied.", "$B$1 locks both column and row."),
    (203, "Shortcuts", "Toggling reference mode", "Which function key toggles between absolute and relative cell referencing styles in Excel formulas?", [{"id":"A","text":"F2"},{"id":"B","text":"F4"},{"id":"C","text":"F9"},{"id":"D","text":"F12"}], "B", "F4 cycles through relative, absolute, and mixed referencing modes.", "F4 toggles dollar sign referencing."),
    (204, "Data Summarization", "Dynamic cross-tab reporting", "Which Excel feature is best suited for multidimensional data summarization without writing formulas?", [{"id":"A","text":"Consolidate Sheets"},{"id":"B","text":"Pivot Table"},{"id":"C","text":"Goal Seek"},{"id":"D","text":"Data Validation"}], "B", "Pivot Tables summarize, aggregate, and slice large data effortlessly.", "Pivot Tables are Excel's core tool for data summarization."),
    (205, "Reference Error", "Deleted referenced column", "Which error appears when a formula references a cell or column that has been deleted?", [{"id":"A","text":"#NULL!"},{"id":"B","text":"#REF!"},{"id":"C","text":"#NAME?"},{"id":"D","text":"#NUM!"}], "B", "#REF! indicates an invalid cell reference due to deleted cells or ranges.", "#REF! means referenced cells were deleted."),
    (206, "VLOOKUP Direction", "Looking up values to the left", "Why does standard VLOOKUP fail when trying to retrieve data located to the left of the lookup column?", [{"id":"A","text":"VLOOKUP only searches numbers"},{"id":"B","text":"VLOOKUP can only search from left to right"},{"id":"C","text":"VLOOKUP requires descending sort"},{"id":"D","text":"VLOOKUP only supports 2 columns"}], "B", "VLOOKUP searches left-to-right only. Use XLOOKUP or INDEX/MATCH for leftward lookups.", "VLOOKUP cannot search to the left of the key column."),
    (207, "Multi-Condition Sum", "Summing with multiple criteria", "Which formula sums values based on multiple independent criteria in Excel?", [{"id":"A","text":"SUMIF"},{"id":"B","text":"SUMIFS"},{"id":"C","text":"COUNTIFS"},{"id":"D","text":"TOTALIF"}], "B", "SUMIFS supports multiple criteria ranges for conditional sums.", "SUMIFS sums based on multiple criteria."),
    (208, "Display Codes", "Column too narrow display", "What does the '######' symbol indicate in an Excel cell?", [{"id":"A","text":"Formula syntax error"},{"id":"B","text":"Column is too narrow to display the formatted number or date"},{"id":"C","text":"Cell is locked"},{"id":"D","text":"Invalid binary encoding"}], "B", "###### appears when the cell column width is too narrow for the formatted content.", "###### indicates column width needs widening."),
    (209, "Shortcuts", "Toggling filter dropdowns", "Which keyboard shortcut toggles AutoFilter drop-downs on and off in Excel?", [{"id":"A","text":"Ctrl + F"},{"id":"B","text":"Ctrl + Shift + L"},{"id":"C","text":"Alt + F4"},{"id":"D","text":"Ctrl + Alt + V"}], "B", "Ctrl + Shift + L toggles AutoFilter drop-down arrows.", "Ctrl + Shift + L toggles AutoFilters."),
    (210, "Visuals", "Dynamic rule-based styling", "Which feature automatically applies fill colors and icons to cells based on specified values or rules?", [{"id":"A","text":"Format Painter"},{"id":"B","text":"Conditional Formatting"},{"id":"C","text":"Data Validation"},{"id":"D","text":"Goal Seek"}], "B", "Conditional Formatting dynamically changes formatting based on cell rules.", "Conditional Formatting applies styles dynamically based on rules."),
    (211, "Text Functions", "Left character extraction", "Which Excel function extracts a specified number of characters from the start of a text string?", [{"id":"A","text":"LEFT"},{"id":"B","text":"RIGHT"},{"id":"C","text":"MID"},{"id":"D","text":"SUBSTRING"}], "A", "LEFT(text, num_chars) extracts characters from the start of a string.", "LEFT extracts characters from the beginning of text."),
    (212, "Text Functions", "Right character extraction", "Which Excel function extracts characters from the end of a text string?", [{"id":"A","text":"LEFT"},{"id":"B","text":"RIGHT"},{"id":"C","text":"MID"},{"id":"D","text":"END"}], "B", "RIGHT(text, num_chars) extracts characters from the end of a string.", "RIGHT extracts characters from the end of text."),
    (213, "Text Functions", "Middle character extraction", "Which Excel function extracts characters from the middle of a text string starting at a specified position?", [{"id":"A","text":"LEFT"},{"id":"B","text":"RIGHT"},{"id":"C","text":"MID"},{"id":"D","text":"SUBSTR"}], "C", "MID(text, start_num, num_chars) extracts characters from any middle position.", "MID extracts text from the middle."),
    (214, "Text Concatenation", "Joining text strings", "Which function or operator combines multiple text strings into one continuous string in Excel?", [{"id":"A","text":"CONCATENATE / &"},{"id":"B","text":"MERGE()"},{"id":"C","text":"UNION()"},{"id":"D","text":"JOIN_TEXT()"}], "A", "CONCATENATE, CONCAT, TEXTJOIN, or the '&' operator joins strings together.", "& or CONCATENATE merges strings together."),
    (215, "Date Functions", "Current date and time", "Which Excel function returns both the current date and current time updated dynamically?", [{"id":"A","text":"TODAY()"},{"id":"B","text":"NOW()"},{"id":"C","text":"DATETIME()"},{"id":"D","text":"CURRENT()"}], "B", "NOW() returns date and time; TODAY() returns date only.", "NOW() returns current date and time."),
    (216, "Date Functions", "Current date only", "Which Excel function returns the current system date without time?", [{"id":"A","text":"TODAY()"},{"id":"B","text":"NOW()"},{"id":"C","text":"DATE()"},{"id":"D","text":"SYSTEM_DATE()"}], "A", "TODAY() returns the current date only.", "TODAY() returns date without time."),
    (217, "Paste Special", "Converting formulas to static values", "Which command replaces live formulas with their evaluated static results?", [{"id":"A","text":"Paste Values"},{"id":"B","text":"Paste Formats"},{"id":"C","text":"Paste Transpose"},{"id":"D","text":"Paste Validation"}], "A", "Paste Values replaces formulas with static evaluated numbers.", "Paste Values removes formulas and keeps results."),
    (218, "Paste Special", "Swapping rows and columns", "Which command converts vertical data columns into horizontal rows and vice versa?", [{"id":"A","text":"Invert"},{"id":"B","text":"Transpose"},{"id":"C","text":"Flip"},{"id":"D","text":"Rotate"}], "B", "Transpose swaps rows and columns in Excel.", "Transpose swaps orientation between rows and columns."),
    (219, "PowerPoint", "Starting presentation from start", "Which function key starts a slide show from the very first slide in PowerPoint?", [{"id":"A","text":"F5"},{"id":"B","text":"Shift + F5"},{"id":"C","text":"F7"},{"id":"D","text":"Ctrl + F5"}], "A", "F5 starts presentation from Slide 1; Shift + F5 starts from current slide.", "F5 starts PowerPoint from Slide 1."),
    (220, "PowerPoint", "Starting presentation from current slide", "Which shortcut starts a slide show from the currently selected slide in PowerPoint?", [{"id":"A","text":"F5"},{"id":"B","text":"Shift + F5"},{"id":"C","text":"Ctrl + F5"},{"id":"D","text":"Alt + F5"}], "B", "Shift + F5 starts from the current active slide.", "Shift + F5 launches slideshow from active slide."),
    (221, "Word", "Batch document personalization", "Which feature in Microsoft Word creates personalized letters or envelopes for hundreds of contacts from an Excel spreadsheet?", [{"id":"A","text":"Mail Merge"},{"id":"B","text":"AutoCorrect"},{"id":"C","text":"Track Changes"},{"id":"D","text":"WordArt"}], "A", "Mail Merge connects Word documents with Excel lists for batch personalization.", "Mail Merge connects Word with Excel recipient lists."),
    (222, "Error Codes", "Division by zero", "Which error appears when a formula attempts to divide a number by zero or an empty cell?", [{"id":"A","text":"#NULL!"},{"id":"B","text":"#DIV/0!"},{"id":"C","text":"#VALUE!"},{"id":"D","text":"#NUM!"}], "B", "#DIV/0! occurs when a formula attempts division by zero.", "#DIV/0! represents division by zero."),
    (223, "Error Codes", "Data type mismatch", "Which error occurs when a formula expects a number but finds text in the referenced cell?", [{"id":"A","text":"#VALUE!"},{"id":"B","text":"#N/A"},{"id":"C","text":"#REF!"},{"id":"D","text":"#NULL!"}], "A", "#VALUE! indicates a data type mismatch (e.g. adding text to a number).", "#VALUE! means wrong operand or data type."),
    (224, "Error Codes", "Formula name misspelling", "Which error appears when Excel does not recognize text in a formula (such as typing =SUMM instead of =SUM)?", [{"id":"A","text":"#NAME?"},{"id":"B","text":"#VALUE!"},{"id":"C","text":"#REF!"},{"id":"D","text":"#N/A"}], "A", "#NAME? indicates an unrecognized formula name or unquoted text string.", "#NAME? means formula name is misspelled or invalid."),
    (225, "Counting", "Counting non-blank cells", "Which Excel function counts all cells containing numbers, text, errors, or booleans (any non-blank cell)?", [{"id":"A","text":"COUNT"},{"id":"B","text":"COUNTA"},{"id":"C","text":"COUNTBLANK"},{"id":"D","text":"COUNTIF"}], "B", "COUNTA counts all non-empty cells.", "COUNTA counts all non-empty cells."),
    (226, "Counting", "Counting numbers only", "Which Excel function counts only cells that contain numeric values?", [{"id":"A","text":"COUNT"},{"id":"B","text":"COUNTA"},{"id":"C","text":"COUNTNUM"},{"id":"D","text":"NUMBERS"}], "A", "COUNT counts only cells with numeric values.", "COUNT only counts numbers."),
    (227, "Counting", "Single condition count", "Which function counts cells in a range that meet a single specified condition?", [{"id":"A","text":"COUNT"},{"id":"B","text":"COUNTIF"},{"id":"C","text":"COUNTIFS"},{"id":"D","text":"COUNTA"}], "B", "COUNTIF counts cells satisfying one condition.", "COUNTIF counts matches for a single condition."),
    (228, "Counting", "Multiple condition count", "Which function counts cells that satisfy multiple criteria across different ranges?", [{"id":"A","text":"COUNTIF"},{"id":"B","text":"COUNTIFS"},{"id":"C","text":"COUNTMULTI"},{"id":"D","text":"TOTALIF"}], "B", "COUNTIFS evaluates multiple criteria across ranges.", "COUNTIFS counts matching multiple criteria."),
    (229, "Averaging", "Conditional average", "Which function calculates the average of cells that meet multiple specified criteria?", [{"id":"A","text":"AVG()"},{"id":"B","text":"AVERAGEIFS()"},{"id":"C","text":"MEANIFS()"},{"id":"D","text":"SUMIFS()"}], "B", "AVERAGEIFS calculates the average for cells matching multiple criteria.", "AVERAGEIFS averages cells meeting multiple conditions."),
    (230, "Validation", "Dropdown selection lists", "Which Excel feature creates interactive drop-down selection lists in worksheet cells to restrict user inputs?", [{"id":"A","text":"Conditional Formatting"},{"id":"B","text":"Data Validation"},{"id":"C","text":"Pivot Table"},{"id":"D","text":"Text to Columns"}], "B", "Data Validation allows creating dropdown menus and setting input constraints.", "Data Validation creates dropdown lists and restricts cell input."),
    (231, "Shortcuts", "Find and Replace dialog", "Which keyboard shortcut opens the Find and Replace dialog directly in Excel and Word?", [{"id":"A","text":"Ctrl + F"},{"id":"B","text":"Ctrl + H"},{"id":"C","text":"Ctrl + R"},{"id":"D","text":"Ctrl + G"}], "B", "Ctrl + H opens the Find and Replace dialog.", "Ctrl + H opens Find and Replace."),
    (232, "Shortcuts", "Find dialog", "Which keyboard shortcut opens the standard Find dialog in Microsoft Office applications?", [{"id":"A","text":"Ctrl + F"},{"id":"B","text":"Ctrl + H"},{"id":"C","text":"Ctrl + S"},{"id":"D","text":"Ctrl + P"}], "A", "Ctrl + F opens the Find dialog.", "Ctrl + F opens Find."),
    (233, "Shortcuts", "Edit active cell", "Which keyboard key enables direct in-cell editing at the end of the active cell's contents?", [{"id":"A","text":"F1"},{"id":"B","text":"F2"},{"id":"C","text":"F4"},{"id":"D","text":"F5"}], "B", "F2 puts the active cell into edit mode.", "F2 edits the active cell."),
    (234, "Shortcuts", "New workbook", "Which shortcut creates a new blank workbook in Microsoft Excel?", [{"id":"A","text":"Ctrl + O"},{"id":"B","text":"Ctrl + N"},{"id":"C","text":"Ctrl + W"},{"id":"D","text":"Ctrl + T"}], "B", "Ctrl + N creates a new blank document or workbook.", "Ctrl + N creates a new workbook."),
    (235, "Shortcuts", "Save file", "Which shortcut saves the active document or workbook?", [{"id":"A","text":"Ctrl + S"},{"id":"B","text":"Ctrl + P"},{"id":"C","text":"Ctrl + A"},{"id":"D","text":"Ctrl + D"}], "A", "Ctrl + S saves the active document.", "Ctrl + S saves files."),
    (236, "Shortcuts", "Undo action", "Which shortcut reverses the last action in Office applications?", [{"id":"A","text":"Ctrl + Y"},{"id":"B","text":"Ctrl + Z"},{"id":"C","text":"Ctrl + X"},{"id":"D","text":"Ctrl + U"}], "B", "Ctrl + Z undos the last action.", "Ctrl + Z undos actions."),
    (237, "Shortcuts", "Redo action", "Which shortcut repeats or redos the last undone action?", [{"id":"A","text":"Ctrl + Z"},{"id":"B","text":"Ctrl + Y"},{"id":"C","text":"Ctrl + R"},{"id":"D","text":"Ctrl + J"}], "B", "Ctrl + Y redos the last undone action.", "Ctrl + Y redos actions."),
    (238, "Charts", "Visualizing time trends", "Which chart type is best suited for showing continuous trends over time (e.g. monthly revenue)?", [{"id":"A","text":"Pie Chart"},{"id":"B","text":"Line Chart"},{"id":"C","text":"Scatter Plot"},{"id":"D","text":"Radar Chart"}], "B", "Line charts show changes and trends over continuous time intervals.", "Line charts visualize trends over time."),
    (239, "Charts", "Categorical comparisons", "Which chart type is ideal for comparing discrete numerical values across categories (e.g. sales by rep)?", [{"id":"A","text":"Column / Bar Chart"},{"id":"B","text":"Pie Chart"},{"id":"C","text":"Area Chart"},{"id":"D","text":"Doughnut Chart"}], "A", "Column/Bar charts compare discrete categories side by side.", "Bar/Column charts compare categorical values."),
    (240, "Charts", "Proportions of a total", "Which chart type shows the proportional breakdown of categories making up 100% of a whole?", [{"id":"A","text":"Line Chart"},{"id":"B","text":"Pie Chart"},{"id":"C","text":"Scatter Chart"},{"id":"D","text":"Histogram"}], "B", "Pie charts show proportional shares of a total 100%.", "Pie charts show percentage parts of a whole."),
    (241, "File Formats", "Standard workbook extension", "What is the default file extension for modern standard Microsoft Excel workbooks?", [{"id":"A","text":".xls"},{"id":"B","text":".xlsx"},{"id":"C","text":".xlsm"},{"id":"D","text":".csv"}], "B", ".xlsx is the XML-based format for modern Excel workbooks.", ".xlsx is the standard modern Excel format."),
    (242, "File Formats", "Macro-enabled workbook", "What is the file extension for an Excel workbook that contains embedded VBA macros?", [{"id":"A","text":".xlsx"},{"id":"B","text":".xlsm"},{"id":"C","text":".xltx"},{"id":"D","text":".xlsb"}], "B", ".xlsm is the macro-enabled workbook format.", ".xlsm supports embedded macros."),
    (243, "Automation", "Macro programming language", "Which programming language is embedded inside Microsoft Office for writing automation macros?", [{"id":"A","text":"Python"},{"id":"B","text":"VBA (Visual Basic for Applications)"},{"id":"C","text":"JavaScript"},{"id":"D","text":"C#"}], "B", "VBA is the built-in programming language for Office macros.", "VBA powers Excel and Office macros."),
    (244, "Worksheet Management", "Inserting new worksheet", "Which shortcut inserts a new worksheet into an Excel workbook?", [{"id":"A","text":"Ctrl + W"},{"id":"B","text":"Shift + F11"},{"id":"C","text":"Alt + N"},{"id":"D","text":"Ctrl + F1"}], "B", "Shift + F11 inserts a new worksheet.", "Shift + F11 inserts a new sheet."),
    (245, "Formatting Tools", "Format Painter", "Which tool copies all visual formatting (font, color, borders) from one cell and applies it to another?", [{"id":"A","text":"Format Painter"},{"id":"B","text":"Data Validation"},{"id":"C","text":"AutoFill"},{"id":"D","text":"Styles Menu"}], "A", "Format Painter copies visual formatting across cells.", "Format Painter duplicates styling across cells."),
    (246, "Data Tools", "Splitting delimited text", "Which Excel tool splits a column of comma-separated or space-separated values into multiple columns?", [{"id":"A","text":"Flash Fill"},{"id":"B","text":"Text to Columns"},{"id":"C","text":"Consolidate"},{"id":"D","text":"Remove Duplicates"}], "B", "Text to Columns separates delimited text into separate columns.", "Text to Columns splits delimited strings into columns."),
    (247, "Word Shortcuts", "Center alignment", "Which keyboard shortcut centers paragraph text in Microsoft Word?", [{"id":"A","text":"Ctrl + C"},{"id":"B","text":"Ctrl + E"},{"id":"C","text":"Ctrl + L"},{"id":"D","text":"Ctrl + R"}], "B", "Ctrl + E centers text in Word.", "Ctrl + E centers text alignment."),
    (248, "Word Shortcuts", "Bold styling", "Which keyboard shortcut applies Bold formatting to selected text?", [{"id":"A","text":"Ctrl + B"},{"id":"B","text":"Ctrl + I"},{"id":"C","text":"Ctrl + U"},{"id":"D","text":"Ctrl + D"}], "A", "Ctrl + B toggles bold formatting.", "Ctrl + B bolds text."),
    (249, "Email Terminology", "Blind Carbon Copy", "What does 'BCC' stand for in email clients like Microsoft Outlook?", [{"id":"A","text":"Backup Carbon Copy"},{"id":"B","text":"Blind Carbon Copy"},{"id":"C","text":"Batch Communication Channel"},{"id":"D","text":"Broad Carbon Connect"}], "B", "BCC stands for Blind Carbon Copy.", "BCC stands for Blind Carbon Copy."),
    (250, "Email Etiquette", "Hiding recipient addresses", "When sending an announcement to 500 external clients where email addresses must remain confidential from one another, which field should be used?", [{"id":"A","text":"TO"},{"id":"B","text":"CC"},{"id":"C","text":"BCC"},{"id":"D","text":"Subject"}], "C", "BCC hides recipient email addresses from other recipients.", "Use BCC to keep recipient addresses private.")
]

OFFICE_50 = []
for item in office_specs:
    qid, subtopic, scenario, q_text, opts, ans, exp, kw = item
    OFFICE_50.append({
        "id": qid,
        "topic": "MS Office & Excel",
        "subtopic": subtopic,
        "difficulty": "Beginner" if qid % 2 == 0 else "Intermediate",
        "scenario": f"MS Office & Business Application Assessment (Q{qid}): {scenario}",
        "question": q_text,
        "options": opts,
        "correctOption": ans,
        "explanation": exp,
        "keyTakeaway": kw,
        "companies": ["Accenture", "TCS", "CTS", "IBM", "Capgemini"],
        "tags": ["excel", "msoffice", "productivity", f"q{qid}"]
    })

print(f"Generated {len(OFFICE_50)} distinct MS Office & Excel questions.")

# Combine all 300 Questions:
# Q1 - Q30:   MCQ_DATA_RAW (30 questions: Networks, OS, Java)
# Q31 - Q90:  MCQ_PART2 (60 questions: Python, OOPS, AI, ML, Cloud, Security)
# Q91 - Q150: PSEUDOCODE_60 (60 questions: Bitwise, Loops, Recursion)
# Q151 - Q200: SQL_50 (50 questions: Joins, ACID, Normalization, Constraints)
# Q201 - Q250: OFFICE_50 (50 questions: VLOOKUP, Pivot, Referencing, Shortcuts)
# Q251 - Q300: MCQS_251_300 (50 questions: User's exact final set)
FULL_300 = MCQ_DATA_RAW + MCQ_PART2 + PSEUDOCODE_60 + SQL_50 + OFFICE_50 + MCQS_251_300
print(f"Total full collection count: {len(FULL_300)}")
assert len(FULL_300) == 300, f"Expected exactly 300 questions, got {len(FULL_300)}"

# Verify uniqueness
seen_q = set()
for q in FULL_300:
    q_norm = q["question"].strip().lower()
    assert q_norm not in seen_q, f"Duplicate found in question {q['id']}: {q['question']}"
    seen_q.add(q_norm)

print("All 300 questions are verified 100% UNIQUE!")
