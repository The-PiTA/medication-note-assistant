from __future__ import annotations

from typing import Optional

from pydantic import BaseModel, Field


class MedicineLine(BaseModel):
    name: str
    quantity: str
    instruction_from_receipt: str
    review_flag: Optional[str] = None


class MedicineGuide(BaseModel):
    medicine_name: str
    category: str
    plain_language: str
    reference_dose: str
    dose_context: str
    prescription_check: str
    safety_reminder: str
    source_name: str
    source_url: str
    source_checked: str


class ReviewResult(BaseModel):
    session_id: str
    source_mode: str
    document_summary: str
    visit_date: str
    diagnosis_text: str
    medicines: list[MedicineLine]
    medicine_guides: list[MedicineGuide]
    review_notes: list[str]
    safety_notice: str
    pipeline: list[str]
    confidence_note: str


class DemoRequest(BaseModel):
    scenario: str = Field(default="sample_receipt", pattern="^sample_receipt$")
