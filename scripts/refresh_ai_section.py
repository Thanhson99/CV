"""Update the AI skills cell in the two approved A4 PDFs (one-time migration)."""
from pathlib import Path
import subprocess
import fitz


def font_path(family: str) -> str:
    """Resolve an installed Arimo font."""
    return subprocess.check_output(
        ["fc-match", "-f", "%{file}", family], text=True
    ).strip()


def refresh_pdf(path: Path, language: str) -> None:
    """Replace the AI cell while keeping all other PDF content unchanged."""
    document = fitz.open(path)
    assert len(document) == 2
    page = document[1]
    source = page.get_text().replace("\u00a0", " ")
    if "OpenAI Codex, Claude Code" in source:
        document.close()
        return
    assert "ChatGPT, GitHub Copilot" in source

    top = 545.0 if language == "en" else 532.0
    page.add_redact_annot(fitz.Rect(437.8, top, 591.5, top + 125), fill=(1, 1, 1))
    page.apply_redactions(images=0, graphics=0, text=0)

    page.insert_font(fontname="ArimoResume", fontfile=font_path("Arimo"))
    page.insert_font(fontname="ArimoResumeBold", fontfile=font_path("Arimo:style=Bold"))
    navy = (0.071, 0.180, 0.255)
    teal = (0.015, 0.55, 0.51)
    title_y = 568.25 if language == "en" else 555.49
    page.insert_text((440.08, title_y), "AI & Agentic Development",
                     fontsize=8.65, fontname="ArimoResumeBold", color=navy)

    if language == "en":
        lines = [
            "OpenAI Codex, Claude Code",
            "Agent-assisted implementation",
            "& refactoring",
            "Code review & debugging",
            "Test validation & requirements",
        ]
        positions = [586.55, 604.68, 616.80, 634.93, 653.05]
        bullet_rows = {0, 1, 3, 4}
    else:
        lines = [
            "OpenAI Codex, Claude Code",
            "Phát triển với AI coding agents",
            "Rà soát, refactor & xử lý lỗi",
            "Kiểm thử & xác minh nghiệp vụ",
        ]
        positions = [573.78, 591.91, 610.03, 628.16]
        bullet_rows = {0, 1, 2, 3}

    for index, (line, y) in enumerate(zip(lines, positions)):
        if index in bullet_rows:
            page.draw_circle((440.8, y - 2.2), radius=1.55, color=teal, fill=teal)
        page.insert_text((447.58, y), line, fontsize=7.65,
                         fontname="ArimoResume", color=navy)

    target = path.with_suffix(".updated.pdf")
    document.save(target, garbage=4, deflate=True)
    document.close()
    target.replace(path)

    with fitz.open(path) as verified:
        content = verified[1].get_text().replace("\u00a0", " ")
        assert len(verified) == 2
        assert "OpenAI Codex, Claude Code" in content
        assert "ChatGPT, GitHub Copilot" not in content
        assert abs(verified[1].rect.width - 595.28) < 1
        assert abs(verified[1].rect.height - 841.89) < 1


if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    for lang in ("en", "vi"):
        refresh_pdf(root / f"Vi-Thanh-Son-Resume-{lang.upper()}.pdf", lang)
