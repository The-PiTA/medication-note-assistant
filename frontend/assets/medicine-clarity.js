const $ = (selector) => document.querySelector(selector);
const apiPath = (path) => (window.location.port === "8000" ? path : `http://127.0.0.1:8000${path}`);
const safe = (text) => String(text).replace(/[&<>'"]/g, (item) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" }[item]));

function renderReceipt(payload) {
  $("#receipt-sheet").innerHTML = `<p class="receipt-kind">ĐƠN THUỐC MINH HOẠ</p><div class="receipt-rule"></div><p class="receipt-date">Ngày khám <b>${safe(payload.visit_date)}</b></p><p class="receipt-diagnosis">${safe(payload.diagnosis_text)}</p><div class="receipt-lines">${payload.medicines.map((item, index) => `<p><b>${String(index + 1).padStart(2, "0")}</b><span>${safe(item.name)}</span><em>${safe(item.quantity)}</em></p>`).join("")}</div><p class="receipt-footer">Bản mẫu tổng hợp · không chứa dữ liệu cá nhân.</p>`;
}

function renderResult(payload) {
  $("#empty-state").hidden = true;
  $("#result-state").hidden = false;
  $("#visit-date").textContent = `Ngày trên đơn · ${payload.visit_date}`;
  $("#diagnosis-text").textContent = payload.diagnosis_text;
  $("#medicine-list").innerHTML = payload.medicines.map((item, index) => `<article class="medicine-card"><span class="medicine-order">${String(index + 1).padStart(2, "0")}</span><div><h4>${safe(item.name)}</h4><p><b>Cách dùng trích xuất:</b> ${safe(item.instruction_from_receipt)}</p></div><span class="quantity">${safe(item.quantity)}</span></article>`).join("");
  $("#guide-list").innerHTML = payload.medicine_guides.map((guide) => `<article class="guide-card"><p class="guide-category">${safe(guide.category)}</p><h4>${safe(guide.medicine_name)}</h4><p>${safe(guide.plain_language)}</p><section class="reference-dose"><span>LIỀU / MỨC THAM KHẢO</span><strong>${safe(guide.reference_dose)}</strong><small>${safe(guide.dose_context)}</small></section><div><b>Cần đối chiếu</b><span>${safe(guide.prescription_check)}</span></div><div class="reminder"><b>Nhắc an toàn</b><span>${safe(guide.safety_reminder)}</span></div><a class="source-link" href="${safe(guide.source_url)}" target="_blank" rel="noreferrer">Nguồn: ${safe(guide.source_name)} ↗ <small>${safe(guide.source_checked)}</small></a></article>`).join("");
  $("#run-state").textContent = "Đã hoàn tất";
  renderReceipt(payload);
}

async function loadDemo() {
  const button = $("#load-demo");
  button.disabled = true;
  button.innerHTML = "Đang làm rõ đơn… <span>↻</span>";
  $("#run-state").textContent = "Đang trích xuất";
  try {
    const response = await fetch(apiPath("/api/reviews/demo"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scenario: "sample_receipt" }) });
    if (!response.ok) throw new Error("demo unavailable");
    renderResult(await response.json());
    button.innerHTML = "Đã làm rõ đơn <span>✓</span>";
  } catch (error) {
    $("#run-state").textContent = "Không kết nối được";
    button.innerHTML = "Thử lại <span>↻</span>";
  } finally { button.disabled = false; }
}

$("#load-demo").addEventListener("click", loadDemo);
$("#hero-demo").addEventListener("click", () => { $("#demo").scrollIntoView({ behavior: "smooth" }); setTimeout(loadDemo, 450); });
$("#receipt-file").addEventListener("change", (event) => { const file = event.target.files?.[0]; if (!file) return; $("#receipt-sheet").innerHTML = `<div class="local-file"><span>ẢNH CỤC BỘ</span><b>${safe(file.name)}</b><p>Ảnh được giữ trên trình duyệt và không gửi tới server của bản demo.</p></div>`; });
