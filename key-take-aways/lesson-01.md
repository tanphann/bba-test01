# 🎓 Lesson 01 – Getting Started with Playwright

## 🧠 Mục tiêu bài học

Sau bài này bạn sẽ biết cách:

- Khởi tạo một project **Playwright**
- Cài đặt môi trường test automation
- Cấu hình **Git**
- Kết nối project với **GitHub bằng SSH**

---

## 1️⃣ Khởi tạo Playwright Project

### 📌 Bước 1: Mở Terminal tại thư mục muốn tạo project

Ví dụ:

```
C:\automation\playwright-course
```

Mở **Terminal / Git Bash / Command Prompt** tại thư mục đó.

---

## 📌 Bước 2: Chạy lệnh cài Playwright

```
npm init playwright@latest
```

### 🔎 Lệnh này làm gì?

- Tạo project NodeJS
- Cài **Playwright Test framework**
- Cài browser cần test
- Tạo sẵn cấu trúc project test automation

---

## 📂 Sau khi cài xong sẽ có cấu trúc project như sau

```
playwright-project
│
├── tests
│   └── example.spec.ts
│
├── playwright.config.ts
├── package.json
├── node_modules
└── playwright-report
```

### Ý nghĩa các folder

| Folder/File | Ý nghĩa |
| --- | --- |
| tests | chứa test scripts |
| playwright.config.ts | file cấu hình Playwright |
| package.json | quản lý dependency |
| node_modules | thư viện đã cài |
| playwright-report | báo cáo test |

---

## 2️⃣ Cấu hình Git cho máy

Trước khi push code lên GitHub cần cấu hình Git.

---

### 📌 Config Username

```bash
git config--global user.name"Your Name"

Ví dụ:
git config--global user.name"Ngoc Tan Phan"
```

---

### 📌 Config Email

```bash
git config--global user.email"your_email@gmail.com"

Ví dụ:
git config--global user.email"ngoctan@gmail.com"
```

---

### 📌 Config Default Branch

Mặc định Git branch cũ là `master`.

Hiện nay nên dùng `main`.

```bash
git config--global init.defaultBranch main
```

---

### 📌 Kiểm tra cấu hình

```bash
git config--list
```

---

## 3️⃣ Kết nối GitHub bằng SSH

### 🧠 Vì sao dùng SSH?

Có 2 cách push code lên GitHub:

| Cách | Nhược điểm |
| --- | --- |
| HTTPS | mỗi lần push phải nhập password |
| SSH | không cần nhập password |

👉 Vì vậy **SSH tiện hơn cho dev và automation**.

---

## 4️⃣ Tạo SSH Key

### 📌 Bước 1: Generate SSH key

```bash
ssh-keygen-t rsa-b4096-C"your_email@example.com"

Ví dụ:
ssh-keygen-t rsa-b4096-C"ngoctan@gmail.com"
```

---

### 📌 Sau khi chạy sẽ hỏi

```
Enter file in which to save the key
```

Nhấn **Enter**.

---

Sau đó hỏi password:

```
Enter passphrase
```

→  **Enter để bỏ qua**

---

### 📂 Sau khi tạo xong sẽ có file

```
~/.ssh/id_rsa
~/.ssh/id_rsa.pub
```

| File | Ý nghĩa |
| --- | --- |
| id_rsa | private key |
| id_rsa.pub | public key |

⚠️ **Không chia sẻ file private key**

---

## 5️⃣ Lấy nội dung SSH key

Chạy lệnh:

```
cat ~/.ssh/id_rsa.pub
```

Ví dụ output:

```
ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAACAQD... user@email.com
```

Copy toàn bộ nội dung này.

---

## 6️⃣ Thêm SSH key vào GitHub

Truy cập:

```
https://github.com/settings/ssh/new
```

---

Điền:

| Field | Giá trị |
| --- | --- |
| Title | My Laptop |
| Key | dán nội dung SSH key |

Sau đó bấm:

```
Add SSH key
```

---

## 7️⃣ Test kết nối GitHub

Chạy:

```
ssh-Tgit@github.com
```

Nếu thành công sẽ hiện:

```
Hi username! You've successfully authenticated.
```

---

## 8️⃣ Kết nối project với GitHub

### 📌 Tạo Git repo

```bash
git init
```

---

### 📌 Add file

```bash
git add .
```

---

### 📌 Commit

```bash
git commit-m"init playwright project"
```

---

### 📌 Add remote repo

```bash
Ví dụ:
git remote add origingit@github.com:username/playwright-project.git
```

---

### 📌 Push code

```bash
git push origin main
```