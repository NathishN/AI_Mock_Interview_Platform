"""
compile_and_seed_mcqs.py
Compiles all 300 technical MCQs across all high-yield recruitment domains:
- 1 to 90: Computer Networks, OS, Java, Python, OOPS, AI, Machine Learning, Cloud, Cyber Security
- 91 to 150: Pseudocode & Bitwise Output Tracing
- 151 to 200: SQL & DBMS
- 201 to 250: MS Office & Excel Scenario Questions
- 251 to 300: High-Yield Final Group (OOPs & Java, OS, CN, Cloud, Cyber Security)

Writes frontend/src/data/technicalMCQData.ts and seeds SQLite database.
"""

import json
from pathlib import Path
from app.scripts.generate_technical_mcq_data import TOPICS_META
from app.scripts.generate_rich_mcqs import FULL_300

ALL_MCQS = FULL_300
print(f"Total compiled Technical MCQs: {len(ALL_MCQS)}")
assert len(ALL_MCQS) == 300, f"Expected exactly 300 questions, got {len(ALL_MCQS)}"

# Count by topic
topic_counts = {}
for q in ALL_MCQS:
    topic_counts[q["topic"]] = topic_counts.get(q["topic"], 0) + 1
print("Topic breakdown:", topic_counts)

# Generate TypeScript file for Frontend
ts_content = f"""// Technical MCQs Data (Scenario & Application Based)
// Covering Computer Networks, Operating Systems, Java, Python, OOPS, AI, Machine Learning, Cloud Computing, Cyber Security, Pseudocode, SQL & DBMS, MS Office & Excel

export type MCQTopic =
  | 'Computer Networks'
  | 'Operating Systems'
  | 'Java'
  | 'Python'
  | 'OOPS'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Cloud Computing'
  | 'Cyber Security'
  | 'Pseudocode'
  | 'SQL & DBMS'
  | 'MS Office & Excel';

export interface MCQOption {{
  id: string; // 'A' | 'B' | 'C' | 'D'
  text: string;
}}

export interface TechnicalMCQ {{
  id: number;
  topic: MCQTopic;
  subtopic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  scenario: string;
  question: string;
  options: MCQOption[];
  correctOption: string;
  explanation: string;
  keyTakeaway: string;
  companies: string[];
  tags: string[];
}}

export interface MCQTopicMeta {{
  id: string;
  name: MCQTopic;
  description: string;
  badgeColor: string;
  icon: string;
}}

export const MCQ_TOPICS_META: MCQTopicMeta[] = {json.dumps(TOPICS_META, indent=2)};

export const TECHNICAL_MCQS: TechnicalMCQ[] = {json.dumps(ALL_MCQS, indent=2)};
"""

target_file = Path("D:/interviewace-phase2-ab/interviewace/frontend/src/data/technicalMCQData.ts")
target_file.write_text(ts_content, encoding="utf-8")
print(f"Wrote frontend TypeScript data file to {target_file} (size: {target_file.stat().st_size} bytes)")

# Seed into Backend SQLite Database
try:
    from app.db.session import SessionLocal
    from app.models.question import Question, question_fingerprint
    
    db = SessionLocal()
    inserted = 0
    updated = 0
    
    for q in ALL_MCQS:
        q_id = f"mcq-{q['id']:03d}"
        q_text = f"[{q['topic']} - {q['subtopic']}] {q['scenario']}\n\nQuestion: {q['question']}"
        fp = question_fingerprint(q_text)
        
        existing = db.query(Question).filter(Question.id == q_id).first()
        if not existing:
            existing = db.query(Question).filter(Question.question_hash == fp).first()
            
        tags = [
            "technical-mcq",
            "mcq",
            "placement-prep",
            q["topic"].lower().replace(" ", "-").replace("&", "and"),
            q["difficulty"].lower()
        ] + [c.lower().replace(" ", "-") for c in q["companies"]] + q["tags"]
        
        options_formatted = "\n".join([f"{opt['id']}. {opt['text']}" for opt in q["options"]])
        ref_ans = f"CORRECT OPTION: ({q['correctOption']})\n\nOPTIONS:\n{options_formatted}\n\nEXPLANATION:\n{q['explanation']}\n\nKEY TAKEAWAY:\n{q['keyTakeaway']}"
        
        if existing:
            existing.question = q_text
            existing.category = "Technical MCQs"
            existing.subcategory = q["topic"]
            existing.difficulty = q["difficulty"]
            existing.reference_answer = ref_ans
            existing.key_points = [f"Topic: {q['topic']}", f"Key Takeaway: {q['keyTakeaway']}", f"Correct Option: {q['correctOption']}"]
            existing.evaluation_criteria = ["Conceptual Understanding", "Application Reasoning", "Elimination of Distractors"]
            existing.tags = list(set(existing.tags + tags))
            updated += 1
        else:
            new_q = Question(
                id=q_id,
                category="Technical MCQs",
                subcategory=q["topic"],
                difficulty=q["difficulty"],
                question=q_text,
                question_hash=fp,
                target_roles=["Software Engineer", "Systems Engineer", "Backend Developer", "DevOps Engineer", "Data Analyst"],
                interview_stage=["Online Assessment", "Technical Screening", "MCQ Round"],
                reference_answer=ref_ans,
                key_points=[f"Topic: {q['topic']}", f"Key Takeaway: {q['keyTakeaway']}", f"Correct Option: {q['correctOption']}"],
                evaluation_criteria=["Conceptual Understanding", "Application Reasoning", "Elimination of Distractors"],
                common_mistakes=["Choosing theoretical definitions over production constraints"],
                follow_up_questions=[f"How would this apply in a high-concurrency production setting for {q['topic']}?"],
                tags=tags,
                is_active=True
            )
            db.add(new_q)
            inserted += 1
            
    db.commit()
    db.close()
    print(f"Backend DB Seeding: {inserted} MCQs inserted, {updated} updated.")
except Exception as e:
    print(f"Note: Backend seeding error: {e}")
