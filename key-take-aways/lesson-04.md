# 🎓 **Lesson 04 - Git & JavaScript**

### 1. 📦 Phạm vi của biến (Variable Scope)

| Kiểu khai báo | Phạm vi | Ghi chú |
| --- | --- | --- |
| `var` | function scope | Có thể bị **hoisting**, không nên dùng nhiều |
| `let` | block scope | Dùng trong khối `{}` |
| `const` | block scope | Không thể gán lại giá trị (immutable reference) |

🔸 **Ví dụ:**

```jsx
function testScope() {
  if (true) {
    var x = 10;
    let y = 20;
    const z = 30;
  }
  console.log(x); // ✅ 10
  // console.log(y); ❌ Error
  // console.log(z); ❌ Error
}
```

---

### 2. 🔁 Advance Conditions

- break dùng để thoát hoàn toàn khỏi vòng lặp ngay lập tức.
- continue dùng để bỏ qua phần còn lại của vòng lặp hiện tại và
chuyển sang lần lặp tiếp theo.

**✅ if...else:**

```jsx
let age = 18;
if (age >= 18) {
  console.log("Đủ tuổi");
} else {
  console.log("Chưa đủ tuổi");
}
```

**✅ if...else if:**

```jsx
let score = 85;
if (score >= 90) {
  console.log("Xuất sắc");
} else if (score >= 70) {
  console.log("Khá");
} else {
  console.log("Trung bình");
}
```

**✅ switch...case:**

```jsx
let fruit = "banana";
switch (fruit) {
  case "apple":
    console.log("Táo");
    break;
  case "banana":
    console.log("Chuối");
    break;
  default:
    console.log("Không rõ loại trái cây");
}
```

---

### 3. ❓ So sánh `==` và `!=`

| Toán tử | Ý nghĩa | So sánh kiểu |
| --- | --- | --- |
| `==` | bằng (loose) | ❌ Không so sánh kiểu |
| `!=` | không bằng (loose) | ❌ Không so sánh kiểu |

📌 Nên dùng `===` và `!==` (strict comparison):

| Ký hiệu | Tên gọi | Chức năng | So sánh kiểu dữ liệu? |
| --- | --- | --- | --- |
| `=` | Gán (assignment) | Gán giá trị cho biến | ❌ Không phải so sánh |
| `==` | So sánh bằng (loose equality) | So sánh giá trị, **bỏ qua kiểu** | ❌ |
| `===` | So sánh bằng nghiêm ngặt (strict equality) | So sánh cả **giá trị và kiểu dữ liệu** | ✅ |

**💡 Ví dụ:**

```jsx
let a = 10;      // Gán
let b = "10";

console.log(a == b);   // ✅ true – vì "10" == 10 sau khi ép kiểu
console.log(a === b);  // ❌ false – vì kiểu khác nhau (number vs string)
```

---

### 4. 🔁 Advance Loops

**✅ for...of (duyệt giá trị mảng):**

```jsx
const colors = ["red", "blue", "green"];
for (let color of colors) {
  console.log(color);
}
```

**✅ for...in (duyệt key của object):**

```jsx
const user = { name: "An", age: 25 };
for (let key in user) {
  console.log(key, user[key]);
}
```

**✅ while / do...while:**

```jsx
let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}
```

---

### 5. 🔧 Array Helper Functions

| Hàm | Mục đích |
| --- | --- |
| `forEach()` | Lặp qua từng phần tử |
| `map()` | Tạo mảng mới từ mảng cũ |
| `filter()` | Lọc theo điều kiện |
| `find()` | Tìm phần tử đầu tiên thỏa mãn |
| `reduce()` | Tính toán dồn giá trị |

📌 Ví dụ:

```jsx
const numbers = [1, 2, 3, 4];

const doubled = numbers.map(n => n * 2); // [2, 4, 6, 8]
const even = numbers.filter(n => n % 2 === 0); // [2, 4]
const sum = numbers.reduce((acc, val) => acc + val, 0); // 10
```

---

### 6. 🔧 String Helper Functions

| Hàm | Mục đích |
| --- | --- |
| `length` | Độ dài chuỗi |
| `toUpperCase()` | Viết hoa |
| `toLowerCase()` | Viết thường |
| `includes()` | Kiểm tra chuỗi con |
| `slice()` | Cắt chuỗi |
| `split()` | Tách chuỗi thành mảng |
| `replace()` | Thay thế chuỗi |

📌 Ví dụ:

```jsx
let name = "JavaScript";
console.log(name.length);          // 10
console.log(name.toUpperCase());  // JAVASCRIPT
console.log(name.includes("Script")); // true
console.log(name.slice(4));       // Script
```

---

### 7. 🧠 Functions Advanced – Lambda (Arrow Function)

**✅ Cú pháp arrow function:**

```jsx
const sayHi = () => console.log("Hi!");

const add = (a, b) => a + b;

const square = x => x * x;  // Nếu chỉ 1 tham số
```

**📌 Khi nào KHÔNG dùng arrow function:**

- Khi cần `this` (arrow không có `this` riêng)
- Khi cần dùng làm constructor