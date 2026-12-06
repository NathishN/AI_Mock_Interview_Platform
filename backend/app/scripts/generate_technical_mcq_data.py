"""
generate_technical_mcq_data.py
Generates comprehensive application-based technical MCQs across 9 topics:
1. Computer Networks
2. Operating Systems
3. Java
4. Python
5. OOPS
6. Artificial Intelligence
7. Machine Learning
8. Cloud Computing
9. Cyber Security

Generates frontend/src/data/technicalMCQData.ts and seeds the SQLite database.
"""

import json
from pathlib import Path

TOPICS_META = [
    {
        "id": "cn",
        "name": "Computer Networks",
        "description": "Protocols, TCP/UDP transport mechanics, routing, DNS, latency, HTTP/2/3, and network troubleshooting.",
        "badgeColor": "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-blue-200 dark:border-blue-800",
        "icon": "Network"
    },
    {
        "id": "os",
        "name": "Operating Systems",
        "description": "Concurrency, scheduling, deadlock detection, memory management, page replacement, and system calls.",
        "badgeColor": "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
        "icon": "Cpu"
    },
    {
        "id": "java",
        "name": "Java",
        "description": "JVM memory model, collections, garbage collection, multithreading, stream pipelines, and exception handling.",
        "badgeColor": "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-800",
        "icon": "Coffee"
    },
    {
        "id": "python",
        "name": "Python",
        "description": "GIL execution, memory references, decorators, generators, asynchronous I/O, and data structure internals.",
        "badgeColor": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
        "icon": "Terminal"
    },
    {
        "id": "oops",
        "name": "OOPS",
        "description": "Design patterns, SOLID principles, polymorphism dispatch, composition vs inheritance, and class modeling.",
        "badgeColor": "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 border-purple-200 dark:border-purple-800",
        "icon": "Layers"
    },
    {
        "id": "ai",
        "name": "Artificial Intelligence",
        "description": "Heuristic search, A* algorithm, Alpha-Beta pruning, CSP backtracking, and state-space planning.",
        "badgeColor": "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800",
        "icon": "Brain"
    },
    {
        "id": "ml",
        "name": "Machine Learning",
        "description": "Loss functions, bias-variance tradeoff, metric selection under imbalance, regularization, and overfitting prevention.",
        "badgeColor": "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-800",
        "icon": "BarChart3"
    },
    {
        "id": "cloud",
        "name": "Cloud Computing",
        "description": "Serverless architectures, elasticity, circuit breakers, caching tiers, high availability, and RTO/RPO disaster recovery.",
        "badgeColor": "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300 border-sky-200 dark:border-sky-800",
        "icon": "Cloud"
    },
    {
        "id": "security",
        "name": "Cyber Security",
        "description": "SQL injection, XSS defense, CSRF mitigation, token vulnerabilities, cryptographic hashing, and Zero Trust access.",
        "badgeColor": "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 border-red-200 dark:border-red-800",
        "icon": "ShieldAlert"
    },
    {
        "id": "pseudocode",
        "name": "Pseudocode",
        "description": "Bitwise operations (&, |, ^, <<, >>), output tracing, nested loops, recursion trees, and short-circuit logic.",
        "badgeColor": "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300 border-violet-200 dark:border-violet-800",
        "icon": "FileCode2"
    },
    {
        "id": "sql",
        "name": "SQL & DBMS",
        "description": "Joins, GROUP BY/HAVING, ACID transactions, normalization (1NF-BCNF), clustered indexing, and constraints.",
        "badgeColor": "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300 border-teal-200 dark:border-teal-800",
        "icon": "Database"
    },
    {
        "id": "msoffice",
        "name": "MS Office & Excel",
        "description": "VLOOKUP/XLOOKUP, Pivot Tables, $A$1 absolute references, conditional formatting, error codes, and shortcuts.",
        "badgeColor": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
        "icon": "Sheet"
    }
]

print("Topics structured.")
