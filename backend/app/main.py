from contextlib import asynccontextmanager
import logging
import os
from pathlib import Path
import threading

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.api.routes import (
    admin,
    analytics,
    auth,
    company_prep,
    health,
    hr_studio,
    interviews,
    profile,
    questions,
    resumes,
    roadmap,
)
from app.core.config import get_settings

log = logging.getLogger("app.startup")


def _background_seed() -> None:
    """Seed missing questions in a background thread so Uvicorn binds $PORT immediately."""
    try:
        from app.db.session import SessionLocal
        from app.services.kb import SEED_FILE, load_seed
        from app.services.question_import import import_questions

        if SEED_FILE.exists():
            records = load_seed()
            with SessionLocal() as db:
                res = import_questions(db, records, update_existing=False)
            log.info("KB seed completed: ok=%s created=%d skipped=%d", res.ok, res.created, res.skipped)
    except Exception as exc:
        log.warning("KB seed skipped/warning: %s", exc)

    try:
        from app.scripts.seed_production import run_all
        run_all()
        log.info("Production supplementary question tracks seeded.")
    except Exception as exc:
        log.warning("Production seed warning: %s", exc)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    settings = get_settings()
    if settings.environment != "test" and os.environ.get("SEED_QUESTIONS", "true").lower() == "true":
        threading.Thread(target=_background_seed, name="question-seeder", daemon=True).start()
    yield


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title=settings.app_name,
        version="0.1.0",
        docs_url=None if settings.is_production else "/docs",
        redoc_url=None,
        openapi_url=None if settings.is_production else "/openapi.json",
        lifespan=lifespan,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    prefix = settings.api_prefix
    for r in (
        health.router,
        auth.router,
        profile.router,
        questions.router,
        admin.router,
        interviews.router,
        hr_studio.router,
        analytics.router,
        company_prep.router,
        roadmap.router,
        resumes.router,
    ):
        app.include_router(r, prefix=prefix)

    # Serve bundled frontend static SPA if present (used in unified single-container deployments)
    static_dir = Path(__file__).resolve().parent.parent / "static"
    index_html = static_dir / "index.html"
    if index_html.is_file():
        assets_dir = static_dir / "assets"
        if assets_dir.is_dir():
            app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

        @app.get("/{full_path:path}", include_in_schema=False)
        def serve_spa(full_path: str):
            candidate = (static_dir / full_path).resolve()
            if full_path and candidate.is_file() and str(candidate).startswith(str(static_dir)):
                return FileResponse(str(candidate))
            return FileResponse(str(index_html))

    return app


app = create_app()
