# Ester–Lipid AR Lab (Hóa học 12 · Chương 1)

Ứng dụng web đồ họa **3D** kết nối **camera theo thời gian thực** để đọc thao tác tay (**MediaPipe HandLandmarker**) và chồng phủ AR các lọ hóa chất 3D, giúp học sinh thao tác cầm – rót – đun nóng – lắc trộn trực tiếp các phản ứng thuộc **Chương 1: Ester – Lipid**.

## Chạy cục bộ (để bật Camera AR)

Trình duyệt chỉ cho phép truy cập webcam (`getUserMedia`) qua `localhost` hoặc `https://`, và cần kết nối Internet để tải Three.js cùng mô hình MediaPipe Hands từ CDN.

```bash
cd ar-ester-lipid-lab
python3 -m http.server 8000
```

Sau đó mở trình duyệt (Chrome / Edge / Safari) tại `http://localhost:8000`.

## Thao tác tay qua Camera AR

| Cử chỉ | Tác dụng |
| --- | --- |
| **Chụm ngón cái & trỏ (`Pinch`)** | Cầm lọ hóa chất 3D và di chuyển trong không gian |
| **Đưa lọ lên trên cốc ở giữa** | Tự động nghiêng lọ & rót dòng chất lỏng vào cốc |
| **Xòe bàn tay (`Open Palm`)** | Thả lọ để quay về đúng vị trí trên kệ |
| **Giơ 2 ngón tay (`Victory` giữ 0,75s)** | Bật / tắt đèn cồn đun cách thủy (`t°`) |
| **Lắc tay ngang qua cốc** | Lắc trộn hỗn hợp và tăng tốc phản ứng |

*Hỗ trợ đầy đủ chế độ chuột / cảm ứng nếu thiết bị không có camera.*

## Hóa chất & Phản ứng bao gồm

- **Kệ chính (8 lọ):** `CH₃COOH`, `C₂H₅OH`, `H₂SO₄ đặc`, `CH₃COOC₂H₅`, `NaOH 40%`, `Tristearin` (mỡ), `Triolein` (dầu), `Br₂ (aq)`.
- **Kệ mở rộng (4 lọ):** `NaCl bão hòa`, `H₂O`, `Cu(OH)₂`, `C₃H₅(OH)₃` (Glycerol).
- **Thí nghiệm chính:**
  1. Điều chế Ethyl acetate (Este hóa + tách lớp bằng `NaCl bão hòa`)
  2. Thủy phân Ester trong môi trường axit (thuận nghịch, còn 2 lớp)
  3. Xà phòng hóa Ester trong kiềm (`NaOH`, tạo dung dịch đồng nhất)
  4. Xà phòng hóa Chất béo (`Tristearin` / `Triolein` + `NaOH` + `NaCl bão hòa` nổi bánh xà phòng)
  5. Phản ứng cộng Brom của chất béo không no (`Triolein` làm mất màu `Br₂`, đối chứng với `Tristearin` không phản ứng)
  6. Nhận biết Glycerol bằng `Cu(OH)₂` (tạo phức xanh lam thẫm)
- **Trình xem Phân tử 3D:** Quan sát cấu trúc không gian của Ethyl acetate, Axit axetic, Ancol etylic, Glycerol, mạch béo no (Stearic) và mạch béo không no (Oleic).

## Cấu trúc mã nguồn

- `index.html` — Giao diện chính, khung AR đa lớp & modal phân tử 3D
- `styles.css` — Hệ thống thiết kế glassmorphism quang học, đáp ứng desktop/mobile
- `js/chemistry.js` — Dữ liệu 12 hóa chất, bộ đánh giá phản ứng đa pha & cấu trúc phân tử 3D
- `js/bottles3d.js` — Mô hình 3D lọ thủy tinh nhãn Canvas sắc nét, cốc thủy tinh đa pha, giá đỡ, đèn cồn & nhiệt kế
- `js/particles.js` — Hệ thống hạt 3D (dòng rót, bọt sôi, hơi hương ester, tia hoàn thành)
- `js/handTracker.js` — Nhận diện 21 khớp tay bằng MediaPipe Hands & bộ lọc mượt cử chỉ
- `js/moleculeViewer.js` — Trình xoay xem phân tử 3D ball-and-stick
- `js/audio.js` — Tổng hợp âm thanh phòng thí nghiệm bằng Web Audio API
- `js/app.js` — Bộ điều phối trung tâm kết nối 3D, camera AR, vật lý rót và HUD
