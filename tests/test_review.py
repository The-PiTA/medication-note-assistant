from __future__ import annotations

import sys
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from backend.app.main import app  # noqa: E402


class ReviewApiTest(unittest.TestCase):
    def setUp(self) -> None:
        self.client = TestClient(app)

    def test_demo_review_returns_medicines(self) -> None:
        response = self.client.post("/api/reviews/demo", json={"scenario": "sample_receipt"})
        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(len(payload["medicines"]), 3)
        self.assertEqual(len(payload["medicine_guides"]), 3)
        self.assertTrue(payload["medicine_guides"][0]["source_url"].startswith("https://"))
        self.assertEqual(payload["source_mode"], "Đơn mẫu tổng hợp (không chứa dữ liệu cá nhân)")

    def test_frontend_loads(self) -> None:
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("Đơn Thuốc Rõ", response.text)
