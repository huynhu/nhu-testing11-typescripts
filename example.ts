// 1. Khai bao bien
let number: number = 5;
let name: string = "Nhu Nguyen";
let number1: number = 10;
let check: boolean = true;

// In ket qua ra terminal
console.log("Number:", number);
console.log("Name:", name);
console.log("Number1:", number1);
console.log("Check:", check);

// 2. Toán tử: + - * / (chia lấy giá trị chính xác: nguyên + thập phân) %
// so sánh: >, >=, <, <=, ==, ===, !=, !==, !
// toán tử nối nhiều điều kiện: &&, ||

let number2: number = 20;
let number3: number = 15;

// Toán tử số học
console.log("Tổng:", number2 + number3);
console.log("Hiệu:", number2 - number3);
console.log("Tích:", number2 * number3);
console.log("Thương:", number2 / number3);
console.log("Phần dư:", number2 % number3);

number2 += 3; // number2 = number2 + 3

// number2 = number2 + 1
number2++;
++number2;

// -, -=, --
let number4 = 10;
let number5 = 2;
let divive = number4 - number5;
console.log("Phép trừ number4 và number5 là: ", divive);

number4 -= 3; // number4 = number4 - 3
number4--;
--number4;
// *, *=
let number6 = 5;
let number7 = 10;
let multiple = number6 * number7;
console.log("Phép nhân number6 và number7 là: ", multiple);
number6 *= 3;
console.log(number6);

// ** : lũy thừa
number7 = number7 ** 2; // number7 = number mũ 2
console.log("lũy thừa 7 của 2 là: ", number7);

// / -> chia lấy giá trị chính xác, % -> chia lấy phần dư
let number8 = 20;
let number9 = 7;
let chiaChinhXac = number8 / number9;
console.log("Kết quả chia chính xác của number8 và number9 là: ", chiaChinhXac);
let chiaLayDu = number8 % number9;
console.log("Kết quả chia lấy phần dư của number8 và number9 là: ", chiaLayDu);

// template string
let result = `Kết quả chia chính xác của ${number8} và ${number9} là: ${chiaChinhXac}`;
console.log(result);

let ten = "Hana";
let tuoi = 7;
let longResult = `
 Xin chào ${ten}
 Tôi ${tuoi} tuổi

 `;
console.log(longResult);
const add = (a: number, b: number): number => {
  return a + b;
};
console.log(`Kết quả của phép cộng là ${add(10, 30)}`);

// TH1: nếu trong ngoặc nhọn chỉ có 1 line code => xóa {} và return
const add1 = (a: number, b: number): number => a + b;

// TH2: nếu trong ngoặc tròn chỉ có 1 param => xóa () => javascript
const luyThua2 = (a: number): number => a ** 2;

// TH3: nếu hàm không có param => giữ nguyên ()
// void: kiểu không cần kết quả trả về
const infor = (): void => console.log("Hello world");

const kiemTraChanLe = (num: number) => {
  if (num % 2 === 0) {
    console.log(`${num} là số chẵn`);
  } else {
    console.log(`${num} là số lẻ`);
  }
};
kiemTraChanLe(10);

// Bài 2: Kt số lớn nhất trong 3 số
const maximum = (a: number, b: number, c: number): number => {
  let max = a;
  if (b > max) {
    max = b;
  }
  if (c > max) {
    max = c;
  }
  return max;
};
