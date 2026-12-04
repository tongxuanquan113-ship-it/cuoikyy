const LEVELS = ['Dễ', 'Trung bình', 'Khá', 'Khó'];
const CHAPTERS = [
{ id: 1, icon: '☕', title: 'Cú pháp cơ bản', desc: 'JVM, cấu trúc chương trình, biến, kiểu dữ liệu, nhập xuất.',
theory: `<h3>1. Giới thiệu</h3><p>Java là ngôn ngữ lập trình hướng đối tượng, "viết một lần, chạy mọi nơi". Mã nguồn <b>.java</b> được biên dịch thành bytecode <b>.class</b> rồi chạy trên máy ảo <b>JVM</b>.</p>
<h3>2. Chương trình đầu tiên</h3><pre>public class Main {
    public static void main(String[] args) {
        System.out.println("Xin chào Java");
    }
}</pre>
<h3>3. Biến và kiểu dữ liệu</h3><p>Kiểu cơ bản: <b>int, long, double, boolean, char</b>. Kiểu tham chiếu: <b>String</b>.</p><pre>int tuoi = 20;
double diem = 8.5;
String ten = "An";</pre>
<h3>4. Nhập xuất dữ liệu</h3><pre>Scanner sc = new Scanner(System.in);
int a = sc.nextInt();
System.out.println("a = " + a);</pre>`,
ex: [
{ lv: 0, q: 'In ra màn hình dòng chữ "Xin chào Java".', a: `public class Main {
    public static void main(String[] args) {
        System.out.println("Xin chào Java");
    }
}` },
{ lv: 1, q: 'Nhập hai số nguyên a, b. In ra tổng và tích của chúng.', a: `Scanner sc = new Scanner(System.in);
int a = sc.nextInt(), b = sc.nextInt();
System.out.println("Tong = " + (a + b));
System.out.println("Tich = " + (a * b));` },
{ lv: 2, q: 'Nhập bán kính r. Tính chu vi và diện tích hình tròn (làm tròn 2 chữ số thập phân).', a: `double r = new Scanner(System.in).nextDouble();
System.out.printf("Chu vi = %.2f%n", 2 * Math.PI * r);
System.out.printf("Dien tich = %.2f%n", Math.PI * r * r);` },
{ lv: 3, q: 'Nhập số giây s. Đổi ra định dạng giờ:phút:giây (hh:mm:ss).', a: `int s = new Scanner(System.in).nextInt();
int h = s / 3600, m = s % 3600 / 60, sec = s % 60;
System.out.printf("%02d:%02d:%02d%n", h, m, sec);` }
]},
{ id: 2, icon: '🔀', title: 'Cấu trúc điều khiển', desc: 'if / else, switch, vòng lặp for, while, break và continue.',
theory: `<h3>1. Rẽ nhánh</h3><pre>if (diem &gt;= 5) System.out.println("Đạt");
else System.out.println("Không đạt");

switch (thu) {
    case 2: System.out.println("Thứ hai"); break;
    default: System.out.println("Khác");
}</pre>
<h3>2. Vòng lặp</h3><pre>for (int i = 1; i &lt;= 10; i++) { ... }
while (dieuKien) { ... }
do { ... } while (dieuKien);</pre>
<h3>3. break và continue</h3><p><b>break</b> thoát khỏi vòng lặp; <b>continue</b> bỏ qua phần còn lại của lần lặp hiện tại.</p>`,
ex: [
{ lv: 0, q: 'Nhập số nguyên n. Cho biết n là số chẵn hay số lẻ.', a: `int n = new Scanner(System.in).nextInt();
System.out.println(n % 2 == 0 ? "Chan" : "Le");` },
{ lv: 1, q: 'Nhập n. Tính tổng S = 1 + 2 + ... + n.', a: `int n = new Scanner(System.in).nextInt(), s = 0;
for (int i = 1; i <= n; i++) s += i;
System.out.println(s);` },
{ lv: 2, q: 'Nhập n. In ra tất cả số nguyên tố nhỏ hơn hoặc bằng n.', a: `static boolean laNguyenTo(int x) {
    if (x < 2) return false;
    for (int i = 2; i * i <= x; i++) if (x % i == 0) return false;
    return true;
}
// main: for (int i = 2; i <= n; i++) if (laNguyenTo(i)) System.out.print(i + " ");` },
{ lv: 3, q: 'Tìm và in tất cả số Armstrong có 3 chữ số (tổng lập phương các chữ số bằng chính nó).', a: `for (int n = 100; n <= 999; n++) {
    int a = n / 100, b = n / 10 % 10, c = n % 10;
    if (a*a*a + b*b*b + c*c*c == n) System.out.println(n);
}` }
]},
{ id: 3, icon: '🧮', title: 'Mảng và chuỗi', desc: 'Khai báo, duyệt mảng; các phương thức xử lý String.',
theory: `<h3>1. Mảng</h3><pre>int[] a = new int[5];
int[] b = {3, 1, 4, 1, 5};
for (int x : b) System.out.print(x + " ");
Arrays.sort(b);</pre>
<h3>2. Chuỗi String</h3><p>Các phương thức thường dùng: <b>length(), charAt(i), substring(), indexOf(), toUpperCase(), equals(), split()</b>.</p><pre>String s = "Java";
System.out.println(s.length());     // 4
System.out.println(s.charAt(0));    // J</pre>
<h3>3. StringBuilder</h3><p>Dùng khi cần nối hoặc đảo chuỗi nhiều lần, hiệu quả hơn toán tử <b>+</b>.</p>`,
ex: [
{ lv: 0, q: 'Nhập mảng n số nguyên. Tính tổng các phần tử.', a: `int n = sc.nextInt(), s = 0;
for (int i = 0; i < n; i++) s += sc.nextInt();
System.out.println(s);` },
{ lv: 1, q: 'Tìm giá trị lớn nhất và nhỏ nhất của mảng.', a: `int max = a[0], min = a[0];
for (int x : a) { if (x > max) max = x; if (x < min) min = x; }` },
{ lv: 2, q: 'Nhập một chuỗi. In ra chuỗi đảo ngược.', a: `String s = new Scanner(System.in).nextLine();
System.out.println(new StringBuilder(s).reverse());` },
{ lv: 3, q: 'Nhập một chuỗi. Đếm số lần xuất hiện của từng ký tự.', a: `int[] dem = new int[256];
for (char c : s.toCharArray()) dem[c]++;
for (int i = 0; i < 256; i++)
    if (dem[i] > 0) System.out.println((char) i + ": " + dem[i]);` }
]},
{ id: 4, icon: '🧱', title: 'Lập trình hướng đối tượng', desc: 'Lớp, đối tượng, constructor, kế thừa, đa hình.',
theory: `<h3>1. Lớp và đối tượng</h3><pre>class SinhVien {
    String ten;
    int tuoi;
    SinhVien(String ten, int tuoi) { this.ten = ten; this.tuoi = tuoi; }
    void in() { System.out.println(ten + " - " + tuoi); }
}
SinhVien sv = new SinhVien("An", 20);</pre>
<h3>2. Kế thừa</h3><pre>class Animal { void keu() { System.out.println("..."); } }
class Dog extends Animal {
    @Override void keu() { System.out.println("Gâu gâu"); }
}</pre>
<h3>3. Bốn tính chất của OOP</h3><p><b>Đóng gói</b>, <b>kế thừa</b>, <b>đa hình</b>, <b>trừu tượng</b>.</p>`,
ex: [
{ lv: 0, q: 'Tạo lớp SinhVien gồm tên, MSSV và phương thức in thông tin.', a: `class SinhVien {
    String ten, mssv;
    SinhVien(String ten, String mssv) { this.ten = ten; this.mssv = mssv; }
    void in() { System.out.println(ten + " - " + mssv); }
}` },
{ lv: 1, q: 'Tạo lớp HinhChuNhat (dai, rong) có phương thức tính chu vi và diện tích.', a: `class HinhChuNhat {
    double dai, rong;
    double chuVi() { return 2 * (dai + rong); }
    double dienTich() { return dai * rong; }
}` },
{ lv: 2, q: 'Tạo lớp Animal và lớp Dog kế thừa, ghi đè phương thức keu().', a: `class Animal { void keu() { System.out.println("..."); } }
class Dog extends Animal {
    @Override void keu() { System.out.println("Gau gau"); }
}` },
{ lv: 3, q: 'Dùng ArrayList lưu danh sách sinh viên (tên, điểm). Sắp xếp giảm dần theo điểm rồi in ra.', a: `ArrayList<SinhVien> ds = new ArrayList<>();
ds.add(new SinhVien("An", 8.5));
ds.add(new SinhVien("Binh", 9.0));
ds.sort((x, y) -> Double.compare(y.diem, x.diem));
for (SinhVien sv : ds) sv.in();` }
]}
];