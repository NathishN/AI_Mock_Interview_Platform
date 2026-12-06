"""Production Database Seeder
Idempotently seeds all question tracks into the configured SQL database (PostgreSQL or SQLite)
without touching any frontend filesystem paths. Safe to run inside Docker/Render/Railway containers.
"""

import logging

from app.db.session import SessionLocal
from app.models.question import Question, question_fingerprint

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("seed_production")


def seed_dsa_150() -> tuple[int, int]:
    from app.scripts.dsa_metadata import patterns_meta
    from app.scripts.build_all_150_questions import ALL_QUESTIONS_RAW, TOP_25_IDS, get_tier
    from app.scripts.questions_31_to_80 import QUESTIONS_31_TO_80
    from app.scripts.questions_81_to_150 import QUESTIONS_81_TO_150

    all_150 = ALL_QUESTIONS_RAW + QUESTIONS_31_TO_80 + QUESTIONS_81_TO_150
    pattern_dict = {p["id"]: p for p in patterns_meta}

    inserted = 0
    skipped = 0
    with SessionLocal() as db:
        for q in all_150:
            qid, title, pat_id, diff, desc, _io_ex, brute, opt, time_c, space_c, java_c, clue, comps = q
            pat = pattern_dict[pat_id]
            q_id = f"dsa-{qid:03d}"
            q_text = f"[{pat['name']}] {title}: {desc}"
            fp = question_fingerprint(q_text)

            existing = db.query(Question).filter((Question.id == q_id) | (Question.question_hash == fp)).first()
            if existing:
                skipped += 1
                continue

            tags = [
                "dsa-150",
                "dsa-sheet",
                f"pattern-{pat_id}",
                f"tier-{get_tier(qid)}",
                diff.lower(),
                pat["name"].lower().replace(" ", "-"),
            ]
            if qid in TOP_25_IDS:
                tags.extend(["top-25", "must-master"])
            tags.extend(c.lower().replace(" ", "-") for c in comps)

            ref_ans = (
                f"OPTIMAL APPROACH ({pat['name']}):\n{opt}\n\n"
                f"JAVA SOLUTION:\n```java\n{java_c}\n```\n\n"
                f"COMPLEXITY:\nTime: {time_c}, Space: {space_c}"
            )
            diff_label = "Beginner" if diff == "Easy" else "Intermediate" if diff == "Medium" else "Advanced"

            db.add(
                Question(
                    id=q_id,
                    category="Coding",
                    subcategory=pat["name"],
                    difficulty=diff_label,
                    question=q_text,
                    question_hash=fp,
                    target_roles=["Software Development Engineer", "Java Developer", "Backend Engineer"],
                    interview_stage=["Technical Round", "Coding Interview", "Online Assessment"],
                    reference_answer=ref_ans,
                    key_points=[f"Pattern: {pat['name']}", f"Signal: {clue}", f"Time: {time_c}", f"Space: {space_c}"],
                    evaluation_criteria=["Pattern Identification", "Time & Space Complexity", "Java Implementation", "Edge Case Handling"],
                    common_mistakes=[f"Brute force approach was: {brute}"],
                    follow_up_questions=[
                        f"Solve {title} in a stream/real-time setting",
                        "Analyze trade-offs if auxiliary memory is strictly O(1)",
                    ],
                    tags=list(dict.fromkeys(tags)),
                    is_active=True,
                )
            )
            inserted += 1
        db.commit()
    return inserted, skipped


def seed_mcqs_300() -> tuple[int, int]:
    from app.scripts.generate_rich_mcqs import FULL_300

    inserted = 0
    skipped = 0
    with SessionLocal() as db:
        for q in FULL_300:
            q_id = f"mcq-{q['id']:03d}"
            q_text = f"[{q['topic']} - {q['subtopic']}] {q['scenario']}\n\nQuestion: {q['question']}"
            fp = question_fingerprint(q_text)

            existing = db.query(Question).filter((Question.id == q_id) | (Question.question_hash == fp)).first()
            if existing:
                skipped += 1
                continue

            tags = (
                [
                    "technical-mcq",
                    "mcq",
                    "placement-prep",
                    q["topic"].lower().replace(" ", "-").replace("&", "and"),
                    q["difficulty"].lower(),
                ]
                + [c.lower().replace(" ", "-") for c in q["companies"]]
                + q["tags"]
            )
            options_formatted = "\n".join([f"{opt['id']}. {opt['text']}" for opt in q["options"]])
            ref_ans = (
                f"CORRECT OPTION: ({q['correctOption']})\n\n"
                f"OPTIONS:\n{options_formatted}\n\n"
                f"EXPLANATION:\n{q['explanation']}\n\n"
                f"KEY TAKEAWAY:\n{q['keyTakeaway']}"
            )

            db.add(
                Question(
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
                    tags=list(dict.fromkeys(tags)),
                    is_active=True,
                )
            )
            inserted += 1
        db.commit()
    return inserted, skipped


def run_all() -> None:
    try:
        from app.scripts.seed_full_master_bank import run as run_master
        run_master()
    except Exception as exc:
        log.warning(f"Master bank seed warning: {exc}")

    try:
        from app.scripts.seed_aptitude_150 import run as run_aptitude
        run_aptitude()
    except Exception as exc:
        log.warning(f"Aptitude 150 seed warning: {exc}")

    try:
        dsa_ins, dsa_skip = seed_dsa_150()
        log.info(f"DSA 150 seed: {dsa_ins} inserted, {dsa_skip} already present.")
    except Exception as exc:
        log.warning(f"DSA 150 seed warning: {exc}")

    try:
        mcq_ins, mcq_skip = seed_mcqs_300()
        log.info(f"Technical MCQs 300 seed: {mcq_ins} inserted, {mcq_skip} already present.")
    except Exception as exc:
        log.warning(f"Technical MCQs 300 seed warning: {exc}")


if __name__ == "__main__":
    run_all()
