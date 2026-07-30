const $ = (selector) => document.querySelector(selector);
const isBackendOrigin = window.location.port === "8000";
const apiUrl = (path) => (isBackendOrigin ? path : `http://127.0.0.1:8000${path}`);

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" }[character]));
}

function setPaper(result) {
  $("#paper-preview").innerHTML = `
    <div class="paper-corner"></div>
    <p class="paper-kicker">PHIẾU GHI NHẬN · ĐƠN MẪU</p>
    <div class="paper-rule"></div>
    <p class="paper-date">Ngày khám <strong>${escapeHtml(result.visit_date)}</strong></p>
    <p class="paper-diagnosis">${escapeHtml(result.diagnosis_text)}</p>
    <div class="paper-lines">${result.medicines.map((item, index) => `<p><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(item.name)}</p>`).join("")}</div>
    <p class="paper-foot">Bản mô phỏng nội dung đầu vào · không chứa dữ liệu cá nhân.</p>`;
}

function setReview(result) {
  $("#empty-review").hidden = true;
  $("#review-result").hidden = false;
  $("#visit-date").textContent = `Ngày trên đơn · ${result.visit_date}`;
  $("#diagnosis-text").textContent = result.diagnosis_text;
  $("#source-mode").textContent = result.source_mode;
  $("#medicine-list").innerHTML = result.medicines.map((medicine, index) => `
    <article class="medicine-row">
      <span class="medicine-index">${String(index + 1).padStart(2, "0")}</span>
      <div><h3>${escapeHtml(medicine.name)}</h3><p>${escapeHtml(medicine.instruction_from_receipt)}</p></div>
      <span class="quantity">${escapeHtml(medicine.quantity)}</span>
    </article>`).join("");
  $("#review-note-text").textContent = result.review_notes.join(" ");
  $("#safety-notice").textContent = result.safety_notice;
  $("#pipeline-steps").innerHTML = result.pipeline.map((step, index) => `<span><b>${String(index + 1).padStart(2, "0")}</b>${escapeHtml(step)}</span>`).join("");
  $("#review-status").textContent = "đã trích xuất";
  $("#document-state").textContent = "đơn mẫu";
  document.querySelectorAll(".stage-list li").forEach((item) => item.classList.add("is-done"));
  setPaper(result);
}

async function loadDemo() {
  const button = $("#load-demo");
  button.disabled = true;
  button.innerHTML = "Đang đọc đơn… <span>↻</span>";
  $("#review-status").textContent = "đang xử lý";
  try {
    const response = await fetch(apiUrl("/api/reviews/demo"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scenario: "sample_receipt" }) });
    if (!response.ok) throw new Error("Không thể nạp đơn mẫu");
    const result = await response.json();
    setReview(result);
    button.innerHTML = "Đã nạp đơn mẫu <span>✓</span>";
  } catch (error) {
    $("#review-status").textContent = "lỗi kết nối";
    button.innerHTML = "Thử lại <span>↻</span>";
  } finally {
    button.disabled = false;
  }
}

$("#load-demo").addEventListener("click", loadDemo);
$("#receipt-file").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  $("#document-state").textContent = "xem trước cục bộ";
  $("#paper-preview").innerHTML = `<div class="local-preview"><span>ẢNH CỤC BỘ</span><b>${escapeHtml(file.name)}</b><small>Bản portfolio không gửi ảnh này tới máy chủ.</small></div>`;
});
