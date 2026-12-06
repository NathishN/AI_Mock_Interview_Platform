import json
import re
from pathlib import Path
from app.scripts.dsa_metadata import (
    patterns_meta,
    cheat_sheet_items,
    strategy_60_days,
    daily_schedule,
    solving_rules,
    java_concepts
)
from app.scripts.build_all_150_questions import ALL_QUESTIONS_RAW, TOP_25_IDS, get_tier
from app.scripts.questions_31_to_80 import QUESTIONS_31_TO_80
from app.scripts.questions_81_to_150 import QUESTIONS_81_TO_150

# Combine all 150 questions
ALL_150 = ALL_QUESTIONS_RAW + QUESTIONS_31_TO_80 + QUESTIONS_81_TO_150
print(f"Total compiled questions: {len(ALL_150)}")

# Map pattern id to pattern meta
pattern_dict = {p["id"]: p for p in patterns_meta}

formatted_questions = []

for q in ALL_150:
    qid, title, pat_id, diff, desc, io_ex, brute, opt, time_c, space_c, java_c, clue, comps = q
    pat = pattern_dict[pat_id]
    slug = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')
    
    formatted_questions.append({
        "id": qid,
        "title": title,
        "slug": slug,
        "patternId": pat_id,
        "patternName": pat["name"],
        "patternImportance": pat["importance"],
        "difficulty": diff,
        "tier": get_tier(qid),
        "isTop25": qid in TOP_25_IDS,
        "companies": comps,
        "leetcodeUrl": f"https://leetcode.com/problem-list/top-interview-questions/?search={slug}",
        "description": desc,
        "inputOutput": io_ex,
        "bruteForce": {
            "approach": brute,
            "timeComplexity": "O(N^2)" if "O(N^2)" in brute else "O(2^N)" if "O(2^N)" in brute else "O(N log N)" if "log" in brute else "O(N)",
            "spaceComplexity": "O(N)" if "O(N)" in brute else "O(1)"
        },
        "optimized": {
            "pattern": pat["name"],
            "approach": opt,
            "timeComplexity": time_c,
            "spaceComplexity": space_c
        },
        "timeComplexity": time_c,
        "spaceComplexity": space_c,
        "patternsToMaster": pat["patternsToMaster"],
        "clue": clue,
        "javaCode": java_c,
        "variations": [
            f"Solve {title} in a stream/real-time setting",
            f"Analyze trade-offs if auxiliary memory is strictly O(1)",
            f"Discuss edge cases with duplicates and negative values"
        ]
    })

# Verify 150 questions
assert len(formatted_questions) == 150, f"Expected 150, got {len(formatted_questions)}"
print("Validation passed: exactly 150 questions verified!")

# Write TypeScript file for Frontend
ts_content = f"""// Ultimate 150 DSA Interview Preparation Sheet
// Curated from NeetCode 75/150, GFG 160, LeetCode Top 150, Striver SDE/A2Z

export interface BruteForceApproach {{
  approach: string;
  timeComplexity: string;
  spaceComplexity: string;
}}

export interface OptimizedApproach {{
  pattern: string;
  approach: string;
  timeComplexity: string;
  spaceComplexity: string;
}}

export interface DSAQuestion {{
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
}}

export interface DSAPatternMeta {{
  id: number;
  name: string;
  importance: string;
  range: string;
  description: string;
  patternsToMaster: string[];
  javaConcepts: string;
}}

export interface DSACheatSheetItem {{
  clue: string;
  pattern: string;
}}

export interface DSAStrategyBlock {{
  days: string;
  topic: string;
  count: number;
  patternId: number;
}}

export interface DSADailySchedule {{
  activity: string;
  time: string;
  desc: string;
}}

export interface DSASolvingRule {{
  step: number;
  title: string;
  desc: string;
}}

export interface DSAJavaConcept {{
  concept: string;
  usage: string;
  codeSnippet: string;
}}

export const TOP_25_DSA_IDS: number[] = {json.dumps(sorted(list(TOP_25_IDS)))};

export const DSA_PATTERNS: DSAPatternMeta[] = {json.dumps(patterns_meta, indent=2)};

export const DSA_CHEAT_SHEET: DSACheatSheetItem[] = {json.dumps(cheat_sheet_items, indent=2)};

export const DSA_60_DAYS_STRATEGY: DSAStrategyBlock[] = {json.dumps(strategy_60_days, indent=2)};

export const DSA_DAILY_SCHEDULE: DSADailySchedule[] = {json.dumps(daily_schedule, indent=2)};

export const DSA_SOLVING_RULES: DSASolvingRule[] = {json.dumps(solving_rules, indent=2)};

export const DSA_JAVA_CONCEPTS: DSAJavaConcept[] = {json.dumps(java_concepts, indent=2)};

export const DSA_QUESTIONS: DSAQuestion[] = {json.dumps(formatted_questions, indent=2)};
"""

frontend_data_dir = Path("D:/interviewace-phase2-ab/interviewace/frontend/src/data")
frontend_data_dir.mkdir(parents=True, exist_ok=True)
target_ts_file = frontend_data_dir / "dsaQuestions.ts"
target_ts_file.write_text(ts_content, encoding="utf-8")
print(f"Successfully generated TypeScript data file at: {target_ts_file} (size: {target_ts_file.stat().st_size} bytes)")

# Now seed into Backend SQLite Database
try:
    from app.db.session import SessionLocal
    from app.models.question import Question, question_fingerprint
    
    db = SessionLocal()
    inserted = 0
    updated = 0
    
    for q in formatted_questions:
        q_id = f"dsa-{q['id']:03d}"
        q_text = f"[{q['patternName']}] {q['title']}: {q['description']}"
        fp = question_fingerprint(q_text)
        
        existing = db.query(Question).filter(Question.id == q_id).first()
        if not existing:
            existing = db.query(Question).filter(Question.question_hash == fp).first()
            
        tags = [
            "dsa-150",
            "dsa-sheet",
            f"pattern-{q['patternId']}",
            f"tier-{q['tier']}",
            q['difficulty'].lower(),
            q['patternName'].lower().replace(' ', '-')
        ]
        if q["isTop25"]:
            tags.append("top-25")
            tags.append("must-master")
        for comp in q["companies"]:
            tags.append(comp.lower().replace(' ', '-'))
            
        ref_ans = f"OPTIMAL APPROACH ({q['optimized']['pattern']}):\n{q['optimized']['approach']}\n\nJAVA SOLUTION:\n```java\n{q['javaCode']}\n```\n\nCOMPLEXITY:\nTime: {q['timeComplexity']}, Space: {q['spaceComplexity']}"
        
        diff_label = "Beginner" if q["difficulty"] == "Easy" else "Intermediate" if q["difficulty"] == "Medium" else "Advanced"
        
        if existing:
            existing.question = q_text
            existing.category = "Coding"
            existing.subcategory = q["patternName"]
            existing.difficulty = diff_label
            existing.reference_answer = ref_ans
            existing.key_points = [f"Pattern: {q['patternName']}", f"Signal: {q['clue']}", f"Time: {q['timeComplexity']}", f"Space: {q['spaceComplexity']}"]
            existing.common_mistakes = [f"Brute force approach was: {q['bruteForce']['approach']}"]
            existing.follow_up_questions = q["variations"]
            existing.tags = list(set(existing.tags + tags))
            updated += 1
        else:
            new_q = Question(
                id=q_id,
                category="Coding",
                subcategory=q["patternName"],
                difficulty=diff_label,
                question=q_text,
                question_hash=fp,
                target_roles=["Software Development Engineer", "Java Developer", "Backend Engineer"],
                interview_stage=["Technical Round", "Coding Interview", "Online Assessment"],
                reference_answer=ref_ans,
                key_points=[f"Pattern: {q['patternName']}", f"Signal: {q['clue']}", f"Time: {q['timeComplexity']}", f"Space: {q['spaceComplexity']}"],
                evaluation_criteria=["Pattern Identification", "Time & Space Complexity", "Java Implementation", "Edge Case Handling"],
                common_mistakes=[f"Brute force approach was: {q['bruteForce']['approach']}"],
                follow_up_questions=q["variations"],
                tags=tags,
                is_active=True
            )
            db.add(new_q)
            inserted += 1
            
    db.commit()
    db.close()
    print(f"Backend DB Seeding Complete: {inserted} questions inserted, {updated} updated.")
except Exception as e:
    print(f"Note: Backend seeding failed or skipped: {e}")
