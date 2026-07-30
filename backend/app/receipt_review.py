from __future__ import annotations

import json
import re
import uuid
from pathlib import Path

from .schemas import MedicineGuide, MedicineLine, ReviewResult


PROJECT_ROOT = Path(__file__).resolve().parents[2]
SAMPLE_PATH = PROJECT_ROOT / "data" / "sample" / "don_thuoc_mau.json"


def _clean_text(value: str) -> str:
    return re.sub(r"\s+", " ", value).strip(" -:;,")


def _extract_lines(blocks: list[dict[str, str]]) -> list[MedicineLine]:
    medicines: list[MedicineLine] = []
    for block in blocks:
        label = block["label"].lower()
        if label != "medicine":
            continue
        medicine = _clean_text(block["name"])
        instruction = _clean_text(block["instruction"])
        flag = None
        if not instruction:
            flag = "Thiếu cách dùng — cần đối chiếu đơn gốc."
        medicines.append(
            MedicineLine(
                name=medicine,
                quantity=_clean_text(block.get("quantity", "Chưa rõ")),
                instruction_from_receipt=instruction or "Chưa nhận diện được",
                review_flag=flag,
            )
        )
    return medicines


def build_demo_review() -> ReviewResult:
    """Run the public, deterministic sample through the same review stages.

    The JSON represents OCR blocks after recognition. Keeping it small and
    synthetic lets the repository demonstrate extraction logic without
    publishing personal prescriptions or shipping a large model checkpoint.
    """

    payload = json.loads(SAMPLE_PATH.read_text(encoding="utf-8"))
    medicines = _extract_lines(payload["ocr_blocks"])
    guides = [MedicineGuide(**guide) for guide in payload["medicine_guides"]]
    flags = [item.review_flag for item in medicines if item.review_flag]
    flags.append("Hướng dẫn được giữ nguyên theo đơn mẫu; không tự sinh liều dùng.")

    return ReviewResult(
        session_id=f"demo-{uuid.uuid4().hex[:8]}",
        source_mode="Đơn mẫu tổng hợp (không chứa dữ liệu cá nhân)",
        document_summary="Đơn thuốc ngoại trú · 3 dòng thuốc đã được rà soát",
        visit_date=_clean_text(payload["visit_date"]),
        diagnosis_text=_clean_text(payload["diagnosis_text"]),
        medicines=medicines,
        medicine_guides=guides,
        review_notes=flags,
        safety_notice=(
            "Thông tin chỉ hỗ trợ đọc lại nội dung trên đơn. Không thay thế bác sĩ/dược sĩ; "
            "không tự đổi thuốc, liều hoặc thời điểm dùng."
        ),
        pipeline=[
            "Kiểm tra ảnh và tách vùng tài liệu",
            "Căn chỉnh chứng từ",
            "OCR thành các khối văn bản",
            "Chuẩn hoá trường thuốc, số lượng và cách dùng",
            "Rà soát thiếu trường trước khi hiển thị",
        ],
        confidence_note="Bản demo trả về kết quả từ OCR block mẫu để tái hiện luồng end-to-end.",
    )
