# Đơn Thuốc Rõ — Trích xuất và làm rõ thông tin trên hóa đơn thuốc

> **PiTA Team** · Công cụ hỗ trợ đọc và đối chiếu thông tin trên đơn thuốc

Đơn Thuốc Rõ là bản trình diễn cho pipeline đọc hóa đơn/đơn thuốc: chuyển ảnh chứng từ thành các trường có cấu trúc, rồi đưa từng thuốc về một thẻ thông tin dễ đối chiếu. Mục tiêu không phải “đọc được chữ”, mà là giúp người dùng nhận ra đúng **thuốc nào, số lượng nào, cách dùng nào và điểm nào cần hỏi lại**.

![Minh hoạ MedReceipt Studio](docs/medreceipt-preview.svg)

## Insight của bài toán

Khó khăn không chỉ là nhận diện chữ trên đơn. Nội dung sau OCR phải được tổ chức lại sao cho một người có thể nhanh chóng nhận ra **thuốc nào, số lượng nào, cách dùng nào đang thiếu hoặc cần đối chiếu**. Vì vậy, trải nghiệm ưu tiên “hiểu trước, dùng sau”: văn bản nhận diện được hiển thị theo dòng thuốc, kèm thông tin nhận diện bằng ngôn ngữ dễ hiểu và nhắc nhở an toàn.

Mỗi thẻ thuốc chỉ diễn giải nội dung đã trích xuất và chỉ ra phần cần kiểm tra với đơn gốc. Ứng dụng không tự tạo liều, đổi thuốc hay thay thế tư vấn của bác sĩ/dược sĩ.

## Tra cứu thông tin thuốc có nguồn

Sau khi chạy đơn mẫu, mỗi thuốc có một phần **Liều / mức tham khảo** cùng liên kết đến nguồn y khoa chính thống. Đây là thông tin tham khảo theo nhãn sản phẩm hoặc tài liệu dinh dưỡng, được tách rõ với liều cá nhân ghi trên đơn. Nếu chưa xác định được đúng dạng bào chế/đường dùng (ví dụ dung dịch nước muối sinh lý), hệ thống chủ động không hiển thị liều chung.

Xem [nguồn tham khảo thuốc](docs/nguon-tham-khao-thuoc.md).

## Chạy thử

```powershell
cd Prj\medication-note-assistant
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
.\run_local.ps1
```

Mở [http://127.0.0.1:8000](http://127.0.0.1:8000), chọn **Mở đơn mẫu** để gọi API và chạy demo end-to-end.

Nếu mở riêng `frontend/index.html` bằng Live Server (cổng 5500), giao diện vẫn hiển thị đúng và sẽ gọi API tại cổng `8000`; hãy giữ `run_local.ps1` đang chạy.

## Kiến trúc

```text
frontend/              Giao diện rà soát tài liệu
backend/app/           FastAPI và logic chuẩn hoá kết quả
data/sample/           OCR block tổng hợp, không có dữ liệu cá nhân
docs/pipeline.md       Mô tả chuỗi xử lý
tests/                 Smoke test API và giao diện
```

Xem chi tiết [pipeline](docs/pipeline.md).

## Lưu ý an toàn và dữ liệu

- Repository chỉ chứa dữ liệu mẫu tổng hợp; không có đơn thuốc, thông tin bệnh nhân hay checkpoint mô hình.
- Nút chọn ảnh chỉ hiển thị tên ảnh tại trình duyệt trong demo này, không tải ảnh lên máy chủ.
- Thông tin hiển thị nhằm hỗ trợ đọc lại nội dung đơn, không thay thế bác sĩ/dược sĩ và không phải tư vấn y khoa.
