import sqlite3
from app.scripts.generate_rich_mcqs import FULL_300
from app.db.session import SessionLocal
from app.models.question import Question, question_fingerprint

db = SessionLocal()

# Delete any old mcq questions to ensure clean state
deleted = db.query(Question).filter(Question.id.like("mcq-%")).delete(synchronize_session=False)
db.commit()
print(f"Deleted {deleted} prior MCQ records for clean sync.")

inserted = 0
for q in FULL_300:
    q_id = f"mcq-{q['id']:03d}"
    q_text = f"[{q['topic']} - {q['subtopic']}] {q['scenario']}\n\nQuestion: {q['question']}"
    fp = question_fingerprint(q_text)
    
    tags = [
        "technical-mcq",
        "mcq",
        "placement-prep",
        q["topic"].lower().replace(" ", "-").replace("&", "and"),
        q["difficulty"].lower()
    ] + [c.lower().replace(" ", "-") for c in q["companies"]] + q["tags"]
    
    options_formatted = "\n".join([f"{opt['id']}. {opt['text']}" for opt in q["options"]])
    ref_ans = f"CORRECT OPTION: ({q['correctOption']})\n\nOPTIONS:\n{options_formatted}\n\nEXPLANATION:\n{q['explanation']}\n\nKEY TAKEAWAY:\n{q['keyTakeaway']}"
    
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
print(f"Successfully inserted all {inserted} MCQs (mcq-001 through mcq-300).")
