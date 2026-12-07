window.CH3_DATA = {
    id: 3,
    day: 2,
    title: "Chương 3 — Thuật toán Sinh & Quay lui (9 bài)",
    subtitle: "Sinh hoán vị, tổ hợp, xâu nhị phân thuận/ngược & Quay lui có điều kiện theo slide PTIT",
    theory: `
        <div class="space-y-8">
            <!-- PHẦN A: C++ CHO THUẬT TOÁN SINH & QUAY LUI -->
            <div class="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 space-y-4">
                <div class="flex items-center gap-2">
                    <span class="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">PHẦN A</span>
                    <h3 class="font-extrabold text-lg text-blue-950">C++ Cho Người Mất Gốc: Đệ Quy, Mảng Đánh Dấu & Hàm Sinh STL</h3>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="bg-white p-4 rounded-xl border border-blue-100 space-y-2">
                        <h4 class="font-bold text-sm text-blue-800">1. Cơ chế Hàm Đệ Quy (Hàm tự gọi lại chính nó)</h4>
                        <p class="text-xs text-slate-700 leading-relaxed">
                            Hãy tưởng tượng hàm <code>Try(int i)</code> là nhiệm vụ <b>"Chọn giá trị cho vị trí thứ i"</b>.
                        </p>
                        <ul class="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                            <li><b>Điểm dừng (Base Case):</b> Khi <code>i == n + 1</code> (hoặc <code>i > k</code>), nghĩa là đã chọn xong tất cả các vị trí từ <code>1</code> đến <code>n</code> &rarr; Kiểm tra điều kiện, in kết quả và <code>return;</code> để quay về bước trước.</li>
                            <li><b>Mảng đánh dấu <code>bool used[100]</code>:</b> Dùng trong hoán vị để nhớ xem số <code>j</code> đã được dùng ở các vị trí trước chưa (<code>used[j] == false</code> mới được chọn).</li>
                            <li><b>Trả lại trạng thái (Backtrack):</b> Ngay sau lời gọi <code>Try(i + 1);</code>, <b>BẮT BUỘC</b> phải viết <code>used[j] = false;</code> để trả lại số <code>j</code> cho các nhánh khác dùng!</li>
                        </ul>
                    </div>
                    <div class="bg-white p-4 rounded-xl border border-blue-100 space-y-2">
                        <h4 class="font-bold text-sm text-blue-800">2. Vũ khí bí mật STL: next_permutation & prev_permutation</h4>
                        <p class="text-xs text-slate-700 leading-relaxed">
                            Thư viện <code>&lt;algorithm&gt;</code> có sẵn 2 hàm biến đổi mảng <code>a[1..n]</code> sang hoán vị liền kề:
                        </p>
                        <ul class="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                            <li><code class="bg-slate-100 px-1 font-bold text-red-600">next_permutation(a + 1, a + n + 1)</code>: Biến mảng <code>a</code> thành <b>hoán vị kế tiếp</b> lớn hơn theo thứ tự từ điển. Trả về <code>false</code> nếu đang ở cấu hình cuối cùng <code>(n, n-1, ..., 1)</code>.</li>
                            <li><code class="bg-slate-100 px-1 font-bold text-red-600">prev_permutation(a + 1, a + n + 1)</code>: Biến mảng <code>a</code> thành <b>hoán vị liền trước</b> nhỏ hơn theo thứ tự từ điển. Trả về <code>false</code> nếu đang ở cấu hình đầu tiên <code>(1, 2, ..., n)</code>.</li>
                            <li><b>Mẹo sinh tổ hợp bằng hoán vị:</b> Muốn sinh tổ hợp chập <code>k</code> của <code>n</code>, tạo mảng nhị phân gồm <code>k</code> số <code>0</code> đứng trước, <code>n - k</code> số <code>1</code> đứng sau rồi dùng <code>next_permutation</code>!</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- PHẦN B: TOÁN RỜI RẠC 1 (SLIDE CHƯƠNG 3 HUY INIT) -->
            <div class="bg-red-50/70 border border-red-200 rounded-2xl p-5 space-y-4">
                <div class="flex items-center gap-2">
                    <span class="bg-red-700 text-white text-xs font-bold px-2.5 py-1 rounded-lg">PHẦN B</span>
                    <h3 class="font-extrabold text-lg text-red-950">Thuật Toán Sinh & Quay Lui Chuẩn Slide PTIT</h3>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="bg-white p-4 rounded-xl border border-red-100 space-y-2">
                        <h4 class="font-bold text-sm text-red-800">1. Sinh Xâu Nhị Phân</h4>
                        <p class="text-xs text-slate-700 leading-relaxed">
                            <b>• Sinh kế tiếp (thuận):</b> Duyệt từ phải qua trái (<code>i = n</code> về <code>1</code>) tìm bit <code>0</code> đầu tiên. Gặp bit <code>1</code> thì đổi thành <code>0</code>; gặp bit <code>0</code> đầu tiên thì đổi thành <code>1</code> rồi dừng.<br>
                            <b>• Sinh liền trước (ngược):</b> Duyệt từ phải qua trái tìm bit <code>1</code> đầu tiên. Gặp bit <code>0</code> thì đổi thành <code>1</code>; gặp bit <code>1</code> đầu tiên thì đổi thành <code>0</code> rồi dừng.
                        </p>
                    </div>
                    <div class="bg-white p-4 rounded-xl border border-red-100 space-y-2">
                        <h4 class="font-bold text-sm text-red-800">2. Sinh Tổ Hợp Chập k Của n</h4>
                        <p class="text-xs text-slate-700 leading-relaxed">
                            <b>• Sinh kế tiếp:</b> Tìm từ phải qua vị trí <code>i</code> đầu tiên thỏa mãn <code>a[i] &lt; n - k + i</code>. Tăng <code>a[i]++</code>, sau đó gán <code>a[j] = a[j-1] + 1</code> cho mọi <code>j &gt; i</code>.<br>
                            <b>• Sinh liền trước:</b> Tìm từ phải qua vị trí <code>i</code> đầu tiên thỏa mãn <code>a[i] &gt; a[i-1] + 1</code> (với <code>a[0] = 0</code>). Giảm <code>a[i]--</code>, sau đó gán tối đa phần đuôi: <code>a[j] = n - k + j</code> với <code>j &gt; i</code>.
                        </p>
                    </div>
                    <div class="bg-white p-4 rounded-xl border border-red-100 space-y-2">
                        <h4 class="font-bold text-sm text-red-800">3. Sinh Hoán Vị n Phần Tử</h4>
                        <p class="text-xs text-slate-700 leading-relaxed">
                            <b>• Sinh kế tiếp:</b> Tìm từ phải qua vị trí <code>j</code> đầu tiên có <code>a[j] &lt; a[j+1]</code>. Tìm phần tử nhỏ nhất <code>a[k] &gt; a[j]</code> ở bên phải <code>j</code>, đổi chỗ <code>swap(a[j], a[k])</code>, rồi <b>lật ngược</b> đoạn <code>[j+1..n]</code>.<br>
                            <b>• Sinh liền trước:</b> Tìm từ phải qua <code>j</code> đầu tiên có <code>a[j] &gt; a[j+1]</code>. Tìm phần tử lớn nhất <code>a[k] &lt; a[j]</code> bên phải <code>j</code>, đổi chỗ và <b>lật ngược</b> đoạn <code>[j+1..n]</code>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `,
    // 30 CÂU TRẮC NGHIỆM CHƯƠNG 3 ĐỘC LẬP, BÁM SÁT SLIDE PTIT
    mcqs: [
        {
            q: "Cho hoán vị của 8 phần tử X = (1, 2, 3, 4, 8, 7, 6, 5). Sử dụng thuật toán sinh hoán vị kế tiếp theo thứ tự từ điển (Ví dụ trong Slide Chương 3 PTIT), hoán vị kế tiếp của X là:",
            options: ["(1, 2, 3, 5, 4, 6, 7, 8)", "(1, 2, 3, 5, 8, 7, 6, 4)", "(1, 2, 4, 3, 5, 6, 7, 8)", "(1, 2, 3, 4, 5, 6, 7, 8)"],
            ans: 0,
            explain: "B1: Duyệt từ phải qua tìm j đầu tiên có x[j] < x[j+1]: 5<6 (sai), 6<7 (sai), 7<8 (sai), 4<8 (đúng => j = 4, x[4] = 4). B2: Tìm phần tử nhỏ nhất > 4 bên phải {8,7,6,5} là 5 (k = 8). B3: Đổi chỗ x[4] và x[8] được (1, 2, 3, 5, 8, 7, 6, 4). B4: Lật ngược đoạn sau j từ {8,7,6,4} thành {4,6,7,8} => (1, 2, 3, 5, 4, 6, 7, 8)."
        },
        {
            q: "Cho hoán vị (4, 1, 2, 5, 3, 6). Sử dụng thuật toán sinh hoán vị kế tiếp theo thứ tự từ điển, hoán vị liền kề tiếp theo là (Câu hỏi 3.16 Slide PTIT):",
            options: ["(4, 1, 2, 5, 6, 3)", "(4, 1, 2, 3, 6, 5)", "(4, 1, 3, 5, 2, 6)", "(4, 1, 2, 6, 3, 5)"],
            ans: 0,
            explain: "Xét từ cuối lên: x[5] = 3 < x[6] = 6 nên chọn ngay j = 5 (giá trị 3). Phần tử nhỏ nhất > 3 bên phải là 6 (k = 6). Đổi chỗ 3 và 6 được (4, 1, 2, 5, 6, 3). Đoạn sau j=5 chỉ có 1 phần tử nên giữ nguyên."
        },
        {
            q: "Cho hoán vị của 6 phần tử X = (3, 5, 1, 2, 4, 6). Hoán vị LIỀN TRƯỚC của X theo thứ tự từ điển là:",
            options: ["(3, 4, 6, 5, 2, 1)", "(3, 4, 1, 2, 5, 6)", "(3, 5, 1, 2, 6, 4)", "(2, 6, 5, 4, 3, 1)"],
            ans: 0,
            explain: "Tìm từ phải qua vị trí j đầu tiên có x[j] > x[j+1]: 4>6 (sai), 2>4 (sai), 1>2 (sai), 5>1 (đúng => j = 2, x[2] = 5). Tìm phần tử lớn nhất < 5 bên phải {1, 2, 4, 6} là 4 (k = 5). Đổi chỗ x[2] và x[5] được (3, 4, 1, 2, 5, 6). Lật ngược đoạn sau j=2 là {1, 2, 5, 6} thành {6, 5, 2, 1} => (3, 4, 6, 5, 2, 1)."
        },
        {
            q: "Cho tổ hợp chập k = 4 của n = 7 là X = (1, 3, 6, 7). Tổ hợp KẾ TIẾP theo thứ tự từ điển là:",
            options: ["(1, 4, 5, 6)", "(1, 3, 7, 8)", "(1, 4, 6, 7)", "(2, 3, 4, 5)"],
            ans: 0,
            explain: "Công thức giới hạn trên tại vị trí i là n - k + i = 7 - 4 + i = 3 + i. Xét từ phải qua: i=4: x[4]=7 == 3+4 (max); i=3: x[3]=6 == 3+3 (max); i=2: x[2]=3 < 3+2=5 (thỏa mãn!). Tăng x[2] = 3 + 1 = 4, kéo theo x[3] = 5, x[4] = 6 => (1, 4, 5, 6)."
        },
        {
            q: "Cho tổ hợp chập k = 4 của n = 7 là X = (2, 5, 6, 7). Tổ hợp LIỀN TRƯỚC của X theo thứ tự từ điển là:",
            options: ["(2, 4, 6, 7)", "(2, 4, 5, 6)", "(1, 5, 6, 7)", "(2, 5, 6, 6)"],
            ans: 0,
            explain: "Tìm từ phải qua vị trí i đầu tiên thỏa mãn x[i] > x[i-1] + 1 (coi x[0]=0): i=4: 7 > 6+1 (sai); i=3: 6 > 5+1 (sai); i=2: 5 > 2+1 (đúng => i = 2). Giảm x[2] xuống 5 - 1 = 4, các phần tử sau gán giá trị lớn nhất có thể: x[3] = 7 - 4 + 3 = 6, x[4] = 7 => (2, 4, 6, 7)."
        },
        {
            q: "Xâu nhị phân kế tiếp của xâu X = 1010111 theo thứ tự từ điển là:",
            options: ["1011000", "1011111", "1100000", "1010110"],
            ans: 0,
            explain: "Duyệt từ phải qua trái: các bit 1 ở cuối đổi thành 0 cho đến khi gặp bit 0 đầu tiên (tại vị trí thứ 4 từ trái sang) thì đổi thành 1 và dừng lại => 1011000."
        },
        {
            q: "Xâu nhị phân LIỀN TRƯỚC của xâu X = 1011000 theo thứ tự từ điển là:",
            options: ["1010111", "1010000", "1011001", "0111111"],
            ans: 0,
            explain: "Duyệt từ phải qua trái: các bit 0 ở cuối đổi thành 1 cho đến khi gặp bit 1 đầu tiên (tại vị trí thứ 4) thì đổi thành 0 và dừng lại => 1010111."
        },
        {
            q: "Xét hàm quay lui tổ hợp chập k của n trên C/C++ (Slide Chương 3 PTIT):\nvoid Try(int i) {\n  for (int j = ?; j <= ??; j++) {\n    X[i] = j;\n    if (i == k) Result(); else Try(i + 1);\n  }\n}\nNội dung cần điền tại ? và ?? tương ứng là:",
            options: ["X[i-1] + 1 và n - k + i", "X[i-1] và n - k + i", "1 và n", "X[i-1] + 1 và n - k + i - 1"],
            ans: 0,
            explain: "Vì tổ hợp yêu cầu X[1] < X[2] < ... < X[k] nên giá trị nhỏ nhất của X[i] phải là X[i-1] + 1 (với X[0] = 0). Giá trị lớn nhất của X[i] để còn đủ chỗ cho k - i phần tử phía sau là n - (k - i) = n - k + i."
        },
        {
            q: "Xét hàm quay lui liệt kê hoán vị theo thứ tự NGƯỢC với thứ tự từ điển (Câu hỏi 3.11 Slide PTIT):\nvoid HvDq(int m) {\n  if (m > n) { in_kq(); return; }\n  for (int i = n; i >= 1; i--)\n    if (vs[i] == 0) { a[m] = i; vs[i] = 1; HvDq(m + 1); vs[i] = 0; }\n}\nTrong hàm khởi chạy `LkDqHv`, ta phải gọi `HvDq(??)` với tham số ?? bằng bao nhiêu?",
            options: ["1", "0", "n", "n - 1"],
            ans: 0,
            explain: "Hàm `HvDq(m)` xây dựng thành phần thứ `m` của hoán vị (từ `a[1]` đến `a[n]`, dừng khi `m > n`). Do đó để bắt đầu từ phần tử đầu tiên `a[1]`, ta phải gọi `HvDq(1)`."
        },
        {
            q: "Sử dụng thuật toán quay lui liệt kê các hoán vị a[] của tập hợp {1, 2, ..., n} theo thứ tự từ điển, với n = 6 và điều kiện a[1] = 3 (Câu hỏi 3.43 Slide PTIT). Hoán vị có số thứ tự NHỎ NHẤT thỏa mãn điều kiện trên là:",
            options: ["(3, 1, 2, 4, 5, 6)", "(3, 6, 5, 4, 2, 1)", "(1, 2, 3, 4, 5, 6)", "(3, 2, 1, 4, 5, 6)"],
            ans: 0,
            explain: "Khi cố định a[1] = 3, 5 vị trí còn lại được điền từ tập {1, 2, 4, 5, 6}. Hoán vị nhỏ nhất theo thứ tự từ điển sẽ sắp xếp các phần tử còn lại tăng dần => (3, 1, 2, 4, 5, 6)."
        },
        {
            q: "Sử dụng thuật toán quay lui liệt kê các tổ hợp a[] chứa k phần tử của tập {1, 2, ..., n} theo thứ tự từ điển, với n = 7, k = 4 và điều kiện a[4] = 6 (Câu hỏi 3.46 Slide PTIT). Tổ hợp có số thứ tự LỚN NHẤT thỏa mãn điều kiện trên là:",
            options: ["(3, 4, 5, 6)", "(1, 2, 3, 6)", "(4, 5, 6, 7)", "(3, 4, 6, 7)"],
            ans: 0,
            explain: "Tổ hợp tăng dần a[1] < a[2] < a[3] < a[4]. Biết a[4] = 6, để tổ hợp lớn nhất theo thứ tự từ điển thì các phần tử đứng trước phải nhận giá trị lớn nhất có thể: a[3] = 5, a[2] = 4, a[1] = 3 => (3, 4, 5, 6)."
        },
        {
            q: "Có tất cả bao nhiêu hoán vị của tập {1, 2, 3, 4, 5, 6} mà phần tử đầu tiên bằng 3 (a[1] = 3)?",
            options: ["120", "720", "24", "60"],
            ans: 0,
            explain: "Cố định vị trí đầu tiên là 3 (1 cách), 5 vị trí còn lại là hoán vị của 5 phần tử {1, 2, 4, 5, 6} nên có 5! = 120 hoán vị."
        },
        {
            q: "Trong thuật toán quay lui sinh hoán vị, nếu ta QUÊN dòng lệnh trả lại trạng thái `used[j] = false;` sau lời gọi đệ quy `Try(i + 1);` thì chương trình sẽ chạy như thế nào?",
            options: ["Chỉ in ra được duy nhất hoán vị đầu tiên (1, 2, ..., n) rồi dừng hẳn", "In ra vô hạn lần hoán vị đầu tiên", "Bị lỗi tràn ngăn xếp (Stack Overflow)", "Vẫn in ra đủ n! hoán vị bình thường"],
            ans: 0,
            explain: "Sau khi tạo xong hoán vị đầu tiên (1, 2, ..., n), toàn bộ mảng `used[1..n]` đều mang giá trị `true`. Nếu không đặt lại `used[j] = false` khi quay lui, ở các nhánh tiếp theo không còn số nào có `used[j] == false` để chọn nữa nên chương trình dừng luôn!"
        },
        {
            q: "Hai điều kiện bắt buộc mà mọi phương pháp liệt kê tổ hợp đều phải thỏa mãn (Slide Chương 3 PTIT) là gì?",
            options: ["Không được lặp lại bất kỳ cấu hình nào VÀ Không được bỏ sót bất kỳ cấu hình nào", "Chạy trong thời gian O(n) VÀ Không dùng mảng phụ", "Phải dùng đệ quy VÀ Phải dùng con trỏ", "In ra theo thứ tự giảm dần VÀ Không dùng vòng lặp"],
            ans: 0,
            explain: "Trích nguyên văn Slide Giới thiệu bài toán liệt kê PTIT: Phương pháp liệt kê cần thỏa mãn 2 điều kiện: 1) Không được lặp lại bất kỳ cấu hình nào; 2) Không được bỏ sót bất kỳ cấu hình nào."
        },
        {
            q: "Cho n = 5, k = 3. Tổ hợp chập 3 của 5 đứng ở vị trí thứ 4 theo thứ tự từ điển (tính từ vị trí 1 là 123) là:",
            options: ["(1, 3, 4)", "(1, 2, 5)", "(1, 3, 5)", "(1, 4, 5)"],
            ans: 0,
            explain: "Liệt kê tuần tự từ đầu: Thứ 1: (1, 2, 3); Thứ 2: (1, 2, 4); Thứ 3: (1, 2, 5); Thứ 4: (1, 3, 4)."
        },
        {
            q: "Trong C++, hàm `next_permutation(a + 1, a + n + 1)` có độ phức tạp thời gian trung bình cho mỗi lần gọi là bao nhiêu?",
            options: ["O(n) (thực tế là O(1) amortized)", "O(n!)", "O(n^2)", "O(2^n)"],
            ans: 0,
            explain: "Mỗi lần gọi `next_permutation` chỉ duyệt ngược từ cuối lên tìm điểm giảm và lật ngược đoạn đuôi nên mất tối đa O(n) phép toán."
        },
        {
            q: "Khi dùng `do { ... } while (next_permutation(a + 1, a + n + 1));` để liệt kê toàn bộ hoán vị của mảng `a[1..n]`, điều kiện tiên quyết đối với mảng `a` trước khi vào vòng lặp là gì?",
            options: ["Mảng `a` phải được sắp xếp TĂNG DẦN (1, 2, ..., n)", "Mảng `a` phải được sắp xếp GIẢM DẦN (n, ..., 1)", "Mảng `a` phải toàn số 0", "Mảng `a` không cần sắp xếp gì cả"],
            ans: 0,
            explain: "`next_permutation` sinh các cấu hình lớn dần theo thứ tự từ điển cho đến khi đạt cấu hình lớn nhất (giảm dần). Nếu ban đầu mảng chưa sắp xếp tăng dần, nó sẽ bỏ sót các hoán vị đứng trước cấu hình ban đầu!"
        },
        {
            q: "Cho cây tìm kiếm quay lui xâu nhị phân độ dài n = 3 (Slide Quay lui nhị phân PTIT). Số lượng nút lá của cây tìm kiếm này là bao nhiêu?",
            options: ["8", "6", "7", "15"],
            ans: 0,
            explain: "Mỗi nút lá ứng với một nghiệm (một xâu nhị phân độ dài 3 hoàn chỉnh), nên có 2^3 = 8 nút lá (từ 000 đến 111)."
        },
        {
            q: "Trong cấu hình hoán vị cuối cùng theo thứ tự từ điển của {1, 2, ..., n} là (n, n-1, ..., 1), vòng lặp tìm vị trí `j` từ phải qua trái thỏa mãn `x[j] < x[j+1]` sẽ dừng lại với giá trị `j` bằng bao nhiêu?",
            options: ["j = 0", "j = 1", "j = n - 1", "j = n"],
            ans: 0,
            explain: "Vì toàn bộ dãy đều giảm dần (x[1] > x[2] > ... > x[n]) nên biến `j` giảm dần từ n - 1 về tới 0 thì thoát vòng lặp while, báo hiệu đã hết cấu hình để sinh!"
        },
        {
            q: "Xét bài toán: Liệt kê các cách chia số tự nhiên n = 4 thành tổng các số nguyên dương không tăng (phân hoạch số nguyên). Có tất cả bao nhiêu cách chia?",
            options: ["5 cách: (4), (3+1), (2+2), (2+1+1), (1+1+1+1)", "4 cách", "8 cách", "3 cách"],
            ans: 0,
            explain: "Các phân hoạch của 4 theo thứ tự từ điển giảm dần: 4; 3+1; 2+2; 2+1+1; 1+1+1+1 (tổng 5 cách)."
        },
        {
            q: "Cho xâu nhị phân X = 011111. Số thứ tự của X trong danh sách tất cả các xâu nhị phân độ dài 6 (đánh số từ 1 cho xâu 000000) là:",
            options: ["32", "31", "33", "63"],
            ans: 0,
            explain: "Giá trị thập phân của 011111_2 là 2^5 - 1 = 31. Vì xâu 000000 đánh số thứ tự là 1 nên số thứ tự của 011111 là 31 + 1 = 32."
        },
        {
            q: "Trong bài toán N quân hậu (đặt N quân hậu trên bàn cờ N × N sao cho không quân nào ăn quân nào), nếu đặt quân hậu hàng thứ i ở cột `X[i]`, điều kiện để hai quân hậu ở hàng `i` và hàng `k` (i != k) KHÔNG nằm trên cùng một đường chéo là:",
            options: ["abs(i - k) != abs(X[i] - X[k])", "i + X[i] == k + X[k]", "X[i] != X[k]", "i - X[i] == k - X[k]"],
            ans: 0,
            explain: "Hai ô (i, X[i]) và (k, X[k]) nằm trên cùng đường chéo chính khi i - X[i] = k - X[k], và cùng đường chéo phụ khi i + X[i] = k + X[k]. Gộp cả hai điều kiện: |i - k| == |X[i] - X[k]| là bị ăn nhau, nên khác nhau là không ăn nhau."
        },
        {
            q: "Cấu hình tổ hợp chập k của n CUỐI CÙNG theo thứ tự từ điển là cấu hình nào?",
            options: ["(n - k + 1, n - k + 2, ..., n)", "(1, 2, ..., k)", "(n, n - 1, ..., n - k + 1)", "(k, k + 1, ..., n)"],
            ans: 0,
            explain: "Tại vị trí thứ i (1 <= i <= k), phần tử đạt giá trị tối đa n - k + i. Ví dụ n = 5, k = 3 thì cấu hình cuối cùng là (3, 4, 5)."
        },
        {
            q: "Cấu hình tổ hợp chập k của n ĐẦU TIÊN theo thứ tự từ điển là cấu hình nào?",
            options: ["(1, 2, ..., k)", "(0, 1, ..., k - 1)", "(n - k + 1, ..., n)", "(1, 1, ..., 1)"],
            ans: 0,
            explain: "Tổ hợp chập k của {1, 2, ..., n} nhỏ nhất theo thứ tự từ điển luôn là (1, 2, ..., k)."
        },
        {
            q: "Cho hoán vị X = (2, 1, 3, 4). Nếu thực hiện liên tiếp 2 bước sinh hoán vị KẾ TIẾP theo thứ tự từ điển, ta thu được hoán vị nào?",
            options: ["(2, 3, 1, 4)", "(2, 1, 4, 3)", "(2, 3, 4, 1)", "(2, 4, 1, 3)"],
            ans: 0,
            explain: "Bước 1 từ (2, 1, 3, 4) sinh kế tiếp được (2, 1, 4, 3). Bước 2 từ (2, 1, 4, 3): j = 2 (x[2]=1 < 4), k = 4 (x[4]=3), đổi chỗ được (2, 3, 4, 1), lật ngược đoạn đuôi {4, 1} thành {1, 4} => (2, 3, 1, 4)."
        },
        {
            q: "Trong thuật toán quay lui tìm nghiệm, khi nào thì một nhánh tìm kiếm bị cắt bỏ sớm?",
            options: ["Khi thành phần đang xây dựng vi phạm điều kiện ràng buộc của bài toán ngay tại bước hiện tại", "Khi đã đi đến nút lá cuối cùng", "Khi biến đếm đạt tới 100", "Thuật toán quay lui không bao giờ cắt nhánh"],
            ans: 0,
            explain: "Ưu điểm của quay lui so với sinh toàn bộ rồi lọc là ta có thể kiểm tra ràng buộc ngay khi chọn X[i]; nếu đã vi phạm thì không gọi đệ quy Try(i + 1) nữa."
        },
        {
            q: "Với n = 10, tổng số cấu hình phải duyệt của bài toán liệt kê hoán vị so với bài toán liệt kê xâu nhị phân chênh lệch nhau như thế nào?",
            options: ["Hoán vị có 10! = 3,628,800 cấu hình, lớn hơn nhiều so với 2^10 = 1,024 xâu nhị phân", "Xâu nhị phân nhiều hơn hoán vị", "Bằng nhau", "Hoán vị có 100 cấu hình"],
            ans: 0,
            explain: "Giai thừa n! tăng nhanh hơn hàm mũ 2^n rất nhiều khi n >= 4 (10! = 3,628,800 trong khi 2^10 = 1,024)."
        },
        {
            q: "Cho dãy số A = {10, 20, 30, 40}. Nếu dùng xâu nhị phân X độ dài 4 để biểu diễn tập con của A, xâu X = 1010 tương ứng với tập con nào và tổng phần tử bằng bao nhiêu?",
            options: ["{10, 30} và tổng bằng 40", "{20, 40} và tổng bằng 60", "{10, 20} và tổng bằng 30", "{10, 40} và tổng bằng 50"],
            ans: 0,
            explain: "Bit 1 nằm ở vị trí 1 và 3 nên lấy phần tử A[1] = 10 và A[3] = 30 => tổng bằng 40."
        },
        {
            q: "Trong C++, lệnh `reverse(a + j + 1, a + n + 1);` có tác dụng gì trong thuật toán sinh hoán vị?",
            options: ["Lật ngược thứ tự các phần tử trong mảng a từ vị trí j + 1 đến vị trí n", "Sắp xếp mảng a từ 1 đến n", "Xóa các phần tử từ j + 1 đến n", "Đổi chỗ a[j+1] và a[n]"],
            ans: 0,
            explain: "Hàm `reverse(first, last)` trong thư viện `<algorithm>` đảo ngược đoạn phần tử từ `first` đến sát trước `last`. Với mảng đánh số từ 1 đến n, đoạn `[j+1..n]` được viết là `reverse(a + j + 1, a + n + 1)`."
        },
        {
            q: "Tại sao trong thuật toán sinh hoán vị kế tiếp, sau khi đổi chỗ `x[j]` và `x[k]`, ta chỉ cần LẬT NGƯỢC đoạn `[j+1..n]` mà không cần gọi hàm sắp xếp `sort()`?",
            options: ["Vì theo cách chọn j, đoạn [j+1..n] vốn đang giảm dần sẵn, nên lật ngược lại sẽ tự động tăng dần trong O(n)", "Vì lật ngược và sắp xếp luôn giống nhau với mọi mảng", "Vì sort() không dùng được cho mảng số nguyên", "Vì đoạn [j+1..n] đã tăng dần sẵn"],
            ans: 0,
            explain: "Do `j` là vị trí cuối cùng từ phải qua có `x[j] < x[j+1]`, toàn bộ đoạn phía sau `j+1..n` chắc chắn đang xếp giảm dần (`x[j+1] > x[j+2] > ... > x[n]`). Sau khi tráo đổi `x[j]` với `x[k]`, tính chất giảm dần của đoạn đuôi vẫn được bảo toàn, nên chỉ cần lật ngược (reverse) là thành tăng dần!"
        }
    ],
    // 9 BÀI TẬP CODE CHƯƠNG 3 (MỖI BÀI 10 CÂU TRẮC NGHIỆM HIỂU SÂU = 90 CÂU)
    problems: [
        {
            code: "TRR1_3006",
            title: "Liệt kê hoán vị trước 01",
            statement: "Cho số nguyên dương n (1 <= n <= 10) và một hoán vị X = (x1, x2, ..., xn) của tập {1, 2, ..., n}. Hãy liệt kê tất cả các hoán vị đứng trước X theo thứ tự từ điển giảm dần (tức là bắt đầu từ hoán vị liền trước của X lùi dần về hoán vị đầu tiên (1, 2, ..., n)), hoặc liệt kê từ hoán vị lớn nhất (n, ..., 1) lùi về X theo chuẩn bài sinh ngược.",
            inputSpec: "Dòng đầu chứa số nguyên dương n (1 <= n <= 10).\nDòng thứ hai chứa n số nguyên x1, x2, ..., xn là một hoán vị của 1..n.",
            outputSpec: "Mỗi dòng in ra một hoán vị theo thứ tự từ điển lùi dần từ X về (1, 2, ..., n) (không tính X hoặc tính từ X tùy biến thể, code dưới đây cài đặt hàm sinh hoán vị liền trước chuẩn slide PTIT và dùng prev_permutation).",
            sampleIn: "3\n2 3 1",
            sampleOut: "2 1 3\n1 3 2\n1 2 3",
            analysis: [
                "<b>Bước 1 — Hiểu thuật toán sinh hoán vị liền trước (ngược với sinh kế tiếp):</b><br>• Tìm từ phải qua trái vị trí <code>j</code> đầu tiên sao cho <code>x[j] &gt; x[j + 1]</code>. Nếu <code>j == 0</code> thì <code>x</code> đang là <code>(1, 2, ..., n)</code>, không còn hoán vị nào đứng trước nữa.<br>• Tìm từ phải qua trái vị trí <code>k</code> đầu tiên sao cho <code>x[k] &lt; x[j]</code> (phần tử lớn nhất nhỏ hơn <code>x[j]</code> ở bên phải <code>j</code>).<br>• Đổi chỗ <code>swap(x[j], x[k])</code> và lật ngược đoạn <code>[j + 1 .. n]</code>.",
                "<b>Bước 2 — Cách viết siêu ngắn trong phòng thi:</b> Chỉ cần dùng vòng lặp <code>while (prev_permutation(x + 1, x + n + 1))</code> và in ra mảng <code>x</code> sau mỗi bước!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int x[15];
    for (int i = 1; i <= n; i++) cin >> x[i]; // Nhập hoán vị ban đầu X
    
    // Hàm prev_permutation tự động biến x thành hoán vị liền trước theo thứ tự từ điển
    // Vòng lặp chạy liên tục cho đến khi x lùi về tới (1, 2, ..., n) thì dừng
    while (prev_permutation(x + 1, x + n + 1)) {
        for (int i = 1; i <= n; i++) {
            cout << x[i] << " ";
        }
        cout << endl;
    }
    
    return 0;
}`,
            deepQuiz: [
                { q: "Nếu Input của bài TRR1_3006 là `n = 3` và hoán vị `1 2 3`, vòng lặp `while (prev_permutation(x + 1, x + n + 1))` sẽ chạy bao nhiêu lần?", options: ["0 lần (không in ra gì vì 1 2 3 là hoán vị nhỏ nhất, không có hoán vị nào đứng trước)", "1 lần", "5 lần", "6 lần"], ans: 0, explain: "`(1, 2, 3)` là cấu hình đầu tiên (nhỏ nhất) theo thứ tự từ điển nên `prev_permutation` trả về `false` ngay lập tức." },
                { q: "Nếu cài đặt bằng tay thuật toán sinh hoán vị liền trước thay vì `prev_permutation`, điều kiện tìm vị trí `j` từ phải qua trái là gì?", options: ["while (j > 0 && x[j] < x[j + 1]) j--;", "while (j > 0 && x[j] > x[j + 1]) j--;", "while (j <= n && x[j] < x[j + 1]) j++;", "while (j > 0 && x[j] == x[j + 1]) j--;"], ans: 0, explain: "Ta bỏ qua các vị trí đang tăng dần từ phải qua (`x[j] < x[j+1]`) để tìm vị trí đầu tiên bị giảm (`x[j] > x[j+1]`)." },
                { q: "Trong thuật toán sinh hoán vị liền trước bằng tay, sau khi tìm được `j`, ta tìm vị trí `k` từ phải qua trái thỏa mãn điều kiện gì?", options: ["x[k] < x[j]", "x[k] > x[j]", "x[k] == x[j] - 1", "x[k] <= x[1]"], ans: 0, explain: "Vì đoạn `[j+1..n]` đang tăng dần từ trái qua phải, phần tử đầu tiên từ phải qua nhỏ hơn `x[j]` chính là phần tử lớn nhất trong các số nhỏ hơn `x[j]` ở bên phải `j`." },
                { q: "Cho Input `n = 4` và `X = (3, 1, 2, 4)`. Hoán vị đầu tiên được in ra bởi chương trình là gì?", options: ["2 4 3 1", "2 1 3 4", "3 1 4 2", "1 4 3 2"], ans: 0, explain: "Liền trước của (3, 1, 2, 4) là (2, 4, 3, 1)." },
                { q: "Tại sao trong hàm `prev_permutation(x + 1, x + n + 1)` ta phải truyền tham số thứ hai là `x + n + 1` chứ không phải `x + n`?", options: ["Vì các hàm thư viện STL C++ quy ước khoảng nửa mở `[first, last)`, tức là tính từ `x[1]` đến sát trước `x[n+1]` (là `x[n]`)", "Vì mảng có n + 1 phần tử", "Để tránh tràn mảng", "Vì chỉ số bắt đầu từ 0"], ans: 0, explain: "Mọi hàm STL như `sort`, `reverse`, `next_permutation`, `prev_permutation` đều hoạt động trên nửa khoảng `[begin, end)` không bao gồm phần tử trỏ bởi `end`." },
                { q: "Nếu đề bài yêu cầu in ra CẢ hoán vị X ban đầu rồi mới tới các hoán vị đứng trước nó, ta đổi vòng `while` thành cấu trúc nào?", options: ["do { in_mang(); } while (prev_permutation(x + 1, x + n + 1));", "for (int i = 1; i <= n; i++) prev_permutation(...);", "if (prev_permutation(...)) in_mang();", "Không thể làm được bằng prev_permutation"], ans: 0, explain: "Vòng lặp `do ... while` sẽ thực hiện khối lệnh in mảng trước ít nhất 1 lần (in ra X) rồi mới gọi `prev_permutation` để sinh cấu hình tiếp theo." },
                { q: "Với `n = 4` và `X = (4, 3, 2, 1)`, chương trình trên sẽ in ra tổng cộng bao nhiêu dòng?", options: ["23 dòng (tức 4! - 1)", "24 dòng", "12 dòng", "4 dòng"], ans: 0, explain: "Có tổng cộng 4! = 24 hoán vị. Bắt đầu từ hoán vị cuối cùng (4, 3, 2, 1) lùi về (1, 2, 3, 4) sẽ in ra 24 - 1 = 23 hoán vị đứng trước nó." },
                { q: "Khai báo mảng `int x[15];` với giới hạn đề bài `n <= 10` có ý nghĩa gì?", options: ["Cấp phát dư ra vài ô nhớ (15 > 10) để đánh chỉ số từ 1 đến 10 thoải mái mà không lo lỗi tràn mảng", "Bắt buộc n phải bằng 15", "Mảng chỉ chứa được số nhỏ hơn 15", "Tiết kiệm bộ nhớ nhất"], ans: 0, explain: "Trong lập trình thi đấu C++, luôn khai báo kích thước mảng lớn hơn giới hạn tối đa của đề bài khoảng 5-10 phần tử để an toàn tuyệt đối." },
                { q: "Độ phức tạp thời gian tồi tệ nhất của bài TRR1_3006 là bao nhiêu?", options: ["O(n * n!)", "O(n^2)", "O(2^n)", "O(n log n)"], ans: 0, explain: "Có tối đa n! hoán vị, mỗi hoán vị mất O(n) để sinh và in ra màn hình => O(n * n!). Với n = 10, 10 × 3.6×10^6 ≈ 3.6×10^7 phép tính, chạy trong ~0.3 giây." },
                { q: "Nếu mảng `x` lưu chuỗi ký tự `string s = \"cba\";`, hàm `prev_permutation(s.begin(), s.end())` có hoạt động được không?", options: ["Có, biến chuỗi \"cba\" thành \"cab\"", "Không, chỉ dùng được cho mảng số nguyên", "Báo lỗi biên dịch", "Biến thành \"abc\""], ans: 0, explain: "`prev_permutation` và `next_permutation` hoạt động trên mọi kiểu dữ liệu có thể so sánh được (int, char, string, vector...)." }
            ]
        },
        {
            code: "TRR1_3008",
            title: "Liệt kê tổ hợp trước 01",
            statement: "Cho hai số nguyên dương n, k (1 <= k <= n <= 20) và một tổ hợp chập k của n là X = (x1, x2, ..., xk) với 1 <= x1 < x2 < ... < xk <= n. Hãy liệt kê tất cả các tổ hợp chập k của n đứng trước X theo thứ tự từ điển lùi dần về tổ hợp đầu tiên (1, 2, ..., k).",
            inputSpec: "Dòng đầu chứa hai số nguyên n và k (1 <= k <= n <= 20).\nDòng thứ hai chứa k số nguyên x1, x2, ..., xk.",
            outputSpec: "Mỗi dòng in ra một tổ hợp chập k theo thứ tự lùi dần về (1, 2, ..., k).",
            sampleIn: "5 3\n1 3 5",
            sampleOut: "1 3 4\n1 2 5\n1 2 4\n1 2 3",
            analysis: [
                "<b>Bước 1 — Thuật toán sinh tổ hợp liền trước:</b><br>• Coi <code>x[0] = 0</code>. Duyệt <code>i</code> từ <code>k</code> lùi về <code>1</code> để tìm vị trí đầu tiên thỏa mãn <code>x[i] &gt; x[i - 1] + 1</code> (tức là <code>x[i]</code> có thể giảm đi 1 đơn vị mà vẫn lớn hơn hẳn phần tử đứng trước <code>x[i - 1]</code>).<br>• Nếu không tìm thấy <code>i &gt;= 1</code> nào (<code>i == 0</code>), nghĩa là <code>X = (1, 2, ..., k)</code>, đã về tới cấu hình đầu tiên &rarr; Dừng thuật toán.<br>• Nếu tìm thấy <code>i</code>: Giảm <code>x[i]--</code>, và đẩy toàn bộ phần đuôi <code>j</code> từ <code>i + 1</code> đến <code>k</code> lên giá trị tối đa có thể: <code>x[j] = n - k + j</code>."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, k, x[25];

// Hàm biến đổi tổ hợp x hiện tại thành tổ hợp liền trước nó
// Trả về true nếu sinh được, false nếu đã là (1, 2, ..., k)
bool prev_combination() {
    x[0] = 0; // Phần tử lính canh để xét được cả vị trí i = 1 (x[1] > 1)
    int i = k;
    // Tìm từ phải qua vị trí i đầu tiên có thể giảm được 1 đơn vị
    while (i >= 1 && x[i] == x[i - 1] + 1) {
        i--;
    }
    if (i == 0) return false; // Đã ở cấu hình đầu tiên (1, 2, ..., k)
    
    x[i]--; // Giảm phần tử tại vị trí i đi 1
    // Các phần tử phía sau i phải nhận giá trị LỚN NHẤT có thể
    for (int j = i + 1; j <= k; j++) {
        x[j] = n - k + j;
    }
    return true;
}

int main() {
    cin >> n >> k;
    for (int i = 1; i <= k; i++) cin >> x[i];
    
    while (prev_combination()) {
        for (int i = 1; i <= k; i++) cout << x[i] << " ";
        cout << endl;
    }
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong hàm `prev_combination()`, ta phải gán `x[0] = 0;` trước vòng lặp `while`?", options: ["Để khi `i = 1`, điều kiện `x[1] == x[0] + 1` kiểm tra đúng xem `x[1]` có bằng 1 hay không", "Vì tổ hợp chứa số 0", "Để đếm số phần tử", "Để tránh chia cho 0"], ans: 0, explain: "Với `x[0] = 0`, khi `i = 1` thì `x[0] + 1 = 1`. Nếu `x[1] == 1` thì `i` tiếp tục giảm về 0 (báo hiệu cấu hình `1, 2, ..., k`); nếu `x[1] > 1` thì vòng lặp dừng tại `i = 1` để giảm `x[1]--`." },
                { q: "Tại sao sau khi giảm `x[i]--`, các phần tử phía sau `j` từ `i + 1` đến `k` lại được gán bằng `n - k + j`?", options: ["Vì ta đang lùi theo thứ tự từ điển, nên khi hàng thứ i giảm đi 1 thì các hàng phía sau phải đạt giá trị tối đa để ra cấu hình liền trước sát nhất", "Vì công thức tổ hợp yêu cầu vậy", "Để mảng không bị trùng phần tử", "Để xếp giảm dần"], ans: 0, explain: "Giống như số thập phân: số liền trước của 200 là 199 (hàng trăm giảm 1, các hàng sau lấy chữ số lớn nhất là 9). Trong tổ hợp, giá trị lớn nhất tại vị trí `j` là `n - k + j`." },
                { q: "Với Input `n = 6, k = 3` và `X = (2, 3, 4)`, tổ hợp liền trước đầu tiên được in ra là gì?", options: ["1 5 6", "1 2 3", "2 3 3", "1 3 4"], ans: 0, explain: "Xét từ phải qua: x[3]=4 == x[2]+1; x[2]=3 == x[1]+1; x[1]=2 > x[0]+1=1 => dừng ở i = 1. Giảm x[1] = 1, gán x[2] = 6-3+2 = 5, x[3] = 6-3+3 = 6 => (1, 5, 6)." },
                { q: "Nếu Input là `n = 5, k = 3` và `X = (1, 2, 3)`, hàm `prev_combination()` trả về gì?", options: ["false (không in ra dòng nào)", "true và in ra (5, 4, 3)", "true và in ra (0, 1, 2)", "Bị vòng lặp vô tận"], ans: 0, explain: "Với (1, 2, 3), mọi vị trí đều thỏa mãn `x[i] == x[i-1] + 1`, nên `i` giảm về 0 và hàm trả về `false`." },
                { q: "Nếu muốn viết hàm SINH TỔ HỢP KẾ TIẾP (`next_combination`), điều kiện vòng lặp `while` tìm vị trí `i` từ phải qua sẽ đổi thành gì?", options: ["while (i >= 1 && x[i] == n - k + i) i--;", "while (i >= 1 && x[i] == x[i - 1] + 1) i--;", "while (i <= k && x[i] < n) i++;", "while (i >= 1 && x[i] == 1) i--;"], ans: 0, explain: "Trong sinh kế tiếp, ta bỏ qua các vị trí đã chạm trần `n - k + i` từ phải qua để tìm vị trí đầu tiên có thể tăng thêm 1." },
                { q: "Trong hàm sinh tổ hợp kế tiếp, sau khi tăng `x[i]++`, các phần tử phía sau `j` từ `i + 1` đến `k` được gán theo công thức nào?", options: ["x[j] = x[j - 1] + 1;", "x[j] = n - k + j;", "x[j] = x[i] + 1;", "x[j] = j;"], ans: 0, explain: "Sau khi tăng `x[i]`, các phần tử sau phải nhỏ nhất có thể nên mỗi phần tử đứng sau chỉ hơn phần tử đứng trước 1 đơn vị: `x[j] = x[j - 1] + 1`." },
                { q: "Với `n = 5, k = 3` và `X = (3, 4, 5)` (tổ hợp cuối cùng), chương trình sẽ in ra bao nhiêu dòng?", options: ["9 dòng (tức C(5, 3) - 1 = 10 - 1)", "10 dòng", "5 dòng", "6 dòng"], ans: 0, explain: "Tổng có C(5, 3) = 10 tổ hợp. Lùi từ tổ hợp cuối (3, 4, 5) về đầu (1, 2, 3) sẽ in ra 9 tổ hợp." },
                { q: "Biến `n, k, x[25]` được khai báo ở bên ngoài hàm `main()` (biến toàn cục) có lợi ích gì?", options: ["Cả hàm `prev_combination()` và hàm `main()` đều dùng chung được trực tiếp mà không cần truyền tham số phức tạp", "Biến toàn cục chạy nhanh gấp 100 lần", "Biến toàn cục không tốn bộ nhớ", "Bắt buộc phải khai báo ngoài main mới chạy được"], ans: 0, explain: "Khai báo biến toàn cục là mẹo rất hữu ích cho người mới học C++, giúp tránh việc truyền mảng qua lại giữa các hàm." },
                { q: "Nếu Input là `n = 4, k = 4` và `X = (1, 2, 3, 4)`, kết quả in ra là:", options: ["Không in ra gì cả (0 dòng)", "1 2 3 4", "4 3 2 1", "0 0 0 0"], ans: 0, explain: "Khi k = n = 4, chỉ có duy nhất 1 tổ hợp là (1, 2, 3, 4), không có tổ hợp nào đứng trước nó." },
                { q: "Độ phức tạp của mỗi lần gọi hàm `prev_combination()` là bao nhiêu?", options: ["O(k)", "O(n!)", "O(2^n)", "O(1)"], ans: 0, explain: "Vòng lặp `while` và vòng lặp `for` chạy tối đa `k` bước nên độ phức tạp là O(k)." }
            ]
        },
        {
            code: "TRR1_3011",
            title: "Liệt kê một phần hoán vị",
            statement: "Cho số nguyên dương n (1 <= n <= 10) và hai số nguyên dương L, R (1 <= L <= R <= n!). Hãy liệt kê các hoán vị của tập {1, 2, ..., n} theo thứ tự từ điển có số thứ tự từ L đến R (đánh số thứ tự từ 1 bắt đầu với hoán vị (1, 2, ..., n)).",
            inputSpec: "Một dòng duy nhất chứa 3 số nguyên dương n, L, R (1 <= n <= 10, 1 <= L <= R <= n!).",
            outputSpec: "Gồm R - L + 1 dòng, mỗi dòng in ra một hoán vị tương ứng từ thứ tự L đến R.",
            sampleIn: "3 2 4",
            sampleOut: "1 3 2\n2 1 3\n2 3 1",
            analysis: [
                "<b>Bước 1 — Ý tưởng đơn giản nhất:</b> Vì <code>n &le; 10</code> nên <code>n! &le; 3,628,800</code>, ta hoàn toàn có thể sinh lần lượt tất cả các hoán vị từ đầu bằng <code>do ... while (next_permutation)</code>.",
                "<b>Bước 2 — Đếm số thứ tự và lọc đoạn [L, R]:</b> Khởi tạo biến đếm <code>int stt = 0;</code>. Mỗi khi sinh được một hoán vị mới, tăng <code>stt++</code>. Nếu <code>stt &gt;= L &amp;&amp; stt &lt;= R</code> thì in ra màn hình. Nếu <code>stt &gt; R</code> thì dùng lệnh <code>break;</code> để thoát vòng lặp ngay cho nhanh!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, L, R;
    cin >> n >> L >> R;
    
    int a[15];
    for (int i = 1; i <= n; i++) a[i] = i; // Khởi tạo hoán vị đầu tiên (1, 2, ..., n)
    
    int stt = 0; // Biến đếm số thứ tự của hoán vị hiện tại
    do {
        stt++; // Tăng số thứ tự lên 1
        if (stt >= L && stt <= R) {
            for (int i = 1; i <= n; i++) cout << a[i] << " ";
            cout << endl;
        }
        if (stt == R) break; // Đã in đủ tới R thì dừng ngay, không cần sinh tiếp
    } while (next_permutation(a + 1, a + n + 1));
    
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong bài TRR1_3011 ta dùng vòng lặp `do { ... } while (next_permutation(...));` thay vì `while (next_permutation(...))`?", options: ["Vì `do...while` giúp xét cả hoán vị đầu tiên `(1, 2, ..., n)` ở `stt = 1` trước khi biến đổi sang hoán vị thứ 2", "Vì `while` không chạy được với `next_permutation`", "Vì `do...while` chạy nhanh hơn", "Để bỏ qua hoán vị đầu tiên"], ans: 0, explain: "Nếu dùng `while (next_permutation(...))`, hoán vị đầu tiên `(1, 2, ..., n)` sẽ bị biến đổi thành `(1, 2, ..., n, n-1)` ngay trước khi vào thân vòng lặp, làm mất cấu hình thứ 1!" },
                { q: "Lệnh `if (stt == R) break;` có tác dụng gì trong chương trình?", options: ["Tối ưu thời gian: ngay khi in xong hoán vị thứ R thì thoát vòng lặp luôn mà không cần sinh vô ích các hoán vị sau R", "Bắt buộc phải có mới không bị lỗi biên dịch", "Để tránh in trùng hoán vị thứ R", "Để đặt lại stt về 0"], ans: 0, explain: "Ví dụ n = 10, L = 1, R = 5: nhờ có `break` khi `stt == 5`, chương trình chỉ mất 5 bước thay vì 3.6 triệu bước!" },
                { q: "Với `n = 4`, hoán vị có số thứ tự `stt = 7` theo thứ tự từ điển bắt đầu bằng chữ số nào?", options: ["2 (cụ thể là 2 1 3 4)", "1", "3", "4"], ans: 0, explain: "Với n = 4, có 3! = 6 hoán vị bắt đầu bằng số 1 (từ stt 1 đến stt 6). Hoán vị thứ 7 sẽ bắt đầu bằng số 2, đó là (2, 1, 3, 4)." },
                { q: "Nếu Input là `n = 3, L = 1, R = 6`, chương trình sẽ in ra những gì?", options: ["Toàn bộ 6 hoán vị của 3 phần tử từ 1 2 3 đến 3 2 1", "Chỉ in ra 1 2 3", "Chỉ in ra 3 2 1", "5 hoán vị"], ans: 0, explain: "3! = 6, đoạn [1, 6] bao trọn tất cả hoán vị của 3 phần tử." },
                { q: "Nếu đề bài cho `n = 12` (12! ≈ 4.79 × 10^8), cách duyệt từng hoán vị từ 1 đến R này có thể gặp vấn đề gì nếu R lớn?", options: ["Có thể bị TLE (quá thời gian 1 giây) vì 12! lớn hơn 10^8", "Bị tràn mảng a[15]", "Bị lỗi cú pháp", "Không có vấn đề gì"], ans: 0, explain: "12! = 479,001,600 phép lặp vượt quá ngưỡng 10^8 phép tính/giây. Với n <= 10 (10! = 3.6×10^6) thì chạy cực mượt." },
                { q: "Hoán vị cuối cùng của `n = 4` nằm ở số thứ tự `stt` bằng bao nhiêu?", options: ["24", "16", "12", "10"], ans: 0, explain: "4! = 1 × 2 × 3 × 4 = 24." },
                { q: "Nếu đề bài yêu cầu liệt kê từ L đến R theo thứ tự từ điển GIẢM DẦN (đánh số 1 từ `(n, n-1, ..., 1)`), ta cần sửa 2 chỗ nào trong code?", options: ["Khởi tạo `a[i] = n - i + 1` và đổi `next_permutation` thành `prev_permutation`", "Chỉ cần đổi `next_permutation` thành `prev_permutation`", "Đổi `L` và `R` cho nhau", "Đổi `stt++` thành `stt--`"], ans: 0, explain: "Muốn đi lùi từ lớn nhất về nhỏ nhất thì mảng `a` ban đầu phải xếp giảm dần (`n, n-1, ..., 1`) và dùng `prev_permutation`." },
                { q: "Với `n = 3, L = 5, R = 5`, output là gì?", options: ["3 1 2", "3 2 1", "2 3 1", "2 1 3"], ans: 0, explain: "6 hoán vị của 3 là: 1:(123), 2:(132), 3:(213), 4:(231), 5:(312), 6:(321). Vậy stt = 5 là `3 1 2`." },
                { q: "Kiểu dữ liệu `int stt = 0;` có đủ chứa số thứ tự khi `n = 10` không?", options: ["Có, vì 10! = 3,628,800 nhỏ hơn nhiều so với giới hạn 2 × 10^9 của int", "Không, bắt buộc dùng long long", "Bị tràn số ở n = 8", "Chỉ chứa được tới n = 5"], ans: 0, explain: "3.6 triệu nằm gọn trong kiểu `int`." },
                { q: "Điều kiện `stt >= L && stt <= R` sử dụng toán tử `&&` nghĩa là gì?", options: ["Số thứ tự `stt` phải đồng thời lớn hơn hoặc bằng L VÀ nhỏ hơn hoặc bằng R", "Hoặc lớn hơn L hoặc nhỏ hơn R", "Khác L và khác R", "Bằng L hoặc bằng R"], ans: 0, explain: "Toán tử `&&` đảm bảo `stt` nằm trọn bên trong đoạn `[L, R]`." }
            ]
        },
        {
            code: "TRR1_3015",
            title: "Liệt kê một phần xâu nhị phân sử dụng phương pháp sinh thuận",
            statement: "Cho số nguyên dương n (1 <= n <= 20) và hai số nguyên dương L, R (1 <= L <= R <= 2^n). Sử dụng phương pháp sinh thuận, hãy liệt kê các xâu nhị phân độ dài n theo thứ tự từ điển tăng dần có số thứ tự từ L đến R (xâu 00...0 có số thứ tự là 1).",
            inputSpec: "Một dòng chứa 3 số nguyên n, L, R (1 <= n <= 20, 1 <= L <= R <= 2^n).",
            outputSpec: "Gồm R - L + 1 dòng, mỗi dòng ghi một xâu nhị phân độ dài n tương ứng.",
            sampleIn: "3 3 6",
            sampleOut: "010\n011\n100\n101",
            analysis: [
                "<b>Bước 1 — Thuật toán sinh xâu nhị phân kế tiếp (Slide Chương 3 PTIT):</b><br>• Khởi tạo mảng <code>x[1..n]</code> toàn số <code>0</code> (cấu hình thứ nhất).<br>• Để sinh cấu hình tiếp theo: Cho <code>i</code> chạy từ <code>n</code> về <code>1</code>. Nếu <code>x[i] == 1</code> thì gán <code>x[i] = 0</code> và tiếp tục lùi <code>i--</code>; nếu gặp <code>x[i] == 0</code> đầu tiên thì đổi <code>x[i] = 1</code> và dừng vòng lặp.<br>• Nếu <code>i == 0</code> (tức toàn bộ mảng đều là số <code>1</code>) thì đã sinh hết <code>2<sup>n</sup></code> cấu hình &rarr; Dừng.",
                "<b>Bước 2 — Lọc đoạn [L, R]:</b> Đếm biến <code>stt</code> từ 1; hễ <code>L &le; stt &le; R</code> thì in xâu nhị phân, đạt <code>stt == R</code> thì dừng ngay."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, L, R, x[25];

// Hàm sinh xâu nhị phân kế tiếp theo phương pháp sinh thuận
bool next_binary() {
    int i = n;
    // Duyệt từ phải qua trái, biến các bit 1 thành 0
    while (i >= 1 && x[i] == 1) {
        x[i] = 0;
        i--;
    }
    if (i == 0) return false; // Toàn bộ đều là bit 1 -> đã là xâu cuối cùng
    x[i] = 1;                 // Gặp bit 0 đầu tiên thì đổi thành 1
    return true;
}

int main() {
    cin >> n >> L >> R;
    for (int i = 1; i <= n; i++) x[i] = 0; // Khởi tạo xâu đầu tiên: 00...0
    
    int stt = 0;
    do {
        stt++;
        if (stt >= L && stt <= R) {
            for (int i = 1; i <= n; i++) cout << x[i];
            cout << endl;
        }
        if (stt == R) break;
    } while (next_binary());
    
    return 0;
}`,
            deepQuiz: [
                { q: "Trong hàm `next_binary()`, khi gặp `x[i] == 1` thì câu lệnh `x[i] = 0; i--;` mô phỏng phép toán gì trong hệ nhị phân?", options: ["Phép cộng thêm 1 vào số nhị phân (1 + 1 = 0 nhớ 1 sang hàng bên trái)", "Phép trừ đi 1", "Phép nhân đôi", "Phép đảo bit toàn bộ xâu"], ans: 0, explain: "Sinh xâu nhị phân thuận bản chất chính là cộng thêm 1 trong hệ cơ số 2: `011 + 1 = 100` (hai bit 1 cuối biến thành 0 và nhớ 1 vào bit 0 đứng trước)." },
                { q: "Với `n = 20`, tổng số xâu nhị phân `2^20` bằng bao nhiêu và hàm `next_binary()` chạy trong thời gian bao lâu?", options: ["1,048,576 xâu và chạy dưới 0.05 giây", "20,000 xâu", "10^12 xâu (bị TLE)", "400 xâu"], ans: 0, explain: "2^20 = 1,048,576. Trung bình mỗi lần gọi `next_binary()` chỉ sửa 2 bit (O(1) amortized) nên chạy cực nhanh." },
                { q: "Nếu Input là `n = 4, L = 1, R = 1`, chương trình in ra kết quả gì?", options: ["0000", "1111", "0001", "Không in gì"], ans: 0, explain: "Cấu hình đầu tiên có `stt = 1` là `0000`, thỏa mãn `stt >= 1 && stt <= 1` nên in ra `0000` rồi `break`." },
                { q: "Nếu trong vòng lặp `while (i >= 1 && x[i] == 1)` ta quên viết dòng `x[i] = 0;`, kết quả sẽ bị sai như thế nào?", options: ["Xâu 001 sẽ biến thành 011 thay vì 010 (các bit 1 phía sau không được reset về 0)", "Chương trình bị lặp vô tận", "Báo lỗi biên dịch", "In ra toàn số 0"], ans: 0, explain: "Nếu không reset các bit 1 bên phải về 0, ta chỉ điền thêm số 1 vào xâu cho đến khi toàn số 1 (chỉ sinh được n + 1 xâu thay vì 2^n xâu)!" },
                { q: "Xâu nhị phân độ dài `n = 5` đứng ở vị trí `stt = 10` (tính từ 1 là 00000) là xâu nào?", options: ["01001", "01010", "01000", "10010"], ans: 0, explain: "Xâu thứ `stt` có giá trị nhị phân bằng `stt - 1 = 10 - 1 = 9`. Số 9 viết dưới dạng nhị phân 5 bit là `01001` (8 + 1 = 9)." },
                { q: "Nếu Input là `n = 3, L = 8, R = 8`, hàm `next_binary()` được gọi tổng cộng bao nhiêu lần?", options: ["7 lần (để chuyển từ stt 1 sang stt 8, sau đó break luôn trước khi gọi lần 8)", "8 lần", "0 lần", "16 lần"], ans: 0, explain: "stt 1 có sẵn -> gọi 7 lần `next_binary()` để tới stt 8 -> in ra `111` -> gặp `if (stt == R) break;` nên thoát luôn!" },
                { q: "Tại sao khi in xâu nhị phân ở bài này ta viết `cout << x[i];` (không có dấu cách) khác với bài hoán vị/tổ hợp?", options: ["Vì xâu nhị phân là một chuỗi liền nhau các ký tự 0 và 1 (ví dụ 010), còn hoán vị/tổ hợp có thể có số >= 10 nên phải cách nhau", "Viết có dấu cách cũng được", "Do trình biên dịch bắt buộc", "Vì mảng x là kiểu char"], ans: 0, explain: "Đề bài quy định chuẩn: Xâu nhị phân in liền các bit (`010`), còn dãy số tổ hợp/hoán vị in cách nhau bởi khoảng trắng (`1 2 3`)." },
                { q: "Nếu `n = 20` và `L = 1, R = 1048576`, kiểu `int` cho `L, R, stt` có bị tràn số không?", options: ["Không, vì 1,048,576 nhỏ hơn nhiều so với 2 × 10^9", "Có, bị tràn số", "Chỉ chạy được tới n = 15", "Phải dùng double"], ans: 0, explain: "2^20 ≈ 10^6, hoàn toàn nằm trong kiểu `int`." },
                { q: "Mối liên hệ giữa phương pháp sinh thuận xâu nhị phân và phép cộng 1 trong hệ nhị phân là gì?", options: ["Hoàn toàn đồng nhất: xâu thứ k có giá trị nhị phân đúng bằng k - 1", "Ngược nhau hoàn toàn", "Không có liên hệ gì", "Chỉ đúng khi n chẵn"], ans: 0, explain: "Xâu thứ 1 = 0 (00..0), xâu thứ 2 = 1 (00..1), ..., xâu thứ 2^n = 2^n - 1 (11..1)." },
                { q: "Độ phức tạp thời gian của chương trình TRR1_3015 trong trường hợp xấu nhất (R = 2^n) là:", options: ["O(n * 2^n)", "O(n!)", "O(n^2)", "O(n)"], ans: 0, explain: "Có 2^n xâu, mỗi xâu mất O(n) để in ra màn hình." }
            ]
        },
        {
            code: "TRR1_3016",
            title: "Liệt kê một phần xâu nhị phân sử dụng phương pháp sinh ngược",
            statement: "Cho số nguyên dương n (1 <= n <= 20) và hai số nguyên dương L, R (1 <= L <= R <= 2^n). Sử dụng phương pháp sinh ngược (bắt đầu từ xâu lớn nhất 11...1 lùi dần về 00...0), hãy liệt kê các xâu nhị phân độ dài n có số thứ tự từ L đến R (xâu 11...1 có số thứ tự là 1).",
            inputSpec: "Một dòng chứa 3 số nguyên n, L, R (1 <= n <= 20, 1 <= L <= R <= 2^n).",
            outputSpec: "Gồm R - L + 1 dòng, mỗi dòng ghi một xâu nhị phân độ dài n tương ứng.",
            sampleIn: "3 2 5",
            sampleOut: "110\n101\n100\n011",
            analysis: [
                "<b>Bước 1 — Khởi tạo cấu hình đầu tiên của sinh ngược:</b> Toàn bộ mảng <code>x[1..n]</code> được gán bằng <code>1</code> (xâu <code>11...1</code>).",
                "<b>Bước 2 — Thuật toán sinh xâu nhị phân liền trước (sinh ngược):</b><br>• Duyệt <code>i</code> từ <code>n</code> về <code>1</code>.<br>• Chừng nào <code>x[i] == 0</code> thì đổi <code>x[i] = 1</code> và lùi <code>i--</code> (mô phỏng phép trừ 1 có mượn ở hàng bên trái).<br>• Nếu <code>i == 0</code> (toàn bộ mảng đều là số <code>0</code>) thì đã về tới <code>00...0</code> &rarr; Dừng.<br>• Khi gặp bit <code>x[i] == 1</code> đầu tiên thì đổi <code>x[i] = 0</code> và dừng."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, L, R, x[25];

// Hàm sinh xâu nhị phân liền trước theo phương pháp sinh ngược
bool prev_binary() {
    int i = n;
    // Duyệt từ phải qua trái, biến các bit 0 thành 1
    while (i >= 1 && x[i] == 0) {
        x[i] = 1;
        i--;
    }
    if (i == 0) return false; // Toàn bộ đều là bit 0 -> đã về tới cấu hình cuối cùng
    x[i] = 0;                 // Gặp bit 1 đầu tiên thì đổi thành 0
    return true;
}

int main() {
    cin >> n >> L >> R;
    for (int i = 1; i <= n; i++) x[i] = 1; // Sinh ngược bắt đầu từ xâu 11...1
    
    int stt = 0;
    do {
        stt++;
        if (stt >= L && stt <= R) {
            for (int i = 1; i <= n; i++) cout << x[i];
            cout << endl;
        }
        if (stt == R) break;
    } while (prev_binary());
    
    return 0;
}`,
            deepQuiz: [
                { q: "Sự khác biệt duy nhất giữa hàm `prev_binary()` (sinh ngược) và `next_binary()` (sinh thuận) nằm ở đâu?", options: ["Khởi tạo mảng toàn 1 (thay vì toàn 0) và đổi chỗ vai trò của số 0 với số 1 trong hàm sinh", "Phải duyệt `i` từ 1 đến n thay vì từ n về 1", "Phải dùng đệ quy thay vì vòng lặp", "Không có sự khác biệt nào"], ans: 0, explain: "Sinh ngược đối ngẫu hoàn toàn với sinh thuận: bắt đầu từ `11...1`, biến các bit `0` cuối thành `1` và đổi bit `1` đầu tiên gặp thành `0`." },
                { q: "Với `n = 4`, xâu nhị phân có số thứ tự `stt = 3` trong phương pháp sinh ngược (tính từ 1 là 1111) là:", options: ["1101", "1110", "1100", "0010"], ans: 0, explain: "stt 1: 1111; stt 2: 1110; stt 3: 1101." },
                { q: "Trong sinh ngược độ dài `n`, xâu đứng ở vị trí thứ `stt` có giá trị thập phân bằng bao nhiêu?", options: ["(2^n - 1) - (stt - 1) = 2^n - stt", "stt - 1", "2^n - stt - 1", "stt"], ans: 0, explain: "Xâu thứ 1 có giá trị `2^n - 1`, mỗi bước giảm đi 1 nên xâu thứ `stt` có giá trị `2^n - stt`." },
                { q: "Nếu Input là `n = 3, L = 1, R = 8`, xâu cuối cùng được in ra màn hình là:", options: ["000", "111", "001", "100"], ans: 0, explain: "Liệt kê đủ 2^3 = 8 xâu từ 111 lùi về 000 nên dòng thứ 8 là `000`." },
                { q: "Khi đang ở xâu `1000`, hàm `prev_binary()` thực hiện mấy bước lặp `while` và biến xâu thành gì?", options: ["3 bước lặp `while` (đổi 3 bit 0 cuối thành 1), sau đó đổi bit 1 đầu thành 0 -> `0111`", "1 bước lặp -> `0000`", "4 bước lặp -> trả về false", "2 bước lặp -> `1011`"], ans: 0, explain: "i = 4 (x[4]=0 -> 1), i = 3 (x[3]=0 -> 1), i = 2 (x[2]=0 -> 1), dừng ở i = 1 (x[1]=1 -> 0) => `0111`." },
                { q: "Nếu quên khởi tạo `for (int i = 1; i <= n; i++) x[i] = 1;` mà để mặc định mảng toàn cục `x` bằng `0`, chương trình sẽ chạy thế nào?", options: ["In ra `00...0` ở stt = 1 rồi `prev_binary()` trả về `false` ngay lập tức", "Vẫn chạy đúng bình thường", "In ra `11...1`", "Lặp vô tận"], ans: 0, explain: "Mảng toàn cục mặc định bằng 0 hết, nên `prev_binary()` tưởng đã về đích và dừng ngay sau 1 bước!" },
                { q: "Với `n = 5`, xâu `10101` đứng ở vị trí `stt` thứ mấy trong phép sinh ngược?", options: ["11", "21", "10", "22"], ans: 0, explain: "Giá trị thập phân của 10101_2 = 16 + 4 + 1 = 21. Công thức `stt = 2^5 - 21 = 32 - 21 = 11`." },
                { q: "Có thể giải bài sinh ngược này bằng cách dùng sinh thuận rồi lưu tất cả vào mảng sau đó in ngược lại được không?", options: ["Được, nhưng tốn bộ nhớ lưu 2^n xâu và chậm hơn nhiều so với sinh ngược trực tiếp", "Không thể làm được", "Nhanh hơn sinh ngược trực tiếp", "Bị lỗi tràn ngăn xếp"], ans: 0, explain: "Sinh ngược trực tiếp chỉ tốn bộ nhớ O(n) và dừng ngay tại `stt == R` mà không cần sinh tới `2^n`." },
                { q: "Nếu đề bài cho `L = R`, chương trình trên sẽ in ra bao nhiêu dòng?", options: ["1 dòng duy nhất", "0 dòng", "2 dòng", "R dòng"], ans: 0, explain: "Khi L = R, chỉ có duy nhất giá trị `stt = L` thỏa mãn `stt >= L && stt <= R`." },
                { q: "Độ phức tạp bộ nhớ (Space Complexity) của đoạn code TRR1_3016 là:", options: ["O(n)", "O(2^n)", "O(n^2)", "O(1)"], ans: 0, explain: "Chỉ dùng một mảng `x[25]` kích thước tỷ lệ thuận với n." }
            ]
        },
        {
            code: "TRR1_3024",
            title: "Liệt kê hoán vị có điều kiện sử dụng phương pháp quay lui",
            statement: "Cho số nguyên dương n (1 <= n <= 10) và một số nguyên dương K (1 <= K <= n). Sử dụng phương pháp quay lui, hãy liệt kê theo thứ tự từ điển tất cả các hoán vị X = (x1, x2, ..., xn) của tập {1, 2, ..., n} thỏa mãn điều kiện phần tử đứng đầu tiên bằng K (tức là x1 = K).",
            inputSpec: "Một dòng chứa hai số nguyên dương n và K (1 <= K <= n <= 10).",
            outputSpec: "Gồm (n - 1)! dòng, mỗi dòng ghi một hoán vị thỏa mãn theo thứ tự từ điển tăng dần.",
            sampleIn: "4 3",
            sampleOut: "3 1 2 4\n3 1 4 2\n3 2 1 4\n3 2 4 1\n3 4 1 2\n3 4 2 1",
            analysis: [
                "<b>Bước 1 — Thiết lập bài toán Quay lui hoán vị:</b> Ta cần điền giá trị cho mảng <code>x[1..n]</code>, dùng mảng <code>bool used[15]</code> để đánh dấu các số đã xuất hiện.",
                "<b>Bước 2 — Xử lý điều kiện x[1] = K ngay từ gốc cây tìm kiếm:</b> Thay vì sinh hết <code>n!</code> hoán vị rồi mới kiểm tra <code>if (x[1] == K)</code>, ta gán cứng <code>x[1] = K; used[K] = true;</code> ngay trong hàm <code>main()</code>, sau đó gọi đệ quy bắt đầu từ vị trí thứ 2: <code>Try(2)</code>!",
                "<b>Bước 3 — Hàm đệ quy Try(int i):</b> Duyệt <code>j</code> từ <code>1</code> đến <code>n</code>. Nếu <code>!used[j]</code> thì gán <code>x[i] = j; used[j] = true;</code>, nếu <code>i == n</code> thì in nghiệm, ngược lại gọi <code>Try(i + 1)</code>, cuối cùng trả lại <code>used[j] = false;</code>."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, K, x[15];
bool used[15]; // Mảng đánh dấu số j đã được sử dụng hay chưa

void in_kq() {
    for (int i = 1; i <= n; i++) cout << x[i] << " ";
    cout << endl;
}

// Hàm quay lui xây dựng phần tử thứ i của hoán vị (từ vị trí 2 đến n)
void Try(int i) {
    for (int j = 1; j <= n; j++) {
        if (!used[j]) {      // Nếu số j chưa được dùng
            x[i] = j;        // Chọn số j đặt vào vị trí i
            used[j] = true;  // Đánh dấu số j đã dùng
            
            if (i == n) in_kq(); // Đã điền đủ n vị trí -> in kết quả
            else Try(i + 1);     // Chưa đủ -> điền tiếp vị trí i + 1
            
            used[j] = false; // QUAY LUI: Trả lại số j để thử nhánh khác
        }
    }
}

int main() {
    cin >> n >> K;
    memset(used, false, sizeof(used)); // Khởi tạo tất cả các số đều chưa dùng
    
    x[1] = K;        // Cố định phần tử đầu tiên x[1] = K theo đề bài
    used[K] = true;  // Đánh dấu số K đã được sử dụng ở vị trí 1
    
    if (n == 1) in_kq(); // Trường hợp biên n = 1 thì in luôn
    else Try(2);         // Bắt đầu quay lui từ vị trí thứ 2
    
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong hàm `main()` của bài TRR1_3024 ta phải xử lý riêng trường hợp biên `if (n == 1) in_kq(); else Try(2);`?", options: ["Vì nếu n = 1 mà gọi `Try(2)`, vòng lặp `i == n` (2 == 1) sẽ không bao giờ đúng và chạy vượt quá n!", "Vì n = 1 không có hoán vị nào", "Để tối ưu tốc độ", "Vì hàm Try() không nhận số 2"], ans: 0, explain: "Khi `n = 1`, `x[1] = K` đã hoàn thành cấu hình có độ dài 1 rồi. Nếu gọi `Try(2)` thì điều kiện dừng `if (i == n)` sẽ bị vượt qua (vì 2 > 1) gây lỗi!" },
                { q: "Nếu trong hàm `main()` ta quên dòng `used[K] = true;` sau khi gán `x[1] = K;`, lỗi gì sẽ xảy ra?", options: ["Số K sẽ bị lặp lại lần thứ hai ở các vị trí sau (ví dụ 3 1 3 2), tạo ra dãy KHÔNG phải hoán vị!", "Chương trình không in ra gì cả", "Bị tràn ngăn xếp đệ quy", "Chỉ in ra 1 dòng"], ans: 0, explain: "Nếu không đánh dấu `used[K] = true`, hàm `Try(2)` thấy `used[K]` vẫn bằng `false` nên lại bốc số `K` đặt vào `x[2]`, `x[3]`..." },
                { q: "Tại sao việc cố định `x[1] = K` rồi gọi `Try(2)` lại tốt hơn việc gọi `Try(1)` và kiểm tra `if (x[1] == K)` lúc in?", options: ["Giảm số nhánh phải duyệt đi n lần (chỉ duyệt (n-1)! nhánh thay vì n! nhánh) và đảm bảo đúng tinh thần cắt nhánh quay lui", "Cả hai cách tốn thời gian y hệt nhau", "Gọi Try(1) không thể in đúng thứ tự từ điển", "Gọi Try(1) bị lỗi biên dịch"], ans: 0, explain: "Với n = 10, `Try(2)` chỉ duyệt 9! = 362,880 cấu hình thay vì 10! = 3,628,800 cấu hình — nhanh hơn gấp 10 lần!" },
                { q: "Nếu đề bài đổi điều kiện thành: 'Phần tử CUỐI CÙNG bằng K (x[n] = K)', ta sửa code như thế nào gọn nhất?", options: ["Gán `x[n] = K; used[K] = true;` trong main, gọi `Try(1)` và đổi điều kiện dừng trong `Try(i)` thành `if (i == n - 1) in_kq();`", "Không thể làm bằng quay lui", "Đảo ngược mảng lúc in", "Gọi Try(n)"], ans: 0, explain: "Cố định `x[n] = K`, đánh dấu `used[K] = true`, sau đó chỉ cần quay lui từ `i = 1` đến `i = n - 1` là xong!" },
                { q: "Với Input `n = 5, K = 2`, chương trình sẽ in ra tổng cộng bao nhiêu hoán vị?", options: ["24", "120", "60", "6"], ans: 0, explain: "(5 - 1)! = 4! = 24 hoán vị." },
                { q: "Lệnh `memset(used, false, sizeof(used));` có chức năng gì?", options: ["Gán toàn bộ các ô nhớ của mảng `used` về giá trị `false` (0)", "Xóa mảng `used` khỏi RAM", "Sắp xếp mảng `used`", "Đếm số phần tử `false` trong `used`"], ans: 0, explain: "`memset` là hàm gán byte nhanh trong C++, rất tiện để reset mảng `bool` hoặc mảng số nguyên về `0` hoặc `-1`." },
                { q: "Nếu muốn liệt kê các hoán vị có `x[1] = K` theo thứ tự từ điển GIẢM DẦN, ta chỉ cần sửa dòng nào trong hàm `Try(int i)`?", options: ["Đổi `for (int j = 1; j <= n; j++)` thành `for (int j = n; j >= 1; j--)`", "Đổi `Try(i + 1)` thành `Try(i - 1)`", "Đổi `used[j] = false` thành `true`", "In mảng từ n về 1"], ans: 0, explain: "Trong quay lui, thứ tự duyệt giá trị `j` quyết định thứ tự từ điển của nghiệm sinh ra. Duyệt `j` giảm dần từ `n` về `1` sẽ sinh nghiệm theo thứ tự từ điển ngược!" },
                { q: "Trong hàm `Try(int i)`, điều gì xảy ra nếu ta đặt lệnh `used[j] = false;` BÊN TRONG khối `else` (tức là chỉ chạy khi `i != n`)?", options: ["Sai hoàn toàn vì ở bước cuối `i == n`, số `j` không được trả lại nên không thể tạo được hoán vị tiếp theo!", "Vẫn chạy đúng bình thường", "Chạy nhanh hơn", "Bị lỗi biên dịch"], ans: 0, explain: "Ở mọi bước `i` (kể cả `i == n`), sau khi thử xong giá trị `j` đều phải trả lại `used[j] = false;` ở ngoài câu lệnh `if/else`." },
                { q: "Hoán vị cuối cùng được in ra với Input `n = 4, K = 3` là:", options: ["3 4 2 1", "3 1 2 4", "4 3 2 1", "3 4 1 2"], ans: 0, explain: "Cố định 3 ở đầu, 3 số còn lại {1, 2, 4} xếp giảm dần là 4, 2, 1 => `3 4 2 1`." },
                { q: "Độ phức tạp thời gian của thuật toán quay lui trong bài TRR1_3024 là:", options: ["O(n!)", "O(2^n)", "O(n^2)", "O(n log n)"], ans: 0, explain: "Số lượng nghiệm là (n - 1)!, mỗi nghiệm mất O(n) để in => n * (n - 1)! = O(n!)." }
            ]
        },
        {
            code: "TRR1_3025",
            title: "Liệt kê tổ hợp có điều kiện sử dụng phương pháp quay lui",
            statement: "Cho hai số nguyên dương n, k (1 <= k <= n <= 20) và một số nguyên dương M (1 <= M <= n - k + 1). Sử dụng phương pháp quay lui, hãy liệt kê theo thứ tự từ điển tất cả các tổ hợp chập k của tập {1, 2, ..., n} thỏa mãn điều kiện phần tử đầu tiên của tổ hợp bằng M (tức là x1 = M).",
            inputSpec: "Một dòng chứa 3 số nguyên dương n, k, M (1 <= k <= n <= 20, 1 <= M <= n - k + 1).",
            outputSpec: "Gồm C(n - M, k - 1) dòng, mỗi dòng in ra một tổ hợp thỏa mãn theo thứ tự từ điển.",
            sampleIn: "6 3 2",
            sampleOut: "2 3 4\n2 3 5\n2 3 6\n2 4 5\n2 4 6\n2 5 6",
            analysis: [
                "<b>Bước 1 — Nhắc lại công thức quay lui tổ hợp chuẩn Slide PTIT:</b> Để sinh tổ hợp <code>x[1..k]</code>, tại bước <code>i</code> biến chạy <code>j</code> duyệt từ <code>x[i - 1] + 1</code> đến <code>n - k + i</code>.",
                "<b>Bước 2 — Áp đặt điều kiện x[1] = M:</b> Gán cứng <code>x[1] = M;</code> ngay trong hàm <code>main()</code>. Nếu <code>k == 1</code> thì in luôn <code>M</code>; ngược lại gọi đệ quy từ phần tử thứ 2: <code>Try(2)</code>!",
                "<b>Bước 3 — Kiểm tra tính tự động của vòng lặp:</b> Khi gọi <code>Try(2)</code>, vòng lặp tự động cho <code>j</code> chạy từ <code>x[1] + 1 = M + 1</code> đến <code>n - k + 2</code> — chuẩn xác tuyệt đối!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, k, M, x[25];

void in_kq() {
    for (int i = 1; i <= k; i++) cout << x[i] << " ";
    cout << endl;
}

// Hàm quay lui xây dựng phần tử thứ i của tổ hợp (từ 2 đến k)
void Try(int i) {
    // j bắt đầu từ x[i - 1] + 1 để đảm bảo tăng dần, kết thúc ở n - k + i
    for (int j = x[i - 1] + 1; j <= n - k + i; j++) {
        x[i] = j;
        if (i == k) in_kq(); // Đã chọn đủ k phần tử -> in tổ hợp
        else Try(i + 1);     // Chọn tiếp phần tử thứ i + 1
    }
}

int main() {
    cin >> n >> k >> M;
    x[1] = M;            // Cố định phần tử đầu tiên x[1] = M
    if (k == 1) in_kq(); // Nếu tổ hợp chỉ có 1 phần tử thì in luôn
    else Try(2);         // Bắt đầu quay lui từ phần tử thứ 2
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong hàm quay lui tổ hợp `Try(int i)` ta KHÔNG cần dùng mảng đánh dấu `bool used[]` như trong bài hoán vị?", options: ["Vì vòng lặp `for (int j = x[i - 1] + 1; ...)` luôn ép `x[i] > x[i - 1]`, nên các phần tử tự động tăng dần và không bao giờ trùng nhau!", "Vì tổ hợp được phép lặp lại phần tử", "Vì compiler C++ tự đánh dấu giúp", "Vì mảng x tự xóa phần tử cũ"], ans: 0, explain: "Tính chất tăng ngặt `x[1] < x[2] < ... < x[k]` đảm bảo mỗi phần tử được chọn ở bước sau luôn lớn hơn hẳn mọi phần tử đã chọn trước đó nên không bao giờ trùng!" },
                { q: "Với `n = 6, k = 3, M = 2`, có tất cả bao nhiêu tổ hợp thỏa mãn điều kiện `x[1] = 2`?", options: ["C(6 - 2, 3 - 1) = C(4, 2) = 6 tổ hợp", "C(6, 3) = 20 tổ hợp", "C(5, 2) = 10 tổ hợp", "4 tổ hợp"], ans: 0, explain: "Cố định x[1] = 2, ta cần chọn thêm k - 1 = 2 phần tử từ tập {3, 4, 5, 6} (gồm 6 - 2 = 4 phần tử) => C(4, 2) = 6 tổ hợp." },
                { q: "Điều kiện ràng buộc đầu vào `1 <= M <= n - k + 1` có ý nghĩa toán học gì?", options: ["Nếu M > n - k + 1 thì phía sau M không còn đủ k - 1 số lớn hơn M để tạo thành tổ hợp chập k (tức là vô nghiệm)", "M phải là số lẻ", "M phải nhỏ hơn k", "Không có ý nghĩa gì"], ans: 0, explain: "Ví dụ n = 6, k = 3: giá trị lớn nhất có thể của x[1] là 6 - 3 + 1 = 4 (tổ hợp 4 5 6). Nếu M = 5 thì không thể chọn được 3 số tăng dần <= 6." },
                { q: "Khi gọi `Try(2)` với `n = 6, k = 3, M = 2`, biến `j` trong `Try(2)` sẽ chạy qua những giá trị nào?", options: ["j = 3, 4, 5", "j = 2, 3, 4, 5, 6", "j = 3, 4, 5, 6", "j = 1, 2, 3"], ans: 0, explain: "`x[1] + 1 = 2 + 1 = 3`, và cận trên `n - k + 2 = 6 - 3 + 2 = 5`. Vậy `j` chạy 3, 4, 5." },
                { q: "Nếu đề bài đổi điều kiện thành: 'Phần tử đầu tiên của tổ hợp LỚN HƠN HOẶC BẰNG M (x[1] >= M)', ta sửa hàm `main()` như thế nào?", options: ["Gán `x[0] = M - 1;` và gọi `Try(1)` (không cần gán cứng x[1])", "Gán `x[1] = M` và gọi `Try(2)`", "Gán `x[0] = M` và gọi `Try(1)`", "Không làm được bằng quay lui"], ans: 0, explain: "Nếu đặt `x[0] = M - 1` và gọi `Try(1)`, vòng lặp ở `Try(1)` sẽ chạy từ `j = x[0] + 1 = M` đến `n - k + 1`, sinh ra tất cả tổ hợp có `x[1] >= M`!" },
                { q: "Với Input `n = 5, k = 1, M = 4`, chương trình in ra kết quả gì?", options: ["4", "4 5", "1 2 3 4", "Không in gì"], ans: 0, explain: "Khi `k == 1`, câu lệnh `if (k == 1) in_kq();` được thực thi và in ra `x[1]` tức là `4`." },
                { q: "Tổ hợp cuối cùng được in ra với Input `n = 7, k = 4, M = 3` là:", options: ["3 5 6 7", "3 4 5 6", "4 5 6 7", "3 4 6 7"], ans: 0, explain: "x[1] = 3 cố định, 3 phần tử sau nhận giá trị lớn nhất có thể của tập {1..7} là 5, 6, 7 => `3 5 6 7`." },
                { q: "Nếu viết nhầm cận trên trong vòng lặp thành `j <= n` thay vì `j <= n - k + i`, chương trình sẽ gặp hiện tượng gì?", options: ["Vẫn in ra ĐÚNG các tổ hợp hợp lệ (vì các nhánh thiếu phần tử sẽ tự bị chặn bởi `j <= n` ở bước sau), nhưng tốn thêm nhiều bước lặp đệ quy vô ích", "In ra sai các tổ hợp", "Bị tràn mảng", "Bị lặp vô tận"], ans: 0, explain: "Ví dụ n = 5, k = 3: ở i = 1 nếu j = 4, sang i = 2 j = 5, sang i = 3 j chạy từ 6 <= 5 (sai nên tự dừng). Tuy nhiên `n - k + i` là chuẩn tối ưu của thuật toán." },
                { q: "Trong C++, tại sao không cần viết lệnh `x[i] = 0;` để xóa giá trị cũ sau khi quay lui trong bài tổ hợp?", options: ["Vì ở lượt lặp tiếp theo của vòng `for`, lệnh `x[i] = j;` sẽ trực tiếp ghi đè giá trị mới lên `x[i]`", "Vì biến `x[i]` tự reset về 0", "Vì mảng chỉ dùng 1 lần", "Bắt buộc phải ghi `x[i] = 0`"], ans: 0, explain: "Trong quay lui tổ hợp/nhị phân không dùng mảng đánh dấu phụ, việc gán `x[i] = j` ở bước kế tiếp sẽ tự động đè lên giá trị cũ của `x[i]`." },
                { q: "Độ phức tạp thời gian của bài TRR1_3025 là:", options: ["O(k * C(n - M, k - 1))", "O(n!)", "O(2^n)", "O(n^2)"], ans: 0, explain: "Chương trình sinh đúng `C(n - M, k - 1)` tổ hợp, mỗi tổ hợp mất O(k) để in." }
            ]
        },
        {
            code: "TRR1_3026",
            title: "Liệt kê tổ hợp có điều kiện sử dụng phương pháp quay lui - dạng 2",
            statement: "Cho hai số nguyên dương n, k (1 <= k <= n <= 20) và một số nguyên dương M (k <= M <= n). Sử dụng phương pháp quay lui, hãy liệt kê theo thứ tự từ điển tất cả các tổ hợp chập k của tập {1, 2, ..., n} thỏa mãn điều kiện phần tử CUỐI CÙNG của tổ hợp bằng M (tức là xk = M).",
            inputSpec: "Một dòng chứa 3 số nguyên dương n, k, M (1 <= k <= n <= 20, k <= M <= n).",
            outputSpec: "Gồm C(M - 1, k - 1) dòng, mỗi dòng in ra một tổ hợp thỏa mãn theo thứ tự từ điển.",
            sampleIn: "6 3 5",
            sampleOut: "1 2 5\n1 3 5\n1 4 5\n2 3 5\n2 4 5\n3 4 5",
            analysis: [
                "<b>Bước 1 — Phân tích cấu trúc tổ hợp khi cố định x[k] = M:</b> Vì tổ hợp có tính chất tăng ngặt <code>x[1] &lt; x[2] &lt; ... &lt; x[k - 1] &lt; x[k] = M</code>, nên <code>k - 1</code> phần tử đứng đầu thực chất chính là một <b>tổ hợp chập k - 1 của tập {1, 2, ..., M - 1}</b>!",
                "<b>Bước 2 — Lập trình cực gọn bằng Quay lui:</b><br>• Gán cứng <code>x[k] = M;</code> và <code>x[0] = 0;</code>.<br>• Nếu <code>k == 1</code> thì in luôn <code>M</code>.<br>• Nếu <code>k &gt; 1</code>, gọi <code>Try(1)</code> để chọn <code>k - 1</code> phần tử đầu tiên lấy từ tập <code>{1 .. M - 1}</code>: tại bước <code>i</code> (từ <code>1</code> đến <code>k - 1</code>), biến <code>j</code> chạy từ <code>x[i - 1] + 1</code> đến <code>(M - 1) - (k - 1) + i = M - k + i</code>!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, k, M, x[25];

void in_kq() {
    for (int i = 1; i <= k; i++) cout << x[i] << " ";
    cout << endl;
}

// Quay lui chọn k - 1 phần tử đầu tiên trong tập {1, 2, ..., M - 1}
void Try(int i) {
    // Cận trên của vị trí i là (M - 1) - (k - 1) + i = M - k + i
    for (int j = x[i - 1] + 1; j <= M - k + i; j++) {
        x[i] = j;
        if (i == k - 1) in_kq(); // Đã chọn xong k - 1 phần tử đầu (x[k] đã có sẵn = M)
        else Try(i + 1);
    }
}

int main() {
    cin >> n >> k >> M;
    x[0] = 0;
    x[k] = M; // Cố định phần tử cuối cùng x[k] = M
    
    if (k == 1) in_kq();
    else Try(1); // Quay lui từ phần tử đầu tiên x[1] đến x[k - 1]
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong hàm `Try(int i)` của bài TRR1_3026, cận trên của `j` lại là `M - k + i` chứ không phải `n - k + i`?", options: ["Vì x[k] = M cố định nên k - 1 phần tử đứng trước phải nhỏ hơn hẳn M (tức là chọn từ 1 đến M - 1)", "Vì M luôn lớn hơn n", "Để tránh tràn mảng", "Vì k luôn bằng M"], ans: 0, explain: "Ta đang chọn `k' = k - 1` phần tử từ tập `n' = M - 1` số đầu tiên. Thay vào công thức chuẩn `n' - k' + i` ta được `(M - 1) - (k - 1) + i = M - k + i`." },
                { q: "Với `n = 7, k = 4, M = 6` (chính là Câu hỏi 3.46 Slide PTIT!), tổ hợp cuối cùng được in ra bởi chương trình này là gì?", options: ["3 4 5 6", "1 2 3 6", "4 5 6 7", "2 3 4 6"], ans: 0, explain: "Khi `i` chạy tối đa tới `M - k + i = 6 - 4 + i = 2 + i`: x[1]=3, x[2]=4, x[3]=5 và x[4]=6 cố định => `3 4 5 6`." },
                { q: "Số lượng tổ hợp thỏa mãn bài toán TRR1_3026 phụ thuộc vào những tham số nào?", options: ["Chỉ phụ thuộc vào M và k (bằng C(M - 1, k - 1)), không phụ thuộc vào n (miễn M <= n)", "Phụ thuộc vào cả n, k, M", "Chỉ phụ thuộc vào n và k", "Luôn bằng M - k"], ans: 0, explain: "Vì các phần tử đều <= x[k] = M nên các số từ M + 1 đến n không bao giờ xuất hiện trong tổ hợp!" },
                { q: "Nếu Input là `n = 10, k = 4, M = 4`, chương trình in ra bao nhiêu dòng và nội dung là gì?", options: ["1 dòng duy nhất: 1 2 3 4", "4 dòng", "0 dòng", "C(10, 4) dòng"], ans: 0, explain: "Khi M = k = 4, C(4 - 1, 4 - 1) = C(3, 3) = 1 tổ hợp duy nhất là `1 2 3 4`." },
                { q: "Điều kiện dừng đệ quy trong hàm `Try(int i)` của bài này là `if (i == k - 1)` thay vì `if (i == k)` vì sao?", options: ["Vì phần tử thứ k (`x[k]`) đã được gán cố định bằng M từ trước rồi, nên chỉ cần tìm đến phần tử thứ `k - 1` là đủ bộ k phần tử", "Vì mảng chỉ có k - 1 phần tử", "Để bỏ qua phần tử cuối", "Vì `i` bắt đầu từ 0"], ans: 0, explain: "Tổ hợp có k phần tử `x[1..k]`. Đã có `x[k] = M` nên khi `i` đạt tới `k - 1` là cả `k` phần tử đã đầy đủ." },
                { q: "So sánh bài TRR1_3025 (cố định đầu `x[1] = M`) và TRR1_3026 (cố định cuối `x[k] = M`), điểm khác biệt cốt lõi trong cách cài đặt quay lui là gì?", options: ["TRR1_3025 cố định đầu nên quay lui nửa sau `Try(2..k)`; TRR1_3026 cố định cuối nên quay lui nửa đầu `Try(1..k-1)`", "Cả hai đều gọi Try(1)", "TRR1_3026 phải dùng prev_permutation", "TRR1_3025 không cần điều kiện k == 1"], ans: 0, explain: "Đây là tư duy đối xứng rất hay trong thiết kế thuật toán quay lui có ràng buộc vị trí." },
                { q: "Với `n = 8, k = 3, M = 6`, có tất cả bao nhiêu tổ hợp được in ra?", options: ["C(5, 2) = 10", "C(6, 3) = 20", "C(7, 2) = 21", "C(8, 3) = 56"], ans: 0, explain: "C(M - 1, k - 1) = C(6 - 1, 3 - 1) = C(5, 2) = 10." },
                { q: "Nếu đề bài đổi điều kiện thành: 'Phần tử cuối cùng x[k] NHỎ HƠN HOẶC BẰNG M (x[k] <= M)', ta chỉ cần sửa 1 chỗ duy nhất nào từ hàm quay lui tổ hợp cơ bản?", options: ["Đổi cận trên trong vòng lặp `Try(i)` từ `n - k + i` thành `M - k + i` và gọi `Try(1)` đến `i == k`", "Gán x[k] = M", "Gọi Try(2)", "Đổi x[0] = M"], ans: 0, explain: "x[k] <= M nghĩa là toàn bộ k phần tử của tổ hợp đều lấy từ tập {1, 2, ..., M}, nên bài toán trở thành liệt kê tổ hợp chập k của M!" },
                { q: "Tổ hợp ĐẦU TIÊN được in ra với Input `n = 9, k = 4, M = 7` là:", options: ["1 2 3 7", "4 5 6 7", "1 2 3 4", "3 4 5 7"], ans: 0, explain: "k - 1 = 3 phần tử đầu tiên nhỏ nhất là 1, 2, 3, ghép với x[4] = 7 => `1 2 3 7`." },
                { q: "Độ phức tạp thời gian của thuật toán TRR1_3026 là:", options: ["O(k * C(M - 1, k - 1))", "O(n!)", "O(2^M)", "O(M^2)"], ans: 0, explain: "Sinh đúng `C(M - 1, k - 1)` cấu hình, mỗi cấu hình mất O(k) để in." }
            ]
        },
        {
            code: "TRR1_3027",
            title: "Liệt kê xâu nhị phân có điều kiện sử dụng phương pháp quay lui",
            statement: "Cho số nguyên dương n (1 <= n <= 20) và số nguyên không âm K (0 <= K <= n). Sử dụng phương pháp quay lui, hãy liệt kê theo thứ tự từ điển tất cả các xâu nhị phân độ dài n có chứa ĐÚNG K bit 1.",
            inputSpec: "Một dòng chứa hai số nguyên n và K (1 <= n <= 20, 0 <= K <= n).",
            outputSpec: "Gồm C(n, K) dòng, mỗi dòng ghi một xâu nhị phân độ dài n có đúng K bit 1 theo thứ tự từ điển tăng dần.",
            sampleIn: "4 2",
            sampleOut: "0011\n0101\n0110\n1001\n1010\n1100",
            analysis: [
                "<b>Bước 1 — Thiết kế hàm quay lui có kèm biến đếm số bit 1 (Cắt nhánh thông minh):</b><br>Gọi hàm <code>Try(int i, int cnt1)</code> là đang chọn bit cho vị trí thứ <code>i</code> và đã có <code>cnt1</code> bit <code>1</code> ở các vị trí từ <code>1</code> đến <code>i - 1</code>.",
                "<b>Bước 2 — Hai điều kiện cắt nhánh tối ưu tốc độ (quan trọng!):</b><br>• <b>Nhánh chọn <code>x[i] = 0</code>:</b> Chỉ được chọn bit <code>0</code> nếu số vị trí còn lại <code>(n - i)</code> vẫn đủ để điền nốt số bit <code>1</code> còn thiếu <code>(K - cnt1)</code>, tức là <code>cnt1 + (n - i) &gt;= K</code>.<br>• <b>Nhánh chọn <code>x[i] = 1</code>:</b> Chỉ được chọn bit <code>1</code> nếu hiện tại chưa đủ <code>K</code> bit <code>1</code>, tức là <code>cnt1 + 1 &le; K</code>.",
                "<b>Bước 3 — Lợi ích:</b> Nhờ 2 điều kiện cắt nhánh trên, chương trình chỉ đi đúng vào <code>C(n, K)</code> nhánh hợp lệ mà không lãng phí thời gian duyệt các nhánh sai!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, K, x[25];

void in_kq() {
    for (int i = 1; i <= n; i++) cout << x[i];
    cout << endl;
}

// i: vị trí bit đang xét (1..n)
// cnt1: số lượng bit 1 đã chọn từ vị trí 1 đến i - 1
void Try(int i, int cnt1) {
    // Thử đặt bit 0 trước (để đảm bảo thứ tự từ điển tăng dần: 0 trước 1)
    // Chỉ đặt 0 nếu n - i vị trí còn lại vẫn đủ chỗ cho (K - cnt1) bit 1 còn thiếu
    if (cnt1 + (n - i) >= K) {
        x[i] = 0;
        if (i == n) in_kq();
        else Try(i + 1, cnt1); // Giữ nguyên số bit 1
    }
    
    // Thử đặt bit 1 nếu tổng số bit 1 chưa vượt quá K
    if (cnt1 + 1 <= K) {
        x[i] = 1;
        if (i == n) in_kq();
        else Try(i + 1, cnt1 + 1); // Tăng số bit 1 lên 1
    }
}

int main() {
    cin >> n >> K;
    Try(1, 0); // Bắt đầu từ vị trí 1 với 0 bit 1 đã chọn
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong hàm `Try(int i, int cnt1)` ta phải xét nhánh `x[i] = 0` trước rồi mới xét nhánh `x[i] = 1`?", options: ["Để các xâu nhị phân in ra có thứ tự từ điển tăng dần (xâu bắt đầu bằng 0 đứng trước xâu bắt đầu bằng 1)", "Vì bit 0 chạy nhanh hơn bit 1", "Vì điều kiện `cnt1 + 1 <= K` bắt buộc đứng sau", "Đảo ngược thứ tự hai câu lệnh `if` cũng in ra kết quả giống hệt"], ans: 0, explain: "Thứ tự từ điển quy định ký tự `'0'` đứng trước ký tự `'1'`. Nếu đặt `x[i] = 1` trước, xâu `1100` sẽ bị in ra đầu tiên (thứ tự ngược)." },
                { q: "Điều kiện `if (cnt1 + (n - i) >= K)` khi chọn `x[i] = 0` có ý nghĩa gì?", options: ["Cắt nhánh sớm: nếu đặt bit 0 ở vị trí i mà tất cả n - i vị trí còn lại đều đặt bit 1 vẫn không đủ K bit 1 thì không đi nhánh này nữa", "Kiểm tra xem đã đủ K bit 0 chưa", "Đảm bảo không có hai số 0 đứng cạnh nhau", "Bắt buộc phải có để tránh lỗi chia cho 0"], ans: 0, explain: "Ví dụ `n = 4, K = 3`: tại `i = 1`, `cnt1 = 0`. Nếu đặt `x[1] = 0` thì `0 + (4 - 1) = 3 >= 3` (vẫn đủ). Nhưng tại `i = 2` nếu tiếp tục đặt `x[2] = 0` thì `0 + (4 - 2) = 2 < 3` (thiếu bit 1) => cắt bỏ ngay nhánh `00xx`!" },
                { q: "Với `n = 20, K = 1`, nếu KHÔNG dùng 2 điều kiện cắt nhánh mà duyệt đủ `2^20` xâu rồi mới đếm bit 1 ở lá, chương trình sẽ duyệt bao nhiêu nút lá so với dùng cắt nhánh?", options: ["1,048,576 nút lá so với chỉ 20 nút lá (chậm hơn gấp 50,000 lần!)", "20 nút lá so với 10 nút lá", "Bằng nhau", "400 nút lá"], ans: 0, explain: "Với n = 20, K = 1, chỉ có C(20, 1) = 20 xâu hợp lệ. Cắt nhánh giúp chương trình chỉ đi đúng 20 nhánh thay vì 1,048,576 nhánh!" },
                { q: "Nếu Input là `n = 5, K = 0`, nhánh nào trong hàm `Try` sẽ được thực thi?", options: ["Chỉ duy nhất nhánh `x[i] = 0` chạy 5 lần, in ra `00000`", "Chỉ nhánh `x[i] = 1` chạy", "Cả hai nhánh đều không chạy", "In ra `11111`"], ans: 0, explain: "Khi K = 0, điều kiện `cnt1 + 1 <= 0` luôn sai nên nhánh đặt bit 1 bị khóa hoàn toàn; chương trình chỉ đặt bit 0 và in ra `00000`." },
                { q: "Nếu đề bài đổi yêu cầu thành: 'Liệt kê các xâu nhị phân độ dài n có TỔNG SỐ BIT 1 LÀ SỐ CHẴN', ta sửa điều kiện ở bước cuối `i == n` như thế nào?", options: ["Bỏ 2 điều kiện cắt nhánh trung gian, tại `i == n` kiểm tra `if (cnt1 % 2 == 0) in_kq();`", "Giữ nguyên `cnt1 + 1 <= K`", "Kiểm tra `cnt1 % 2 == 1`", "Chỉ in khi `cnt1 == 0`"], ans: 0, explain: "Vì mọi tiền tố độ dài n - 1 đều có thể bổ sung bit 0 hoặc bit 1 ở vị trí cuối cùng để thành tổng chẵn, nên ta duyệt đủ 2^n xâu và kiểm tra `cnt1 % 2 == 0` tại `i == n`." },
                { q: "Có thể giải bài TRR1_3027 bằng thuật toán sinh tổ hợp chập K của n không? Nếu có thì ánh xạ như thế nào?", options: ["Có! Sinh từng tổ hợp chập K của n (gồm K vị trí), tại K vị trí đó đặt bit 1, các vị trí còn lại đặt bit 0 (nhưng muốn tăng dần từ điển thì đặt bit 0 tại K vị trí tổ hợp)", "Không thể dùng tổ hợp được", "Phải dùng sinh hoán vị", "Chỉ dùng được khi K = n/2"], ans: 0, explain: "Xâu nhị phân có K bit 1 tương ứng 1-1 với cách chọn K vị trí đặt bit 1 trong n vị trí (C(n, K) cách)." },
                { q: "Trong lời gọi đệ quy `Try(i + 1, cnt1 + 1);`, tại sao không viết `cnt1++; Try(i + 1, cnt1);`?", options: ["Vì `cnt1++` làm thay đổi giá trị biến `cnt1` của lời gọi hiện tại, nếu không trừ lại sau đó sẽ làm sai các nhánh khác", "Viết như vậy cũng hoàn toàn đúng", "C++ cấm dùng `++` trong hàm đệ quy", "Bị lỗi biên dịch"], ans: 0, explain: "Truyền biểu thức `cnt1 + 1` trực tiếp vào tham số hàm giúp biến `cnt1` cục bộ của tầng đệ quy hiện tại được giữ nguyên vẹn mà không cần thao tác trả lại." },
                { q: "Với `n = 5, K = 3`, xâu nhị phân ĐẦU TIÊN và CUỐI CÙNG được in ra lần lượt là:", options: ["00111 và 11100", "11100 và 00111", "01011 và 11010", "00011 và 11000"], ans: 0, explain: "Nhỏ nhất theo thứ tự từ điển là dồn toàn bộ bit 0 lên đầu (`00111`), lớn nhất là dồn toàn bộ bit 1 lên đầu (`11100`)." },
                { q: "Nếu đề bài thêm ràng buộc: 'Có đúng K bit 1 VÀ KHÔNG có hai bit 1 nào đứng cạnh nhau', ta thêm điều kiện gì vào nhánh đặt bit 1?", options: ["if (cnt1 + 1 <= K && (i == 1 || x[i - 1] == 0))", "if (cnt1 + 1 <= K && x[i - 1] == 1)", "if (i % 2 == 1)", "Không thể thêm điều kiện vào quay lui"], ans: 0, explain: "Chỉ được phép đặt `x[i] = 1` nếu đây là vị trí đầu tiên (`i == 1`) hoặc ký tự đứng ngay trước nó là `0` (`x[i - 1] == 0`)." },
                { q: "Số dòng in ra màn hình của bài TRR1_3027 với Input `n = 6, K = 2` là:", options: ["15", "30", "64", "12"], ans: 0, explain: "C(6, 2) = (6 × 5) / 2 = 15 dòng." }
            ]
        }
    ]
};
