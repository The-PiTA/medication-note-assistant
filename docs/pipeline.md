# Pipeline trích xuất và rà soát đơn thuốc

```text
Ảnh đơn thuốc
     ↓
Kiểm tra chất lượng ảnh · tách nền / biên tài liệu
     ↓
Căn chỉnh tài liệu
     ↓
OCR thành các khối văn bản
     ↓
Nhận diện trường: ngày khám · chẩn đoán · thuốc · số lượng · cách dùng
     ↓
Chuẩn hoá và gắn cờ trường thiếu
     ↓
Màn hình để người dùng đối chiếu với đơn gốc
```

## Điểm nhấn thiết kế

Pipeline không coi kết quả OCR là câu trả lời cuối cùng. Mỗi dòng thuốc được đưa về một cấu trúc dễ kiểm tra: tên thuốc, số lượng và đúng nội dung cách dùng được nhận diện từ đơn. Nếu thiếu trường, hệ thống phải gắn cờ để người dùng đối chiếu — không suy đoán hoặc tự tạo liều.

## Phạm vi bản public

Demo có một bộ OCR block tổng hợp trong `data/sample/`. Nó giúp chạy trọn luồng API mà không đưa ảnh đơn thuốc, tên bệnh nhân, số hồ sơ hoặc model checkpoint gốc lên GitHub. Ảnh người dùng chọn ở giao diện chỉ được xem trước trên trình duyệt và không gửi đến backend trong bản portfolio này.
