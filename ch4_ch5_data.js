window.CH4_DATA = {
    id: 4,
    day: 3,
    title: "Chương 4 — Bài toán Tối ưu & Thuật toán Nhánh cận (6 bài)",
    subtitle: "Làm chủ thuật toán Branch & Bound: Cái túi 01, Phân việc 01→04 & Người du lịch 02",
    theory: `
        <div class='space-y-8'>
            <!-- PHẦN A: TƯ DUY C++ CHO THUẬT TOÁN NHÁNH CẬN -->
            <div class='bg-blue-50/70 border border-blue-200 rounded-2xl p-5 space-y-4'>
                <div class='flex items-center gap-2'>
                    <span class='bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg'>PHẦN A</span>
                    <h3 class='font-extrabold text-lg text-blue-950'>C++ Cho Người Mất Gốc: Biến Kỷ Lục, Mảng Phương Án & Cắt Tỉa Nhánh</h3>
                </div>
                <div class='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div class='bg-white p-4 rounded-xl border border-blue-100 space-y-2'>
                        <h4 class='font-bold text-sm text-blue-800'>1. Bộ đôi biến sống còn: fopt và xopt[]</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Khác với Chương 3 (in ra <i>tất cả</i> nghiệm), Chương 4 chỉ tìm <b>1 nghiệm tốt nhất (Max hoặc Min)</b>:
                        </p>
                        <ul class='text-xs text-slate-700 space-y-1.5 list-disc pl-4'>
                            <li><b>Bài toán tìm MAX (Cái túi):</b> Khởi tạo kỷ lục ban đầu thật nhỏ: <code>int fopt = -1;</code> (hoặc <code>-1e9</code>). Mỗi khi gặp nghiệm tốt hơn (<code>f &gt; fopt</code>), cập nhật <code>fopt = f;</code> và sao chép mảng <code>x[]</code> sang mảng lưu kết quả <code>xopt[]</code>.</li>
                            <li><b>Bài toán tìm MIN (Phân việc, Người du lịch):</b> Khởi tạo kỷ lục ban đầu cực lớn: <code>int fopt = 1e9;</code> (1 tỷ). Mỗi khi gặp chi phí nhỏ hơn (<code>cost &lt; fopt</code>), cập nhật <code>fopt = cost;</code> và lưu lại <code>xopt[]</code>.</li>
                            <li><b>Mẹo sao chép phương án tối ưu:</b><br>
                                <code>for (int i = 1; i &lt;= n; i++) xopt[i] = x[i];</code></li>
                        </ul>
                    </div>
                    <div class='bg-white p-4 rounded-xl border border-blue-100 space-y-2'>
                        <h4 class='font-bold text-sm text-blue-800'>2. Cơ chế Cắt tỉa nhánh (Pruning) trong C++</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Tại bước thứ <code>i</code> (khi mới chọn được một phần nghiệm), ta ước lượng một giá trị cận <code>g</code> (cận trên nếu tìm Max, cận dưới nếu tìm Min):
                        </p>
                        <ul class='text-xs text-slate-700 space-y-1.5 list-disc pl-4'>
                            <li><b>Tìm MAX (Cận trên <code>g</code>):</b> <code>g</code> là giá trị lớn nhất có thể mơ tới nếu đi tiếp nhánh này. Nếu <code>g &lt;= fopt</code> (thậm chí ước mơ đẹp nhất cũng không vượt nổi kỷ lục đang có) &rarr; <b>Cắt bỏ ngay!</b> Chỉ gọi đệ quy khi <code class='bg-slate-100 px-1 font-bold text-red-600'>if (g &gt; fopt) Try(i + 1);</code>.</li>
                            <li><b>Tìm MIN (Cận dưới <code>g</code>):</b> <code>g</code> là chi phí nhỏ nhất phải trả nếu đi tiếp nhánh này. Nếu <code>g &gt;= fopt</code> (đi tiếp kiểu gì cũng đắt hơn kỷ lục đang có) &rarr; <b>Cắt bỏ ngay!</b> Chỉ gọi đệ quy khi <code class='bg-slate-100 px-1 font-bold text-red-600'>if (g &lt; fopt) Try(i + 1);</code>.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- PHẦN B: TOÁN RỜI RẠC 1 CHƯƠNG 4 (SLIDE PTIT) -->
            <div class='bg-red-50/70 border border-red-200 rounded-2xl p-5 space-y-4'>
                <div class='flex items-center gap-2'>
                    <span class='bg-red-700 text-white text-xs font-bold px-2.5 py-1 rounded-lg'>PHẦN B</span>
                    <h3 class='font-extrabold text-lg text-red-950'>Công Thức Hàm Đánh Giá Cận Chuẩn Slide PTIT</h3>
                </div>
                <div class='grid grid-cols-1 md:grid-cols-3 gap-4'>
                    <div class='bg-white p-4 rounded-xl border border-red-100 space-y-2'>
                        <h4 class='font-bold text-sm text-red-800'>1. Bài toán Cái túi 0-1 (Tìm Max)</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Sắp xếp đồ vật giảm dần theo đơn giá <code>c[i] / a[i]</code>.<br>
                            Tại bước <code>i</code>, đã có tổng giá trị <code>f</code> và trọng lượng còn lại <code>W_con = b - w</code>.<br>
                            Cận trên <code>g</code> giả sử phần còn lại nhét đầy bằng vật có đơn giá tốt nhất kế tiếp <code>c[i+1]/a[i+1]</code>:<br>
                            <b class='text-red-700'>g = f + W_con * (c[i + 1] / a[i + 1])</b>
                        </p>
                    </div>
                    <div class='bg-white p-4 rounded-xl border border-red-100 space-y-2'>
                        <h4 class='font-bold text-sm text-red-800'>2. Bài toán Người du lịch TSP (Tìm Min)</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Tìm cạnh nhỏ nhất toàn bản đồ: <code>cmin = min(c[u][v])</code> với <code>u &ne; v</code>.<br>
                            Tại bước <code>i</code> (đã đi qua <code>i</code> thành phố, tổng chi phí <code>s</code>), còn <code>n - i</code> thành phố chưa thăm + 1 chặng quay về đỉnh 1 (tổng <code>n - i + 1</code> cạnh nữa):<br>
                            <b class='text-red-700'>g = s + (n - i + 1) * cmin</b>
                        </p>
                    </div>
                    <div class='bg-white p-4 rounded-xl border border-red-100 space-y-2'>
                        <h4 class='font-bold text-sm text-red-800'>3. Bài toán Phân việc (Tìm Min / Max)</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Giao <code>n</code> việc cho <code>n</code> người (mỗi người 1 việc, hoán vị <code>x[1..n]</code>).<br>
                            Gọi <code>minRow[k]</code> là chi phí nhỏ nhất của người thứ <code>k</code>.<br>
                            Tại bước <code>i</code> (đã phân cho <code>i</code> người đầu với tổng chi phí <code>s</code>):<br>
                            <b class='text-red-700'>g = s + &Sigma; minRow[k]</b> (với <code>k = i+1..n</code>).
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `,
    mcqs: [
        {
            q: "Sự khác biệt cốt lõi nhất giữa thuật toán Nhánh cận (Branch and Bound) và thuật toán Quay lui vét cạn (Backtracking) trong bài toán tối ưu là gì?",
            options: ["Nhánh cận sử dụng hàm đánh giá cận (g) để cắt bỏ sớm các nhánh chắc chắn không thể cho kết quả tốt hơn kỷ lục hiện tại (fopt)", "Nhánh cận không sử dụng đệ quy", "Nhánh cận luôn chạy trong thời gian đa thức O(n^2)", "Nhánh cận không cần lưu nghiệm tối ưu"],
            ans: 0,
            explain: "Quay lui thông thường chỉ cắt nhánh khi vi phạm điều kiện ràng buộc (ví dụ tràn trọng lượng túi), còn Nhánh cận tính thêm giá trị cận g để cắt bỏ cả những nhánh hợp lệ nhưng không có cơ hội vượt qua kỷ lục fopt."
        },
        {
            q: "Trong bài toán Cái túi 0-1 (tìm giá trị sử dụng LỚN NHẤT), trước khi chạy thuật toán Nhánh cận ta phải sắp xếp các đồ vật theo thứ tự nào? (Slide Chương 4 PTIT)",
            options: ["Giảm dần theo tỷ số giá trị trên trọng lượng (c[i] / a[i])", "Tăng dần theo trọng lượng a[i]", "Giảm dần theo giá trị sử dụng c[i]", "Tăng dần theo chỉ số i"],
            ans: 0,
            explain: "Theo Slide PTIT, sắp xếp giảm dần theo đơn giá c[i]/a[i] giúp ở mọi nút i, phần dung lượng túi còn lại được ước lượng bằng đơn giá cao nhất còn lại c[i+1]/a[i+1], tạo ra cận trên g chính xác và chặt nhất."
        },
        {
            q: "Xét bài toán Cái túi với trọng lượng tối đa b = 10. Đồ vật đã sắp xếp giảm dần theo c[i]/a[i]: Vật 1 (a1=4, c1=10, đơn giá 2.5), Vật 2 (a2=5, c2=10, đơn giá 2.0), Vật 3 (a3=3, c3=3, đơn giá 1.0). Tại nút đã chọn x1 = 1, x2 = 0 (tức f = 10, trọng lượng đã dùng w = 4), giá trị cận trên g tại nút này bằng bao nhiêu?",
            options: ["16", "20", "13", "10"],
            ans: 0,
            explain: "Trọng lượng túi còn lại W_con = b - w = 10 - 4 = 6. Vật kế tiếp là Vật 3 có đơn giá c3 / a3 = 3 / 3 = 1.0. Áp dụng công thức cận trên: g = f + W_con * (c3 / a3) = 10 + 6 * 1.0 = 16."
        },
        {
            q: "Trong bài toán Người du lịch (TSP) qua n = 5 thành phố xuất phát từ thành phố 1, biết chi phí nhỏ nhất giữa hai thành phố bất kỳ là cmin = 3. Tại nút đã đi được hành trình 1 -> 3 -> 2 với tổng chi phí hiện tại s = 11, giá trị cận dưới g bằng bao nhiêu?",
            options: ["20", "17", "23", "14"],
            ans: 0,
            explain: "Đã đi qua i = 3 thành phố (1, 3, 2). Số cạnh còn phải đi để thăm nốt 2 thành phố còn lại và quay về 1 là n - i + 1 = 5 - 3 + 1 = 3 cạnh. Cận dưới g = s + (n - i + 1) * cmin = 11 + 3 * 3 = 20."
        },
        {
            q: "Tiếp nối câu trên: Giả sử kỷ lục chi phí nhỏ nhất tìm được trước đó là fopt = 19, còn tại nút hiện tại ta tính được cận dưới g = 20. Thuật toán Nhánh cận sẽ xử lý thế nào?",
            options: ["Cắt bỏ nhánh này ngay lập tức (không gọi đệ quy đi tiếp) vì g >= fopt", "Tiếp tục gọi đệ quy vì 20 gần bằng 19", "Cập nhật fopt = 20", "Đảo ngược hành trình hiện tại"],
            ans: 0,
            explain: "Vì g = 20 là mức chi phí thấp nhất có thể đạt được nếu đi tiếp nhánh này, mà 20 >= fopt = 19 nên đi tiếp kiểu gì cũng tốn từ 20 trở lên (không thể tốt hơn 19) => Cắt tỉa nhánh!"
        },
        {
            q: "Trong bài toán tìm giá trị NHỎ NHẤT (Minimization) bằng Nhánh cận, điều kiện để tiếp tục mở rộng (gọi đệ quy) tại nút hiện tại với cận dưới g và kỷ lục fopt là gì?",
            options: ["g < fopt", "g <= fopt", "g > fopt", "g != fopt"],
            ans: 0,
            explain: "Ta chỉ cần tìm phương án có giá trị nhỏ hơn hẳn kỷ lục hiện tại (nếu chỉ cần tìm 1 phương án tối ưu), nên nếu g >= fopt thì nhánh đó không thể cải thiện được kỷ lục. Chỉ đi tiếp khi g < fopt."
        },
        {
            q: "Trong bài toán tìm giá trị LỚN NHẤT (Maximization) bằng Nhánh cận, điều kiện để tiếp tục mở rộng (gọi đệ quy) tại nút hiện tại với cận trên g và kỷ lục fopt là gì?",
            options: ["g > fopt", "g >= fopt", "g < fopt", "g == fopt"],
            ans: 0,
            explain: "Nếu cận trên g <= fopt, tức là kịch bản lạc quan nhất của nhánh này cũng chỉ bằng hoặc thua kỷ lục fopt đang có, nên ta chỉ gọi đệ quy khi g > fopt."
        },
        {
            q: "Khi cài đặt bài toán Người du lịch (TSP) qua n thành phố bằng Nhánh cận trong C++, tại sao biến `x[1]` luôn được gán cố định bằng `1` và hàm đệ quy bắt đầu từ `Try(2)`?",
            options: ["Vì hành trình là một chu trình khép kín đi qua tất cả các đỉnh nên xuất phát từ đỉnh nào cũng có tổng chi phí như nhau, cố định x[1] = 1 giảm số nhánh đi n lần", "Vì thành phố 1 luôn có đường đi ngắn nhất", "Vì mảng x không có phần tử x[0]", "Để tránh tràn ngăn xếp"],
            ans: 0,
            explain: "Chu trình 1 -> 2 -> 3 -> 1 có tổng độ dài bằng hệt 2 -> 3 -> 1 -> 2. Cố định đỉnh xuất phát là 1 giúp giảm không gian tìm kiếm từ n! xuống còn (n - 1)!."
        },
        {
            q: "Trong bài toán Người du lịch (TSP), khi hàm đệ quy chạm tới thành phố cuối cùng `i == n`, ngoài chi phí đi từ `x[n-1]` đến `x[n]`, ta BẮT BUỘC phải cộng thêm khoản chi phí nào trước khi so sánh với `fopt`?",
            options: ["Chi phí quay từ thành phố cuối cùng về thành phố xuất phát: c[x[n]][1]", "Chi phí từ thành phố 1 đến x[2]", "Chi phí nhỏ nhất cmin", "Không cần cộng thêm gì"],
            ans: 0,
            explain: "Hành trình người du lịch phải quay trở về điểm xuất phát ban đầu (đỉnh 1), do đó tổng chi phí cả chu trình là `s + c[x[n]][1]`."
        },
        {
            q: "Cho bài toán Phân việc cho n = 3 người với ma trận chi phí C (hàng là người, cột là việc): Người 1: [9, 2, 7], Người 2: [6, 4, 3], Người 3: [5, 8, 1]. Nếu dùng cận dưới theo hàng `g = s + tổng min các hàng còn lại`, tại nút gốc (chưa phân việc cho ai, i = 0, s = 0), giá trị cận dưới g bằng bao nhiêu?",
            options: ["2 + 3 + 1 = 6", "9 + 6 + 5 = 20", "1 + 1 + 1 = 3", "9 + 8 + 7 = 24"],
            ans: 0,
            explain: "Chi phí nhỏ nhất của Người 1 là min(9,2,7) = 2; của Người 2 là min(6,4,3) = 3; của Người 3 là min(5,8,1) = 1. Tổng cận dưới tại gốc là 2 + 3 + 1 = 6."
        },
        {
            q: "Tiếp nối ma trận phân việc ở câu trên: Nếu Người 1 được giao Việc 1 (x[1] = 1, chi phí s = 9), giá trị cận dưới g tại nút này theo công thức tổng min các hàng còn lại là bao nhiêu?",
            options: ["9 + 3 + 1 = 13", "9 + 4 + 1 = 14", "9 + 6 + 5 = 20", "9 + 2 + 1 = 12"],
            ans: 0,
            explain: "Đã phân việc cho Người 1 tốn s = 9. Hai người còn lại là Người 2 (min hàng = 3) và Người 3 (min hàng = 1) => g = 9 + 3 + 1 = 13."
        },
        {
            q: "Có thể cải tiến cận dưới của bài toán Phân việc ở câu trên chặt hơn nữa bằng cách nào?",
            options: ["Chỉ lấy giá trị nhỏ nhất của từng hàng còn lại trên các CỘT (công việc) CHƯA ĐƯỢC GIAO cho ai", "Lấy giá trị lớn nhất của mỗi hàng", "Nhân đôi giá trị cận dưới", "Bỏ qua người cuối cùng"],
            ans: 0,
            explain: "Vì mỗi việc chỉ giao cho 1 người nên nếu Việc 1 đã giao cho Người 1 thì Người 2 và Người 3 không được phép chọn cột 1 nữa; lấy min trên các cột chưa dùng sẽ cho cận dưới sát thực tế hơn và cắt nhánh mạnh hơn!"
        },
        {
            q: "Trong C++, khi khai báo hằng số vô cực `const int INF = 1e9;` để khởi tạo `fopt = INF`, tại sao người ta thường dùng `1e9` (10^9) thay vì `INT_MAX` (2,147,483,647)?",
            options: ["Để nếu có phép cộng `INF + c[u][v]` thì không bị tràn số nguyên `int` sang số âm!", "Vì `INT_MAX` không tồn tại trong C++", "Vì `1e9` lớn hơn `INT_MAX`", "Vì `1e9` là kiểu số thực"],
            ans: 0,
            explain: "Nếu dùng `INT_MAX`, chỉ cần cộng thêm 1 đơn vị (`INT_MAX + 1`) là biến `int` bị tràn thành `-2147483648` (số âm), phá hỏng hoàn toàn thuật toán tìm Min! Còn `1e9 + 1e9 = 2e9` vẫn nằm gọn trong `int`."
        },
        {
            q: "Nếu bài toán Phân việc yêu cầu tìm cách phân công có TỔNG HIỆU QUẢ LỚN NHẤT (Maximization) thay vì chi phí nhỏ nhất, ta chuyển về bài toán tìm Min bằng cách nào đơn giản nhất?",
            options: ["Đổi dấu tất cả các phần tử của ma trận (`c[i][j] = -c[i][j]`) rồi tìm Min bình thường, sau đó đổi dấu lại kết quả!", "Tìm nghịch đảo `1 / c[i][j]`", "Không thể chuyển được", "Sắp xếp lại các hàng"],
            ans: 0,
            explain: "Tìm Max của tổng S tương đương với tìm Min của tổng (-S). Đây là mẹo biến hình kinh điển giúp dùng chung 1 khuôn mẫu code duy nhất cho cả hai bài!"
        },
        {
            q: "Trong thuật toán Nhánh cận giải bài toán Cái túi 0-1, tại nút thứ `i`, ta xét hai nhánh: `x[i] = 1` (chọn vật i) và `x[i] = 0` (không chọn vật i). Nên xét nhánh nào trước để nhanh chóng tìm được kỷ lục `fopt` lớn nhất nhằm cắt tỉa mạnh nhất?",
            options: ["Xét nhánh `x[i] = 1` (chọn vật có đơn giá cao) trước, sau đó mới xét nhánh `x[i] = 0`", "Xét nhánh `x[i] = 0` trước", "Thứ tự nào cũng hiệu quả như nhau", "Chọn ngẫu nhiên"],
            ans: 0,
            explain: "Vì các đồ vật đã xếp giảm dần theo đơn giá c[i]/a[i], việc ưu tiên chọn `x[i] = 1` trước giúp nhanh chóng tạo ra một phương án tốt có giá trị `fopt` cao ngay từ những nhánh đầu tiên, từ đó cắt tỉa được rất nhiều nhánh về sau."
        },
        {
            q: "Trong bài toán Cái túi 0-1, điều kiện ràng buộc để nhánh `x[i] = 1` (chọn thêm vật thứ `i` có trọng lượng `a[i]`) hợp lệ là gì?",
            options: ["w + a[i] <= b (tổng trọng lượng hiện tại cộng vật i không vượt quá sức chứa b của túi)", "w + a[i] < b", "f + c[i] > fopt", "a[i] <= b"],
            ans: 0,
            explain: "Túi chịu được trọng lượng tối đa là `b` (bao gồm cả dấu bằng `<=`), nên điều kiện hợp lệ là `w + a[i] <= b`."
        },
        {
            q: "Với ma trận chi phí C của bài toán Người du lịch, nếu giữa thành phố `u` và `v` không có đường đi trực tiếp (thường cho trong đề là `c[u][v] = 0` hoặc `c[u][v] = -1`), ta nên gán `c[u][v]` bằng bao nhiêu trước khi chạy Nhánh cận?",
            options: ["Gán bằng một số cực lớn `INF = 1e9` (hoặc kiểm tra điều kiện có đường đi trước khi chọn)", "Giữ nguyên bằng 0", "Gán bằng 1", "Xóa đỉnh v khỏi đồ thị"],
            ans: 0,
            explain: "Nếu giữ nguyên `c[u][v] = 0`, thuật toán tìm Min sẽ tưởng đường đó miễn phí (tốn 0 đồng) và chọn nhầm đường không tồn tại! Gán `INF = 1e9` (và không tính số 0 vào `cmin`) sẽ loại bỏ hoàn toàn đường giả này."
        },
        {
            q: "Xét cây tìm kiếm Nhánh cận của bài toán Người du lịch với `n` thành phố. Trong trường hợp xấu nhất (tất cả các cạnh đều bằng nhau nên không cắt tỉa được nhánh nào), số lượng nút lá của cây tìm kiếm là:",
            options: ["(n - 1)!", "n!", "2^n", "n^2"],
            ans: 0,
            explain: "Khi cố định thành phố xuất phát là 1, `n - 1` thành phố còn lại tạo thành `(n - 1)!` hoán vị tương ứng `(n - 1)!` nút lá."
        },
        {
            q: "Trong C++, khi sắp xếp một mảng cấu trúc `Item a[105]` (mỗi phần tử gồm trọng lượng `w` và giá trị `v`) giảm dần theo tỷ số `v / w`, biểu thức so sánh trong hàm `cmp(Item x, Item y)` nên viết thế nào để tránh sai số chia số thực?",
            options: ["return x.v * y.w > y.v * x.w;", "return x.v / x.w > y.v / y.w;", "return x.w < y.w;", "return x.v > y.v;"],
            ans: 0,
            explain: "Trong C++, `x.v / x.w` nếu là hai số nguyên sẽ thực hiện phép chia lấy nguyên làm mất phần thập phân! Nhân chéo `x.v * y.w > y.v * x.w` (dùng kiểu `long long`) vừa chính xác tuyệt đối 100%, vừa không lo chia số thực."
        },
        {
            q: "Bài toán Phân việc cho `n` người và `n` công việc có bao nhiêu phương án phân công hợp lệ (chưa xét tối ưu)?",
            options: ["n!", "n^n", "2^n", "C(2n, n)"],
            ans: 0,
            explain: "Mỗi người nhận đúng 1 việc khác nhau tương ứng 1-1 với một hoán vị của tập {1, 2, ..., n}, nên có tất cả n! phương án."
        },
        {
            q: "Trong thuật toán Nhánh cận giải bài toán Phân việc, mảng đánh dấu `bool used[20]` dùng để quản lý đối tượng nào?",
            options: ["Đánh dấu xem công việc thứ `j` (cột `j`) đã được giao cho người nào trước đó hay chưa", "Đánh dấu xem người thứ `i` đã nhận việc chưa", "Đánh dấu chi phí nhỏ nhất", "Đánh dấu số lần đệ quy"],
            ans: 0,
            explain: "Hàm `Try(i)` duyệt lần lượt từng người `i` từ `1` đến `n`, nên người `i` tự động tăng dần. Ta chỉ cần mảng `used[j]` để đảm bảo công việc `j` không bị giao trùng cho hai người."
        },
        {
            q: "Cho bài toán Cái túi 0-1 với `n = 4`, sức chứa `b = 8`. Các vật: Vật 1 (w=3, v=5), Vật 2 (w=4, v=6), Vật 3 (w=5, v=7), Vật 4 (w=2, v=2). Giá trị sử dụng lớn nhất `fopt` có thể đạt được là:",
            options: ["12 (chọn Vật 1 và Vật 3: w = 3 + 5 = 8, v = 5 + 7 = 12)", "13 (chọn Vật 2 và Vật 3: w = 9 > 8, không hợp lệ)", "11 (chọn Vật 1 và Vật 2: w = 7, v = 11)", "10"],
            ans: 0,
            explain: "Chọn Vật 1 (w=3, v=5) + Vật 3 (w=5, v=7) cho tổng trọng lượng w = 8 <= 8 và tổng giá trị v = 12."
        },
        {
            q: "Tại sao bài toán Cái túi 0-1 không thể giải bằng thuật toán Tham lam (Greedy - cứ nhặt vật có đơn giá c[i]/a[i] cao nhất cho đến khi đầy túi)?",
            options: ["Vì đồ vật không được phép chia nhỏ (chỉ lấy 0 hoặc 1), nhặt vật đơn giá cao có thể làm lỡ khoảng trống vừa khít cho 2 vật khác có tổng giá trị cao hơn", "Vì tham lam chạy chậm hơn nhánh cận", "Vì không sắp xếp được đơn giá", "Tham lam luôn giải đúng bài toán cái túi 0-1"],
            ans: 0,
            explain: "Ví dụ b = 10: Vật 1 (w=6, v=12, đơn giá 2.0), Vật 2 (w=5, v=9, đơn giá 1.8), Vật 3 (w=5, v=9, đơn giá 1.8). Tham lam chọn Vật 1 được 12 điểm (dư 4kg không nhét thêm được gì), trong khi chọn Vật 2 + Vật 3 được tới 18 điểm!"
        },
        {
            q: "Trong cấu trúc `struct Item { int w, v, id; };`, tại sao ta thường lưu thêm thuộc tính `id` (chỉ số ban đầu của đồ vật)?",
            options: ["Vì sau khi sắp xếp lại mảng `Item` theo đơn giá, thứ tự các vật bị thay đổi; nhờ có `id` ta mới khôi phục được vector nghiệm `xopt[id] = 1` theo đúng thứ tự đề bài!", "Để tính toán đơn giá nhanh hơn", "Vì C++ bắt buộc struct phải có 3 biến", "Để tránh trùng trọng lượng"],
            ans: 0,
            explain: "Đây là chi tiết cực kỳ quan trọng! Đề bài yêu cầu in ra phương án `x1, x2, ..., xn` theo thứ tự đồ vật lúc nhập vào. Lưu lại `id` ban đầu giúp gán đúng `xopt[a[i].id] = x[i]`."
        },
        {
            q: "Khi khai báo `struct Item` trong C++, sau dấu ngoặc nhọn đóng `}` của định nghĩa struct bắt buộc phải có ký tự gì?",
            options: ["Dấu chấm phẩy `;`", "Dấu hai chấm `:`", "Dấu phẩy `,`", "Không cần ký tự gì"],
            ans: 0,
            explain: "Lỗi quên dấu `;` sau `struct Name { ... };` là một trong những lỗi biên dịch phổ biến nhất của người mới học C++."
        },
        {
            q: "Trong bài toán Người du lịch (TSP), nếu `n = 15`, thuật toán Nhánh cận có chạy nhanh hơn vét cạn `14!` không?",
            options: ["Nhanh hơn hàng nghìn lần nhờ cắt tỉa nhánh, nhưng nếu đồ thị có trọng số bằng nhau hết thì vẫn có thể bị TLE", "Luôn chạy trong O(n^2)", "Chậm hơn vét cạn", "Chỉ chạy được với n <= 5"],
            ans: 0,
            explain: "Trong thực tế dữ liệu ngẫu nhiên, Nhánh cận cắt bỏ tới > 99.9% cây tìm kiếm nên chạy rất tốt với n <= 15-18."
        },
        {
            q: "Ý nghĩa của biến `g` trong câu lệnh `double g = f + (double)(b - w) * a[i + 1].v / a[i + 1].w;` là gì?",
            options: ["Cận trên của giá trị sử dụng tại nút thứ i (tổng giá trị đã có `f` cộng với giá trị tối đa ước tính từ phần dung lượng còn lại `b - w`)", "Trọng lượng còn lại của túi", "Kỷ lục giá trị lớn nhất", "Giá trị của vật thứ i + 1"],
            ans: 0,
            explain: "Đây chính là công thức hàm đánh giá cận trên chuẩn Slide Chương 4 PTIT cho bài toán Cái túi 0-1."
        },
        {
            q: "Khi `i == n` (đã xét xong vật cuối cùng trong bài toán Cái túi 0-1), ta có cần tính cận trên `g` nữa không?",
            options: ["Không cần, vì đã ở nút lá (không còn vật nào phía sau), ta chỉ cần so sánh trực tiếp `if (f > fopt)` để cập nhật kỷ lục!", "Vẫn phải tính `g` bình thường", "Phải truy cập `a[n + 1]` để tính `g`", "Phải gọi `Try(n + 1)`"],
            ans: 0,
            explain: "Nếu ở `i == n` mà vẫn cố tính `a[i + 1]` sẽ gây lỗi truy cập ngoài mảng `a[n + 1]`! Tại `i == n`, tất cả quyết định đã xong nên kiểm tra thẳng `f > fopt`."
        },
        {
            q: "Trong bài toán Phân việc có thêm ràng buộc: 'Tổng chi phí không vượt quá ngân sách B cho trước', điều kiện cắt nhánh khi đang ở bước `i` với tổng chi phí hiện tại `s` là gì?",
            options: ["Nếu `s > B` (hoặc cận dưới `g > B`) thì cắt nhánh ngay lập tức", "Nếu `s < B` thì cắt nhánh", "Chỉ kiểm tra `s <= B` ở bước `i == n`", "Không thể cắt nhánh theo B"],
            ans: 0,
            explain: "Vì các chi phí đều không âm, hễ tổng chi phí bộ phận `s` (hoặc cận dưới `g`) đã vượt quá `B` thì đi tiếp chắc chắn vẫn vượt `B` => Cắt bỏ ngay!"
        },
        {
            q: "Nếu bài toán Phân việc cho `n` người và `m` công việc với `m > n` (số việc nhiều hơn số người, mỗi người làm đúng 1 việc khác nhau), số phương án hợp lệ là:",
            options: ["Chỉnh hợp chập n của m: A(m, n) = m! / (m - n)!", "n!", "m!", "C(m, n)"],
            ans: 0,
            explain: "Người 1 có `m` cách chọn việc, người 2 có `m - 1` cách, ..., người `n` có `m - n + 1` cách => A(m, n)."
        }
    ],
    problems: [
        {
            code: "TRR1_4001",
            title: "Bài toán cái túi 01",
            statement: "Có n đồ vật (1 <= n <= 20), đồ vật thứ i có trọng lượng nguyên dương a[i] và giá trị sử dụng nguyên dương c[i]. Có một chiếc túi chịu được trọng lượng tối đa là b. Hãy chọn ra một tập con các đồ vật (mỗi đồ vật chỉ được chọn 0 hoặc 1 lần) sao cho tổng trọng lượng không vượt quá b và tổng giá trị sử dụng là LỚN NHẤT.",
            inputSpec: "Dòng đầu chứa hai số nguyên dương n và b (1 <= n <= 20, 1 <= b <= 10^6).\nDòng thứ hai chứa n số nguyên dương a[1], a[2], ..., a[n] (trọng lượng).\nDòng thứ ba chứa n số nguyên dương c[1], c[2], ..., c[n] (giá trị sử dụng).",
            outputSpec: "Dòng đầu ghi giá trị sử dụng lớn nhất tìm được (fopt).\nDòng thứ hai ghi phương án tối ưu x1, x2, ..., xn (x[i] = 1 nếu chọn vật i, 0 nếu không chọn).",
            sampleIn: "4 8\n3 4 5 2\n5 6 7 2",
            sampleOut: "12\n1 0 1 0",
            analysis: [
                "<b>Bước 1 — Chuẩn bị dữ liệu cho Nhánh cận (Slide Chương 4 PTIT):</b><br>• Tạo <code>struct Item { int w, v, id; };</code> để lưu trọng lượng, giá trị và chỉ số gốc <code>1..n</code> của từng đồ vật.<br>• Sắp xếp mảng <code>Item</code> <b>giảm dần theo đơn giá</b> <code>v / w</code> bằng hàm so sánh nhân chéo <code>x.v * y.w &gt; y.v * x.w</code>.",
                "<b>Bước 2 — Hàm đệ quy Nhánh cận <code>Try(int i, int w, int f)</code>:</b><br>• <code>i</code>: đang xét đồ vật thứ <code>i</code> trong danh sách đã sắp xếp.<br>• <code>w</code>: tổng trọng lượng các vật đã chọn; <code>f</code>: tổng giá trị đã chọn.<br>• <b>Nhánh 1 (Thử chọn vật i: <code>x[i] = 1</code>):</b> Nếu <code>w + a[i].w &lt;= b</code>, gán <code>x[i] = 1</code>. Nếu <code>i == n</code> thì so sánh <code>f + a[i].v &gt; fopt</code> để cập nhật kỷ lục; nếu <code>i &lt; n</code> thì gọi <code>Try(i + 1, w + a[i].w, f + a[i].v)</code>.<br>• <b>Nhánh 2 (Thử không chọn vật i: <code>x[i] = 0</code>):</b> Gán <code>x[i] = 0</code>. Nếu <code>i == n</code> thì so sánh <code>f &gt; fopt</code>; nếu <code>i &lt; n</code> thì tính cận trên <code>double g = f + (double)(b - w) * a[i + 1].v / a[i + 1].w;</code>. Chỉ gọi <code>Try(i + 1, w, f)</code> khi <code>g &gt; fopt</code>!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

struct Item {
    long long w, v; // w: trọng lượng, v: giá trị sử dụng
    int id;         // Lưu chỉ số gốc (1..n) trước khi sắp xếp
};

int n;
long long b, fopt = -1; // fopt lưu tổng giá trị lớn nhất tìm được
Item a[25];
int x[25], xopt[25];    // x: phương án đang thử, xopt: phương án tối ưu

// Sắp xếp giảm dần theo đơn giá v / w (dùng nhân chéo tránh sai số chia thực)
bool cmp(Item x, Item y) {
    return x.v * y.w > y.v * x.w;
}

// Lưu lại phương án tối ưu theo đúng chỉ số gốc ban đầu
void update_best(long long f) {
    if (f > fopt) {
        fopt = f;
        for (int i = 1; i <= n; i++) {
            xopt[a[i].id] = x[i];
        }
    }
}

// Thuật toán Nhánh cận xét đồ vật thứ i
void Try(int i, long long w, long long f) {
    // NHÁNH 1: Thử chọn đồ vật thứ i (x[i] = 1) nếu túi còn đủ sức chứa
    if (w + a[i].w <= b) {
        x[i] = 1;
        if (i == n) {
            update_best(f + a[i].v);
        } else {
            // Vì vật i đã có đơn giá cao nhất trong các vật còn lại, cận trên nhánh 1
            // luôn >= cận trên nút cha nên chắc chắn đi tiếp được
            Try(i + 1, w + a[i].w, f + a[i].v);
        }
    }
    
    // NHÁNH 2: Thử KHÔNG chọn đồ vật thứ i (x[i] = 0)
    x[i] = 0;
    if (i == n) {
        update_best(f);
    } else {
        // Tính cận trên g nếu bỏ qua vật i và lấp đầy phần túi còn lại bằng đơn giá vật i + 1
        double g = f + (double)(b - w) * a[i + 1].v / a[i + 1].w;
        if (g > fopt) { // Cắt tỉa: chỉ đi tiếp nếu cận trên vẫn lớn hơn kỷ lục fopt
            Try(i + 1, w, f);
        }
    }
}

int main() {
    cin >> n >> b;
    for (int i = 1; i <= n; i++) {
        cin >> a[i].w;
        a[i].id = i;
    }
    for (int i = 1; i <= n; i++) {
        cin >> a[i].v;
    }
    
    sort(a + 1, a + n + 1, cmp); // Sắp xếp các đồ vật giảm dần theo đơn giá
    Try(1, 0, 0);                 // Bắt đầu nhánh cận từ vật 1, trọng lượng 0, giá trị 0
    
    cout << fopt << endl;
    for (int i = 1; i <= n; i++) cout << xopt[i] << " ";
    cout << endl;
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong hàm `update_best`, ta viết `xopt[a[i].id] = x[i];` thay vì `xopt[i] = x[i];`?", options: ["Vì mảng `a` đã bị hàm `sort` đảo thứ tự theo đơn giá, nên phải dùng `a[i].id` để trả kết quả về đúng vị trí đồ vật ban đầu", "Vì mảng `xopt` đánh số từ 0", "Để đảo ngược kết quả in ra", "Viết `xopt[i] = x[i]` cũng cho kết quả giống hệt"], ans: 0, explain: "Ví dụ vật số 3 có đơn giá cao nhất nên bị `sort` đẩy lên vị trí `i = 1`. Khi `x[1] = 1`, ta phải gán `xopt[a[1].id]` tức `xopt[3] = 1`." },
                { q: "Tại sao ở Nhánh 1 (chọn đồ vật thứ `i`: `x[i] = 1`), ta không cần tính lại cận trên `g` mà gọi thẳng `Try(i + 1, ...)`?", options: ["Vì cận trên tại nút cha đã được tính giả sử lấy tối đa vật có đơn giá cao nhất này; khi chọn vật i thì cận trên mới nhỏ hơn hoặc bằng cận trên nút cha (vốn đã > fopt)", "Vì chọn vật i luôn tạo ra kỷ lục mới", "Vì không tính được cận trên cho nhánh 1", "Bắt buộc phải tính lại `g` mới chạy đúng"], ans: 0, explain: "Tại nút cha, cận trên giả định lấp đầy túi bằng đơn giá `v[i]/w[i]`. Khi ta thực sự lấy vật `i` (đúng đơn giá đó), kỳ vọng không hề giảm đi nên không bị cắt ở bước này." },
                { q: "Nếu trong biểu thức tính cận trên `double g = f + (double)(b - w) * a[i + 1].v / a[i + 1].w;`, ta quên ép kiểu `(double)`, lỗi gì sẽ xảy ra?", options: ["Phép chia nguyên `(b - w) * a[i + 1].v / a[i + 1].w` làm mất phần thập phân, làm cận trên g bị tính thấp hơn thực tế và có thể cắt nhầm mất nghiệm tối ưu!", "Bị lỗi biên dịch", "Bị tràn bộ nhớ", "Không ảnh hưởng gì tới kết quả"], ans: 0, explain: "Cảnh báo cực kỳ quan trọng! Nếu cận trên bị làm tròn xuống thấp hơn giá trị thực, điều kiện `g > fopt` có thể sai oan và cắt mất nhánh chứa nghiệm tối ưu!" },
                { q: "Nếu tất cả các đồ vật đều có trọng lượng lớn hơn sức chứa `b` của túi, chương trình sẽ in ra kết quả gì?", options: ["Dòng đầu in 0 (tức không chọn đồ vật nào), dòng hai in toàn số 0", "In ra -1", "Bị lỗi chia cho 0", "Không in ra gì"], ans: 0, explain: "Khi không chọn vật nào (`x[i] = 0` với mọi `i`), nhánh 2 vẫn chạy tới `i == n` với `f = 0 > fopt = -1`, cập nhật `fopt = 0` và `xopt` toàn 0." },
                { q: "Lệnh `sort(a + 1, a + n + 1, cmp);` có tác dụng gì?", options: ["Sắp xếp các phần tử từ `a[1]` đến `a[n]` theo quy tắc so sánh của hàm `cmp`", "Sắp xếp từ `a[0]` đến `a[n]`", "Tìm phần tử lớn nhất trong mảng `a`", "Đảo ngược mảng `a`"], ans: 0, explain: "Hàm `sort` trong STL C++ nhận khoảng `[a + 1, a + n + 1)` và hàm so sánh `cmp` tự định nghĩa." },
                { q: "Với Input mẫu `n = 4, b = 8`, trọng lượng `[3, 4, 5, 2]`, giá trị `[5, 6, 7, 2]`, thứ tự các đồ vật sau khi `sort` theo đơn giá giảm dần là:", options: ["Vật 1 (5/3 = 1.67), Vật 2 (6/4 = 1.5), Vật 3 (7/5 = 1.4), Vật 4 (2/2 = 1.0)", "Vật 3, Vật 2, Vật 1, Vật 4", "Vật 4, Vật 1, Vật 2, Vật 3", "Vật 2, Vật 1, Vật 4, Vật 3"], ans: 0, explain: "Đơn giá lần lượt là 1.67 > 1.50 > 1.40 > 1.00 nên thứ tự đã giảm dần sẵn." },
                { q: "Tại sao trong `struct Item` ta khai báo `long long w, v;` thay vì `int w, v;`?", options: ["Để phép nhân chéo `x.v * y.w` trong hàm `cmp` không bị tràn số khi `w, v` lớn tới 10^6", "Vì `struct` không chứa được `int`", "Để chia thực chính xác hơn", "Vì `b` là kiểu `long long`"], ans: 0, explain: "Nếu `w, v` cỡ `10^5` thì `x.v * y.w = 10^10`, vượt quá giới hạn `2 × 10^9` của `int`!" },
                { q: "Nếu đề bài chỉ yêu cầu in ra giá trị tối ưu `fopt` mà KHÔNG yêu cầu in ra phương án `x1..xn`, ta có thể lược bỏ những biến nào?", options: ["Lược bỏ `id`, mảng `x[]`, mảng `xopt[]` và hàm `update_best()`", "Lược bỏ biến `fopt`", "Lược bỏ hàm `sort`", "Không lược bỏ được gì"], ans: 0, explain: "Khi chỉ cần tìm giá trị Max `fopt`, tại `i == n` chỉ cần viết `fopt = max(fopt, f);` cực kỳ ngắn gọn." },
                { q: "Trong trường hợp xấu nhất (`n = 20`), thuật toán Nhánh cận trên thực tế chạy nhanh như thế nào?", options: ["Dưới 0.01 giây (cắt bỏ hầu hết nhánh)", "Mất 10 giây", "Bị tràn ngăn xếp", "Mất 1 phút"], ans: 0, explain: "Với n = 20, ngay cả vét cạn 2^20 cũng chỉ mất 0.01s, nhánh cận còn nhanh hơn nữa." },
                { q: "Điều kiện `if (g > fopt)` nếu đổi thành `if (g >= fopt)` thì có làm sai giá trị `fopt` không?", options: ["Không làm sai `fopt`, nhưng sẽ duyệt thừa thêm các nhánh chỉ có thể đạt giá trị bằng kỷ lục hiện tại", "Làm sai giá trị `fopt`", "Bị vòng lặp vô tận", "Chạy nhanh hơn"], ans: 0, explain: "Nếu mục tiêu chỉ tìm 1 phương án tối ưu, `g >= fopt` chỉ làm chạy chậm hơn một chút chứ không sai đáp án (chỉ dùng `>=` khi đề yêu cầu liệt kê TẤT CẢ các phương án cùng đạt tối ưu)." }
            ]
        },
        {
            code: "TRR1_4003",
            title: "Bài toán phân việc 01",
            statement: "Có n công việc (1 <= n <= 12) và n nhân viên. Chi phí để nhân viên thứ i thực hiện công việc thứ j là một số nguyên dương c[i][j]. Hãy tìm một cách phân công cho mỗi nhân viên thực hiện đúng một công việc khác nhau sao cho TỔNG CHI PHÍ thực hiện toàn bộ n công việc là NHỎ NHẤT.",
            inputSpec: "Dòng đầu chứa số nguyên dương n (1 <= n <= 12).\nn dòng tiếp theo, mỗi dòng chứa n số nguyên dương mô tả ma trận chi phí c[i][j] (1 <= c[i][j] <= 10^4).",
            outputSpec: "Dòng đầu ghi tổng chi phí nhỏ nhất tìm được (fopt).\nDòng thứ hai ghi n số x1, x2, ..., xn trong đó x[i] là số hiệu công việc giao cho nhân viên thứ i.",
            sampleIn: "3\n9 2 7\n6 4 3\n5 8 1",
            sampleOut: "9\n2 1 3",
            analysis: [
                "<b>Bước 1 — Mô hình hóa bài toán:</b> Mỗi nhân viên <code>i</code> (từ <code>1</code> đến <code>n</code>) chọn một công việc <code>x[i]</code> sao cho các <code>x[i]</code> đôi một khác nhau (hoán vị của <code>1..n</code>). Dùng mảng <code>bool used[15]</code> đánh dấu công việc <code>j</code> đã có người nhận.",
                "<b>Bước 2 — Xây dựng hàm cận dưới chuẩn Slide PTIT:</b><br>• Trước khi quay lui, với mỗi nhân viên <code>i</code>, tìm chi phí nhỏ nhất trên hàng đó: <code>minRow[i] = min(c[i][1..n])</code>.<br>• Tính tổng cộng dồn từ dưới lên: <code>remMin[i] = minRow[i] + minRow[i+1] + ... + minRow[n]</code> (với <code>remMin[n + 1] = 0</code>).<br>• Khi đang xét nhân viên thứ <code>i</code> với tổng chi phí đã tốn là <code>s</code>, nếu giao việc <code>j</code> cho nhân viên <code>i</code> thì tổng chi phí mới là <code>s_new = s + c[i][j]</code>, và cận dưới cho các nhân viên còn lại là <code>g = s_new + remMin[i + 1]</code>.<br>• Chỉ gọi đệ quy <code>Try(i + 1, s_new)</code> khi <code>g &lt; fopt</code>!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, c[15][15];
int minRow[15], remMin[15]; // remMin[i]: tổng chi phí tối thiểu từ người i đến người n
int x[15], xopt[15];
bool used[15];
int fopt = 1e9;             // Kỷ lục chi phí nhỏ nhất, khởi tạo bằng 1 tỷ

void Try(int i, int s) {
    for (int j = 1; j <= n; j++) {
        if (!used[j]) {                 // Nếu công việc j chưa giao cho ai
            x[i] = j;                   // Thử giao việc j cho nhân viên i
            used[j] = true;             // Đánh dấu việc j đã được nhận
            int s_new = s + c[i][j];    // Chi phí tích lũy mới
            
            if (i == n) {               // Đã phân việc đủ cho n nhân viên
                if (s_new < fopt) {     // Cập nhật kỷ lục nếu rẻ hơn
                    fopt = s_new;
                    for (int k = 1; k <= n; k++) xopt[k] = x[k];
                }
            } else {
                // Tính cận dưới g = chi phí đã tốn + tổng min chi phí các người còn lại
                int g = s_new + remMin[i + 1];
                if (g < fopt) {         // Cắt tỉa nhánh nếu cận dưới >= kỷ lục fopt
                    Try(i + 1, s_new);
                }
            }
            
            used[j] = false;            // QUAY LUI: Trả lại công việc j
        }
    }
}

int main() {
    cin >> n;
    for (int i = 1; i <= n; i++) {
        minRow[i] = 1e9;
        for (int j = 1; j <= n; j++) {
            cin >> c[i][j];
            minRow[i] = min(minRow[i], c[i][j]); // Tìm min trên từng hàng
        }
    }
    
    // Tính mảng hậu tố remMin[i] = tổng minRow từ i đến n
    remMin[n + 1] = 0;
    for (int i = n; i >= 1; i--) {
        remMin[i] = remMin[i + 1] + minRow[i];
    }
    
    memset(used, false, sizeof(used));
    Try(1, 0); // Bắt đầu phân việc từ nhân viên 1 với chi phí 0
    
    cout << fopt << endl;
    for (int i = 1; i <= n; i++) cout << xopt[i] << " ";
    cout << endl;
    return 0;
}`,
            deepQuiz: [
                { q: "Mảng `remMin[i]` trong code mẫu TRR1_4003 lưu giá trị gì và tại sao ta tính sẵn nó từ trước khi gọi `Try(1, 0)`?", options: ["Lưu tổng chi phí nhỏ nhất của các nhân viên từ i đến n; tính sẵn giúp lấy ngay cận dưới trong O(1) thay vì phải lặp lại nhiều lần trong đệ quy", "Lưu chi phí lớn nhất của nhân viên i", "Lưu số công việc còn lại", "Lưu kỷ lục fopt tại bước i"], ans: 0, explain: "Tính trước mảng cộng dồn ngược `remMin` giúp tại mỗi bước đệ quy ta chỉ mất đúng 1 phép cộng `s_new + remMin[i + 1]` để có cận dưới `g`." },
                { q: "Với Input mẫu `n = 3` và ma trận `[[9, 2, 7], [6, 4, 3], [5, 8, 1]]`, phương án tối ưu `2 1 3` có nghĩa là gì và tổng chi phí bằng bao nhiêu?", options: ["Người 1 làm việc 2 (tốn 2), Người 2 làm việc 1 (tốn 6), Người 3 làm việc 3 (tốn 1) => Tổng = 2 + 6 + 1 = 9", "Người 2 làm việc 1, Người 1 làm việc 2, Người 3 làm việc 3", "Tổng chi phí bằng 2 + 3 + 1 = 6", "Người 1 làm 2 việc"], ans: 0, explain: "`xopt[i]` là công việc của người `i`: `c[1][2] + c[2][1] + c[3][3] = 2 + 6 + 1 = 9`." },
                { q: "Nếu không có người nào làm được giá trị nhỏ nhất trên cùng một cột (tức là các `minRow[i]` nằm ở các cột khác nhau đôi một), thì giá trị `fopt` cuối cùng sẽ bằng bao nhiêu?", options: ["Bằng đúng `remMin[1]` (tức tổng các `minRow[i]`)", "Lớn hơn `remMin[1]`", "Nhỏ hơn `remMin[1]`", "Bằng 0"], ans: 0, explain: "Khi các phần tử nhỏ nhất của từng hàng đều nằm ở các cột phân biệt, ta có thể chọn đồng thời tất cả chúng mà không bị trùng công việc, nên đạt ngay giới hạn lý tưởng `remMin[1]`!" },
                { q: "Nếu quên dòng `remMin[n + 1] = 0;`, lỗi gì có thể xảy ra khi tính `remMin[n] = remMin[n + 1] + minRow[n];`?", options: ["Nếu `remMin` khai báo cục bộ trong `main` sẽ chứa giá trị rác; khai báo toàn cục thì mặc định bằng 0 nhưng gán rõ `= 0` luôn an toàn nhất", "Bị lỗi chia cho 0", "Bị tràn ngăn xếp", "Bị lặp vô tận"], ans: 0, explain: "Biến toàn cục trong C++ tự động khởi tạo bằng 0, nhưng thói quen gán tường minh `remMin[n + 1] = 0` giúp tránh mọi lỗi ngớ ngẩn khi chuyển code vào hàm." },
                { q: "Tại sao điều kiện cắt nhánh là `if (g < fopt)` chứ không phải `if (s_new < fopt)`?", options: ["`g = s_new + remMin[i + 1]` chặt hơn (lớn hơn) `s_new` vì đã cộng thêm phần chi phí tối thiểu chắc chắn phải trả cho các người còn lại, giúp cắt nhánh sớm hơn rất nhiều", "`s_new < fopt` sẽ cho kết quả sai", "`g` luôn nhỏ hơn `s_new`", "Hai điều kiện cắt được số nhánh bằng nhau"], ans: 0, explain: "Vì `remMin[i+1] >= 0`, `g` lớn hơn `s_new` nên điều kiện `g < fopt` khó thỏa mãn hơn, từ đó loại bỏ được nhiều nhánh vô vọng hơn." },
                { q: "Nếu đề bài có thêm điều kiện: 'In ra TẤT CẢ các phương án phân công cùng đạt chi phí nhỏ nhất `fopt`', ta cần sửa thuật toán như thế nào?", options: ["Cho phép đi tiếp khi `g <= fopt` (dấu bằng), và lưu các phương án đạt `s_new == fopt` vào một `vector<vector<int>>` (xóa vector cũ nếu tìm thấy `s_new < fopt` mới)", "Chỉ cần đổi `g < fopt` thành `g <= fopt` là tự động in hết", "Không làm được bằng nhánh cận", "Dùng next_permutation"], ans: 0, explain: "Khi cần tất cả nghiệm tối ưu, những nhánh có `g == fopt` vẫn có khả năng tạo ra một nghiệm khác cùng bằng `fopt` nên phải dùng `g <= fopt`." },
                { q: "Trong vòng lặp `for (int j = 1; j <= n; j++)`, nếu trước khi chạy nhánh cận ta sắp xếp lại thứ tự duyệt các công việc `j` của mỗi người tăng dần theo `c[i][j]`, hiệu quả thuật toán sẽ thay đổi thế nào?", options: ["Tìm được kỷ lục `fopt` nhỏ ngay từ những nhánh đầu tiên nên cắt tỉa được nhiều nhánh hơn và chạy nhanh hơn", "Làm sai kết quả", "Chạy chậm hơn", "Không thay đổi tốc độ"], ans: 0, explain: "Ưu tiên thử các công việc rẻ tiền trước giúp sớm thiết lập kỷ lục `fopt` thấp, tăng sức mạnh cắt nhánh." },
                { q: "Nếu ma trận chi phí có kích thước `n = 12`, số lượng hoán vị tối đa là `12! ≈ 4.79 × 10^8`. Nhờ thuật toán Nhánh cận, chương trình TRR1_4003 chạy trong thời gian khoảng:", options: ["Dưới 0.05 giây", "Khoảng 10 giây (bị TLE)", "Không chạy được", "Mất 1 phút"], ans: 0, explain: "Nhánh cận cắt tỉa phần lớn cây tìm kiếm nên với n = 12 chạy cực kỳ mượt mà." },
                { q: "Lệnh `used[j] = false;` nằm ở cuối vòng lặp `for` có vai trò gì?", options: ["Trả lại trạng thái 'chưa giao' cho công việc `j` sau khi đã thử xong toàn bộ các nhánh phân công công việc `j` cho người `i`", "Xóa công việc `j` khỏi danh sách", "Đặt lại chi phí về 0", "Kết thúc vòng lặp"], ans: 0, explain: "Đây là bước hoàn tác (Backtrack) bắt buộc trong mọi thuật toán quay lui / nhánh cận trên hoán vị." },
                { q: "Độ phức tạp bộ nhớ (Space Complexity) của đoạn code TRR1_4003 là:", options: ["O(n^2) (do lưu ma trận chi phí c[15][15])", "O(n!)", "O(2^n)", "O(1)"], ans: 0, explain: "Ma trận chi phí `c` có kích thước `n × n` chiếm bộ nhớ O(n^2)." }
            ]
        },
        {
            code: "TRR1_4004",
            title: "Bài toán phân việc 02",
            statement: "Cho ma trận hiệu quả công việc c[i][j] kích thước n × n (1 <= n <= 12), trong đó c[i][j] là lợi nhuận thu được khi giao công việc j cho nhân viên i. Hãy tìm cách phân công mỗi nhân viên làm đúng một công việc khác nhau sao cho TỔNG LỢI NHUẬN thu được là LỚN NHẤT.",
            inputSpec: "Dòng đầu chứa số nguyên dương n (1 <= n <= 12).\nn dòng tiếp theo, mỗi dòng chứa n số nguyên dương mô tả ma trận lợi nhuận c[i][j] (1 <= c[i][j] <= 10^4).",
            outputSpec: "Dòng đầu ghi tổng lợi nhuận lớn nhất tìm được (fopt).\nDòng thứ hai ghi phương án tối ưu x1, x2, ..., xn.",
            sampleIn: "3\n9 2 7\n6 4 3\n5 8 1",
            sampleOut: "20\n1 3 2",
            analysis: [
                "<b>Bước 1 — Đối ngẫu hoàn toàn với bài Phân việc 01:</b> Thay vì tìm Min tổng chi phí, bài này tìm <b>Max tổng lợi nhuận</b>!",
                "<b>Bước 2 — Thiết lập cận trên <code>g</code> cho bài toán tìm Max:</b><br>• Với mỗi nhân viên <code>i</code>, tìm lợi nhuận tối đa có thể đạt được trên hàng đó: <code>maxRow[i] = max(c[i][1..n])</code>.<br>• Tính tổng cộng dồn ngược: <code>remMax[i] = maxRow[i] + remMax[i + 1]</code>.<br>• Tại bước <code>i</code>, khi lợi nhuận đã tích lũy được <code>s_new = s + c[i][j]</code>, cận trên lạc quan nhất là <code>g = s_new + remMax[i + 1]</code>.<br>• Chỉ gọi đệ quy <code>Try(i + 1, s_new)</code> khi <code>g &gt; fopt</code> (với kỷ lục ban đầu <code>fopt = -1</code>)."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, c[15][15];
int maxRow[15], remMax[15]; // remMax[i]: tổng lợi nhuận tối đa có thể mơ tới từ người i..n
int x[15], xopt[15];
bool used[15];
int fopt = -1;              // Kỷ lục lợi nhuận lớn nhất, khởi tạo bằng -1

void Try(int i, int s) {
    for (int j = 1; j <= n; j++) {
        if (!used[j]) {
            x[i] = j;
            used[j] = true;
            int s_new = s + c[i][j];
            
            if (i == n) {
                if (s_new > fopt) { // Cập nhật kỷ lục nếu lợi nhuận LỚN HƠN
                    fopt = s_new;
                    for (int k = 1; k <= n; k++) xopt[k] = x[k];
                }
            } else {
                // Cận trên g = lợi nhuận đã có + tổng max lợi nhuận các người còn lại
                int g = s_new + remMax[i + 1];
                if (g > fopt) {     // Chỉ đi tiếp nếu cận trên > kỷ lục hiện tại
                    Try(i + 1, s_new);
                }
            }
            
            used[j] = false;
        }
    }
}

int main() {
    cin >> n;
    for (int i = 1; i <= n; i++) {
        maxRow[i] = -1;
        for (int j = 1; j <= n; j++) {
            cin >> c[i][j];
            maxRow[i] = max(maxRow[i], c[i][j]); // Tìm lợi nhuận lớn nhất trên hàng i
        }
    }
    
    remMax[n + 1] = 0;
    for (int i = n; i >= 1; i--) {
        remMax[i] = remMax[i + 1] + maxRow[i];
    }
    
    memset(used, false, sizeof(used));
    Try(1, 0);
    
    cout << fopt << endl;
    for (int i = 1; i <= n; i++) cout << xopt[i] << " ";
    cout << endl;
    return 0;
}`,
            deepQuiz: [
                { q: "So sánh code bài TRR1_4003 (Phân việc tìm Min) và TRR1_4004 (Phân việc tìm Max), có bao nhiêu điểm khác biệt cốt lõi?", options: ["4 điểm: `minRow` đổi thành `maxRow`, `fopt` khởi tạo `-1` thay vì `1e9`, cập nhật `s_new > fopt`, và cắt nhánh `g > fopt`", "Không có điểm khác biệt nào", "Phải dùng `prev_permutation` thay vì quay lui", "Phải sắp xếp ma trận từ lớn đến bé"], ans: 0, explain: "Nắm chắc 4 điểm đối ngẫu này, bạn chỉ cần học thuộc 1 bài là làm được ngay cả hai bài Min và Max!" },
                { q: "Với Input mẫu `n = 3` và ma trận `[[9, 2, 7], [6, 4, 3], [5, 8, 1]]`, tại sao phương án tối ưu lại là `1 3 2` với tổng 20?", options: ["Hoán vị `1 3 2` cho lợi nhuận 9 + 3 + 8 = 20 mới là lớn nhất (còn `1 2 3` chỉ cho 9 + 4 + 1 = 14)", "Hoán vị `1 2 3` cho 20", "Hoán vị `3 2 1` cho 20", "Hoán vị `2 1 3` cho 20"], ans: 0, explain: "Người 1 làm việc 1 (9) + Người 2 làm việc 3 (3) + Người 3 làm việc 2 (8) = 20 (`xopt = [1, 3, 2]`)." },
                { q: "Tại nút gốc của cây tìm kiếm với ma trận `[[9, 2, 7], [6, 4, 3], [5, 8, 1]]`, giá trị của `remMax[1]` là bao nhiêu?", options: ["9 + 6 + 8 = 23", "9 + 4 + 1 = 14", "2 + 3 + 1 = 6", "20"], ans: 0, explain: "maxRow[1] = 9, maxRow[2] = 6, maxRow[3] = 8 => remMax[1] = 9 + 6 + 8 = 23." },
                { q: "Nếu sau khi thử nhánh `x[1] = 1` ta đã tìm được kỷ lục `fopt = 20`, thì khi sang thử nhánh `x[1] = 2` (Người 1 chọn việc 2 chỉ được 2 điểm), điều gì xảy ra ngay tại `i = 1`?", options: ["Cận trên `g = 2 + remMax[2] = 2 + (6 + 8) = 16 <= fopt (20)` nên toàn bộ nhánh `x[1] = 2` bị CẮT BỎ NGAY LẬP TỨC!", "Tiếp tục duyệt hết nhánh `x[1] = 2`", "Cập nhật `fopt = 16`", "Báo lỗi"], ans: 0, explain: "Nhờ `g = 16 <= 20`, thuật toán loại bỏ ngay từ vòng gửi xe toàn bộ các cấu hình bắt đầu bằng `x[1] = 2`!" },
                { q: "Nếu trong đề bài có thể xuất hiện lợi nhuận ÂM (ví dụ `c[i][j] = -50`), giá trị khởi tạo `fopt = -1` có còn an toàn không và nên đổi thành gì?", options: ["Không an toàn nếu tổng lợi nhuận tối ưu nhỏ hơn -1; nên khởi tạo `fopt = -1e9` (âm 1 tỷ)", "Vẫn an toàn tuyệt đối", "Nên khởi tạo `fopt = 0`", "Nên khởi tạo `fopt = 1e9`"], ans: 0, explain: "Luôn khởi tạo `fopt = -1e9` cho bài tìm Max và `fopt = 1e9` cho bài tìm Min để bao quát cả trường hợp dữ liệu âm." },
                { q: "Nếu muốn giải bài TRR1_4004 bằng cách tái sử dụng nguyên xi code bài TRR1_4003 (tìm Min), ta chỉ cần làm gì lúc nhập dữ liệu và lúc in kết quả?", options: ["Lúc nhập gán `c[i][j] = -c[i][j];` và lúc in ra viết `cout << -fopt << endl;`", "Không thể dùng lại code bài TRR1_4003", "Đổi chỗ hàng và cột của ma trận", "Trừ mỗi phần tử cho 10000"], ans: 0, explain: "Đổi dấu ma trận biến bài toán tìm Max thành tìm Min một cách toán học hoàn hảo." },
                { q: "Biến `s_new` được khai báo bên trong vòng lặp `for (int j = 1; j <= n; j++)` có ý nghĩa gì?", options: ["Giữ nguyên giá trị `s` của nút cha không bị thay đổi qua các lượt lặp `j` khác nhau", "Tiết kiệm bộ nhớ hơn biến toàn cục", "Tự động cộng dồn qua các lượt `j`", "Bắt buộc phải khai báo trong vòng lặp"], ans: 0, explain: "Nếu viết `s += c[i][j]` trực tiếp lên `s` mà không trừ lại sau đệ quy thì lượt `j` tiếp theo sẽ bị cộng dồn sai!" },
                { q: "Với `n = 1`, chương trình TRR1_4004 sẽ chạy như thế nào?", options: ["Vòng lặp chạy `j = 1`, `i == n` đúng ngay lập tức, gán `fopt = c[1][1]` và `xopt[1] = 1`", "Không chạy vòng lặp nào", "Bị truy cập `remMax[2]` gây lỗi", "In ra -1"], ans: 0, explain: "Khi `n = 1`, nhánh `if (i == n)` chạy ngay nên không bao giờ đi vào nhánh `else`." },
                { q: "Số lượng phần tử tối đa của mảng `c[15][15]` là bao nhiêu ô nhớ kiểu `int`?", options: ["225 ô nhớ (15 × 15)", "15 ô nhớ", "30 ô nhớ", "150 ô nhớ"], ans: 0, explain: "Mảng 2 chiều 15 hàng × 15 cột có 225 phần tử." },
                { q: "Độ phức tạp thời gian trong trường hợp xấu nhất của TRR1_4004 là:", options: ["O(n!)", "O(n^2)", "O(2^n)", "O(n^3)"], ans: 0, explain: "Khi mọi phần tử trong ma trận bằng nhau hết, không nhánh nào bị cắt nên duyệt đủ n! hoán vị." }
            ]
        },
        {
            code: "TRR1_4007",
            title: "Bài toán người du lịch 02",
            statement: "Một người du lịch muốn đi tham quan n thành phố (2 <= n <= 15) đánh số từ 1 đến n, xuất phát từ thành phố 1, đi qua tất cả các thành phố khác mỗi thành phố đúng một lần rồi quay trở về thành phố 1. Chi phí đi từ thành phố i đến thành phố j là c[i][j] (c[i][j] = 0 nếu không có đường đi trực tiếp). Hãy tìm hành trình có TỔNG CHI PHÍ NHỎ NHẤT.",
            inputSpec: "Dòng đầu chứa số nguyên dương n (2 <= n <= 15).\nn dòng tiếp theo, mỗi dòng chứa n số nguyên không âm mô tả ma trận chi phí c[i][j].",
            outputSpec: "Dòng đầu ghi tổng chi phí hành trình nhỏ nhất (fopt).\nDòng thứ hai ghi hành trình tối ưu gồm n + 1 đỉnh bắt đầu và kết thúc tại 1 (VD: 1 3 2 4 1).",
            sampleIn: "4\n0 20 35 10\n20 0 15 25\n35 15 0 30\n10 25 30 0",
            sampleOut: "75\n1 2 3 4 1",
            analysis: [
                "<b>Bước 1 — Xử lý ma trận chi phí & Tìm cạnh nhỏ nhất <code>cmin</code>:</b><br>• Các ô có <code>c[i][j] == 0</code> (không có đường đi) ta đổi thành <code>c[i][j] = 1e9</code> (vô cực) để thuật toán không bao giờ chọn.<br>• Trong các cạnh hợp lệ (<code>c[i][j] &gt; 0</code> và <code>i != j</code>), tìm giá trị nhỏ nhất lưu vào <code>cmin</code>.",
                "<b>Bước 2 — Cố định đỉnh xuất phát và Nhánh cận (Slide Chương 4 PTIT):</b><br>• Gán <code>x[1] = 1; used[1] = true;</code> và bắt đầu gọi <code>Try(2, 0)</code>.<br>• Tại bước <code>i</code> (chọn thành phố thứ <code>i</code> trong hành trình), duyệt <code>j</code> từ <code>2</code> đến <code>n</code>. Nếu <code>!used[j]</code> và có đường đi từ thành phố trước đó <code>x[i - 1]</code> tới <code>j</code> (<code>c[x[i - 1]][j] &lt; 1e9</code>):<br>  - Cập nhật chi phí <code>s_new = s + c[x[i - 1]][j]</code>.<br>  - Nếu <code>i == n</code>: cộng thêm chặng quay về đỉnh 1: <code>total = s_new + c[j][1]</code>. Nếu <code>total &lt; fopt</code> thì cập nhật kỷ lục!<br>  - Nếu <code>i &lt; n</code>: tính cận dưới <code>g = s_new + (n - i + 1) * cmin</code>. Chỉ gọi <code>Try(i + 1, s_new)</code> khi <code>g &lt; fopt</code>!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

const int INF = 1e9;
int n, c[20][20];
int cmin = INF;         // Chi phí cạnh nhỏ nhất trên toàn bản đồ
int x[20], xopt[20];
bool used[20];
int fopt = INF;         // Kỷ lục chi phí hành trình nhỏ nhất

void Try(int i, int s) {
    // Thử chọn thành phố thứ i trong hành trình (từ 2 đến n)
    for (int j = 2; j <= n; j++) {
        // Chỉ chọn j nếu chưa thăm và có đường đi trực tiếp từ x[i - 1] tới j
        if (!used[j] && c[x[i - 1]][j] < INF) {
            x[i] = j;
            used[j] = true;
            int s_new = s + c[x[i - 1]][j];
            
            if (i == n) {
                // Đã đi qua đủ n thành phố, cộng thêm chi phí từ đỉnh cuối j quay về 1
                int total = s_new + c[j][1];
                if (total < fopt) {
                    fopt = total;
                    for (int k = 1; k <= n; k++) xopt[k] = x[k];
                }
            } else {
                // Còn (n - i) thành phố chưa thăm + 1 cạnh quay về 1 = (n - i + 1) cạnh
                int g = s_new + (n - i + 1) * cmin;
                if (g < fopt) { // Cắt nhánh nếu cận dưới >= kỷ lục hiện tại
                    Try(i + 1, s_new);
                }
            }
            
            used[j] = false; // Quay lui trả lại thành phố j
        }
    }
}

int main() {
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            cin >> c[i][j];
            if (c[i][j] == 0) {
                c[i][j] = INF; // Không có đường đi thì gán bằng vô cực
            } else if (i != j) {
                cmin = min(cmin, c[i][j]); // Cập nhật cạnh nhỏ nhất
            }
        }
    }
    
    memset(used, false, sizeof(used));
    x[1] = 1;        // Cố định xuất phát tại thành phố 1
    used[1] = true;  // Đánh dấu thành phố 1 đã thăm
    
    Try(2, 0);       // Tìm thành phố thứ 2 trong hành trình
    
    cout << fopt << endl;
    for (int i = 1; i <= n; i++) cout << xopt[i] << " ";
    cout << 1 << endl; // In thêm đỉnh 1 ở cuối để khép kín chu trình
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong hàm `main()` khi đọc `c[i][j] == 0` ta phải gán `c[i][j] = INF` (10^9)?", options: ["Vì đề bài quy ước 0 nghĩa là không có đường đi; nếu giữ bằng 0 thì thuật toán tìm Min sẽ ưu tiên chọn đường không tồn tại này", "Vì chi phí không được phép bằng 0", "Để tránh chia cho 0", "Để `cmin` không bằng 0"], ans: 0, explain: "Rất nhiều đồ thị không đầy đủ biểu diễn 'không có cạnh nối' bằng số 0. Đổi thành `INF = 1e9` giúp loại bỏ các cạnh này khỏi hành trình tối ưu." },
                { q: "Tại sao ở bước cuối `i == n`, biến `total` phải cộng thêm `c[j][1]` (`int total = s_new + c[j][1];`)?", options: ["Vì hành trình người du lịch phải quay trở về thành phố xuất phát 1, và nếu `c[j][1] == INF` (không có đường về 1) thì `total >= INF` sẽ tự bị loại!", "Để nhân đôi chi phí", "Vì `s_new` chưa tính cạnh đầu tiên", "Không cần cộng `c[j][1]`"], ans: 0, explain: "Nếu đỉnh cuối `j` không có đường về `1`, `c[j][1] = INF` khiến `total >= INF` không nhỏ hơn `fopt` nên chu trình không khép kín tự động bị loại bỏ." },
                { q: "Trong công thức cận dưới `int g = s_new + (n - i + 1) * cmin;`, tại sao số lượng cạnh còn lại được nhân với `cmin` lại là `n - i + 1` chứ không phải `n - i`?", options: ["Vì ngoài `n - i` cạnh để đi tới `n - i` thành phố chưa thăm, còn phải cộng thêm 1 cạnh cuối cùng để quay từ thành phố thứ n trở về thành phố 1", "Vì chỉ số bắt đầu từ 0", "Để làm tròn lên", "Vì phải đi qua đỉnh 1 hai lần"], ans: 0, explain: "Tổng cả chu trình gồm đúng `n` cạnh. Tại bước `i`, ta đã đi được `i - 1` cạnh (từ `x[1]` đến `x[i]`). Số cạnh còn lại là `n - (i - 1) = n - i + 1` cạnh!" },
                { q: "Với Input mẫu `n = 4`, ma trận đối xứng với các cạnh: (1,2)=20, (2,3)=15, (3,4)=30, (4,1)=10, tổng chi phí của hành trình `1 -> 2 -> 3 -> 4 -> 1` là bao nhiêu?", options: ["20 + 15 + 30 + 10 = 75", "80", "90", "70"], ans: 0, explain: "1 -> 2 -> 3 -> 4 -> 1 có chi phí 20 + 15 + 30 + 10 = 75!" },
                { q: "Tại sao trong vòng lặp `for (int j = 2; j <= n; j++)` ta cho `j` chạy từ `2` chứ không phải từ `1`?", options: ["Vì thành phố 1 đã được cố định ở vị trí đầu tiên (`x[1] = 1, used[1] = true`) rồi nên không bao giờ được chọn lại ở giữa hành trình", "Vì thành phố 1 không có đường đi", "Để tiết kiệm 1 vòng lặp", "Vì mảng `x` bắt đầu từ 2"], ans: 0, explain: "Đỉnh 1 chỉ xuất hiện ở đầu (`x[1] = 1`) và cuối chu trình (lúc in ra `cout << 1`), không xuất hiện ở các vị trí `2..n`." },
                { q: "Có thể cải tiến cận dưới của bài Người du lịch chặt hơn nữa bằng cách nào thay vì dùng 1 số `cmin` chung cho toàn bản đồ?", options: ["Với mỗi thành phố chưa thăm (và thành phố hiện tại `x[i]`), cộng cạnh nhỏ nhất đi ra từ thành phố đó", "Lấy cạnh lớn nhất `cmax` thay cho `cmin`", "Nhân `cmin` với 2", "Bỏ qua cận dưới"], ans: 0, explain: "Cận dưới dùng `cmin` là công thức chuẩn trong Slide PTIT vì đơn giản, tính trong O(1). Nếu dùng min cạnh ra của từng đỉnh chưa thăm thì cận sẽ chặt hơn nữa." },
                { q: "Nếu đề bài không cố định xuất phát từ thành phố 1 mà cho phép xuất phát từ thành phố `S` bất kỳ cho trước, ta chỉ cần sửa 2 chỗ nào trong code?", options: ["Đổi `x[1] = S; used[S] = true;`, cho `j` chạy từ `1` đến `n`, và cộng `c[j][S]` ở bước `i == n`", "Không thể giải được", "Đổi chỗ hàng 1 và hàng S trong ma trận", "Chỉ cần in `S` ở cuối"], ans: 0, explain: "Đúng vậy! Thay số `1` bằng biến `S` và cho `j` duyệt đủ từ `1` đến `n` (vì `used[S]` đã là `true` nên `S` tự động không bị chọn trùng)." },
                { q: "Nếu `n = 15` và mỗi cạnh có chi phí tới `10^8`, biểu thức `(n - i + 1) * cmin` nếu dùng kiểu `int` có nguy cơ gì?", options: ["Tràn số nguyên `int` (15 × 10^8 = 1.5 × 10^9, cộng với `s_new` sẽ vượt 2.14 × 10^9); nên dùng `long long` nếu trọng số lớn", "Không bao giờ tràn số", "Bị chia cho 0", "Lỗi cú pháp"], ans: 0, explain: "Luôn kiểm tra giới hạn trọng số đề bài: nếu `c[i][j] <= 10^4` thì `int` thoải mái, còn nếu `c[i][j] <= 10^8` thì dùng `long long`." },
                { q: "Lệnh `cout << 1 << endl;` ở dòng áp chót của `main()` dùng để làm gì?", options: ["In ra đỉnh kết thúc là 1 để hoàn thiện chu trình n + 1 đỉnh (VD: 1 2 3 4 1)", "In ra số lượng hành trình tìm được", "In ra trạng thái thành công", "In ra cạnh nhỏ nhất"], ans: 0, explain: "Mảng `xopt[1..n]` lưu `n` thành phố trong hành trình; in thêm `1` ở cuối để thể hiện người du lịch đã quay về điểm xuất phát." },
                { q: "Độ phức tạp không gian của đoạn code TRR1_4007 là:", options: ["O(n^2)", "O(n!)", "O(2^n)", "O(n)"], ans: 0, explain: "Ma trận chi phí `c[20][20]` tốn O(n^2) ô nhớ." }
            ]
        },
        {
            code: "TRR1_4008",
            title: "Bài toán phân việc 03",
            statement: "Có n công việc (1 <= n <= 12) và n nhân viên. Chi phí để nhân viên thứ i thực hiện công việc thứ j là c[i][j]. Ngoài ra, công ty quy định một ngân sách tối đa là B (tổng chi phí phân công không được vượt quá B), và có một số cặp (i, j) bị cấm (cho trong input dưới dạng c[i][j] = -1, nghĩa là nhân viên i không đủ chuyên môn làm việc j). Hãy tìm phương án phân công có TỔNG CHI PHÍ NHỎ NHẤT thỏa mãn các điều kiện trên (nếu không có phương án nào thỏa mãn thì in ra -1).",
            inputSpec: "Dòng đầu chứa hai số nguyên dương n và B (1 <= n <= 12, 1 <= B <= 10^6).\nn dòng tiếp theo, mỗi dòng chứa n số nguyên mô tả c[i][j] (c[i][j] = -1 nếu cấm, ngược lại 1 <= c[i][j] <= 10^4).",
            outputSpec: "Nếu tồn tại phương án hợp lệ, dòng đầu ghi tổng chi phí nhỏ nhất (fopt), dòng hai ghi phương án x1, x2, ..., xn.\nNếu vô nghiệm, in ra duy nhất số -1.",
            sampleIn: "3 12\n9 2 -1\n6 4 3\n5 8 1",
            sampleOut: "9\n2 1 3",
            analysis: [
                "<b>Bước 1 — Xử lý các ô bị cấm <code>c[i][j] == -1</code>:</b> Khi đọc ma trận, nếu <code>c[i][j] == -1</code> ta gán thành <code>INF = 1e9</code> (coi như chi phí vô cực để không bao giờ chọn và không tính vào <code>minRow[i]</code>).",
                "<b>Bước 2 — Cắt nhánh kép cực mạnh (Kết hợp Cận dưới + Ngân sách B):</b><br>• Khởi tạo kỷ lục <code>fopt = B + 1</code> (mọi phương án hợp lệ đều phải có chi phí <code>&le; B &lt; B + 1</code>!).<br>• Nhờ khởi tạo <code>fopt = B + 1</code>, điều kiện cắt nhánh <code>if (g &lt; fopt)</code> sẽ tự động cắt luôn cả những nhánh có cận dưới <code>g &gt; B</code>!<br>• Kết thúc thuật toán, nếu <code>fopt &gt; B</code> thì kết luận vô nghiệm và in ra <code>-1</code>."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

const int INF = 1e9;
int n, B, c[15][15];
int minRow[15], remMin[15];
int x[15], xopt[15];
bool used[15];
int fopt; // Sẽ khởi tạo bằng B + 1

void Try(int i, int s) {
    for (int j = 1; j <= n; j++) {
        // Chỉ chọn việc j nếu chưa dùng VÀ nhân viên i được phép làm việc j (c[i][j] < INF)
        if (!used[j] && c[i][j] < INF) {
            x[i] = j;
            used[j] = true;
            int s_new = s + c[i][j];
            
            if (i == n) {
                if (s_new < fopt) { // Nhờ fopt <= B + 1, điều kiện này tự đảm bảo s_new <= B
                    fopt = s_new;
                    for (int k = 1; k <= n; k++) xopt[k] = x[k];
                }
            } else {
                int g = s_new + remMin[i + 1];
                if (g < fopt) {     // Vừa cắt theo kỷ lục, vừa cắt theo ngân sách B!
                    Try(i + 1, s_new);
                }
            }
            
            used[j] = false;
        }
    }
}

int main() {
    cin >> n >> B;
    for (int i = 1; i <= n; i++) {
        minRow[i] = INF;
        for (int j = 1; j <= n; j++) {
            cin >> c[i][j];
            if (c[i][j] == -1) {
                c[i][j] = INF; // Ô bị cấm gán bằng vô cực
            } else {
                minRow[i] = min(minRow[i], c[i][j]);
            }
        }
    }
    
    // Nếu có một nhân viên nào đó không làm được bất kỳ việc nào (minRow[i] == INF) -> Vô nghiệm ngay
    for (int i = 1; i <= n; i++) {
        if (minRow[i] == INF) {
            cout << -1 << endl;
            return 0;
        }
    }
    
    remMin[n + 1] = 0;
    for (int i = n; i >= 1; i--) {
        remMin[i] = remMin[i + 1] + minRow[i];
    }
    
    fopt = B + 1; // Mẹo cực hay: khởi tạo fopt = B + 1 để tự động lọc chi phí <= B
    memset(used, false, sizeof(used));
    Try(1, 0);
    
    if (fopt > B) {
        cout << -1 << endl; // Không tìm được phương án nào <= B
    } else {
        cout << fopt << endl;
        for (int i = 1; i <= n; i++) cout << xopt[i] << " ";
        cout << endl;
    }
    return 0;
}`,
            deepQuiz: [
                { q: "Mẹo khởi tạo `fopt = B + 1;` trong bài TRR1_4008 mang lại lợi ích thông minh gì?", options: ["Giúp điều kiện `s_new < fopt` và `g < fopt` tự động loại bỏ luôn mọi phương án vượt quá ngân sách B mà không cần viết thêm lệnh `if (s_new <= B)`", "Giúp tăng ngân sách thêm 1 đơn vị", "Tránh lỗi chia cho 0", "Bắt buộc phải viết vậy mới biên dịch được"], ans: 0, explain: "Với số nguyên, `s_new < B + 1` tương đương hoàn toàn với `s_new <= B`! Mẹo nhỏ này giúp code cực kỳ gọn gàng và cắt nhánh mạnh ngay từ đầu." },
                { q: "Tại sao trong `main()` ta phải kiểm tra vòng lặp `if (minRow[i] == INF) { cout << -1; return 0; }` trước khi tính `remMin`?", options: ["Vì nếu một hàng toàn `-1` thì `minRow[i] = INF`, cộng dồn vào `remMin` có thể gây tràn số `INF + INF` và bài toán chắc chắn vô nghiệm nên thoát luôn cho nhanh", "Vì `remMin` không lưu được `INF`", "Để tránh lỗi chia cho 0", "Không cần kiểm tra vẫn chạy đúng"], ans: 0, explain: "Nếu nhân viên `i` không làm được việc nào thì không thể phân công đủ n người => trả về `-1` ngay lập tức." },
                { q: "Nếu Input mẫu có ngân sách `B = 8` (thay vì 12), chương trình TRR1_4008 sẽ in ra kết quả gì?", options: ["-1", "9", "8", "0"], ans: 0, explain: "Chi phí nhỏ nhất có thể của ma trận mẫu là 9, lớn hơn ngân sách B = 8, nên `fopt` giữ nguyên giá trị `B + 1 = 9 > B` và chương trình in ra `-1`." },
                { q: "Trong điều kiện `if (!used[j] && c[i][j] < INF)`, nếu ta đảo thứ tự thành `if (c[i][j] < INF && !used[j])` thì kết quả có thay đổi không?", options: ["Không thay đổi gì cả, phép toán `&&` có tính giao hoán khi cả hai biểu thức đều an toàn", "Làm sai kết quả", "Chạy chậm hơn 10 lần", "Bị lỗi tràn mảng"], ans: 0, explain: "Cả `used[j]` và `c[i][j]` đều truy cập trong chỉ số hợp lệ `1..n` nên thứ tự kiểm tra nào cũng cho kết quả y hệt." },
                { q: "Nếu Input là `n = 2, B = 10` và ma trận `[[1, -1], [2, -1]]` (cột 2 không ai làm được), chương trình xử lý thế nào?", options: ["Sau khi chạy `Try(1, 0)`, không nhánh nào đi tới `i == 2` nên `fopt` vẫn là `11 > 10` và in ra `-1`", "In ra `1 2`", "Bị lỗi vòng lặp vô tận", "In ra `3`"], ans: 0, explain: "Khi `i = 1` chọn `j = 1`, sang `i = 2` chỉ còn `j = 2` bị cấm (`c[2][2] == INF`), nên quay lui về và kết luận vô nghiệm `-1`." },
                { q: "Nếu ma trận đầu vào có chi phí hợp lệ bằng `0` (ví dụ nhân viên làm miễn phí tốn 0 đồng), đoạn code TRR1_4008 ở trên có hoạt động đúng không?", options: ["Có, vì ô bị cấm được quy ước là `-1` chứ không phải `0`, nên `0 < INF` vẫn được tính hợp lệ bình thường", "Không, bị nhầm với ô bị cấm", "Bị chia cho 0", "Bị tràn số"], ans: 0, explain: "Khác với bài TSP dùng `0` chỉ không có cạnh, bài này dùng `-1` cho ô cấm nên chi phí `0` hoàn toàn hợp lệ." },
                { q: "Tại sao trong `Try(i, s)` ta phải viết `used[j] = false;` bên ngoài câu lệnh `if (i == n) ... else ...`?", options: ["Để đảm bảo dù ở bước cuối `i == n` hay bước trung gian `i < n`, sau khi thử xong việc `j` đều phải trả lại việc `j` cho các nhánh khác", "Chỉ cần trả lại ở bước `i < n`", "Đặt ở đâu cũng được", "Để xóa mảng `used`"], ans: 0, explain: "Nếu quên trả lại ở bước `i == n`, công việc `j` đó sẽ bị khóa vĩnh viễn cho tới hết chương trình." },
                { q: "Nếu ngân sách `B` có thể lên tới `10^12`, kiểu dữ liệu của `B`, `fopt`, `s`, `s_new`, `g`, `remMin` phải đổi thành gì?", options: ["long long (và `const long long INF = 1e18;`)", "double", "unsigned int", "short"], ans: 0, explain: "Khi ngân sách vượt quá `2 × 10^9`, toàn bộ các biến tích lũy tổng chi phí phải dùng `long long`." },
                { q: "Lệnh `return 0;` bên trong khối `if (minRow[i] == INF)` có tác dụng gì?", options: ["Kết thúc ngay toàn bộ chương trình `main()` sau khi đã in `-1`, không chạy tiếp các dòng code phía dưới nữa", "Chỉ thoát khỏi vòng lặp `for`", "Quay lại đầu hàm `main()`", "Bỏ qua người thứ `i`"], ans: 0, explain: "Lệnh `return 0;` trong hàm `main()` sẽ chấm dứt chương trình ngay lập tức." },
                { q: "Độ phức tạp thời gian tồi tệ nhất của bài TRR1_4008 là:", options: ["O(n!)", "O(n^2)", "O(B * n)", "O(2^n)"], ans: 0, explain: "Trong trường hợp xấu nhất ngân sách B rất lớn và không cắt được nhánh nào, thuật toán duyệt n! hoán vị." }
            ]
        },
        {
            code: "TRR1_4009",
            title: "Bài toán phân việc 04",
            statement: "Có n công việc (1 <= n <= 12) và n nhân viên. Chi phí để nhân viên thứ i thực hiện công việc thứ j là c[i][j]. Hãy tìm một phương án phân công tối ưu có TỔNG CHI PHÍ NHỎ NHẤT, đồng thời đếm xem có TẤT CẢ BAO NHIÊU phương án phân công khác nhau cùng đạt được mức tổng chi phí nhỏ nhất đó!",
            inputSpec: "Dòng đầu chứa số nguyên dương n (1 <= n <= 12).\nn dòng tiếp theo, mỗi dòng chứa n số nguyên dương mô tả ma trận chi phí c[i][j] (1 <= c[i][j] <= 10^4).",
            outputSpec: "Dòng đầu ghi tổng chi phí nhỏ nhất (fopt) và số lượng phương án tối ưu tìm được (cntOpt), cách nhau bởi dấu cách.\nDòng thứ hai ghi phương án tối ưu tìm thấy đầu tiên theo thứ tự từ điển x1, x2, ..., xn.",
            sampleIn: "3\n2 2 5\n2 2 5\n5 5 1",
            sampleOut: "5 2\n1 2 3",
            analysis: [
                "<b>Bước 1 — Điểm bẫy kinh điển của bài đếm số nghiệm tối ưu:</b><br>• Trong các bài tìm 1 nghiệm tối ưu (TRR1_4003), điều kiện cắt nhánh là <code>if (g &lt; fopt)</code>.<br>• Nhưng ở bài TRR1_4009 này, ta cần <b>đếm TẤT CẢ các nghiệm có chi phí bằng <code>fopt</code></b>! Nếu dùng <code>g &lt; fopt</code>, các nhánh có cận dưới <code>g == fopt</code> sẽ bị cắt mất, làm đếm thiếu nghiệm!<br>• Vì vậy, điều kiện đi tiếp BẮT BUỘC phải có dấu bằng: <code class='bg-slate-100 px-1 font-bold text-red-600'>if (g &lt;= fopt) Try(i + 1, s_new);</code>!",
                "<b>Bước 2 — Quy tắc cập nhật kỷ lục & biến đếm <code>cntOpt</code> tại bước cuối <code>i == n</code>:</b><br>• Nếu <code>s_new &lt; fopt</code> (phá kỷ lục cũ, tìm được chi phí rẻ hơn hẳn): Cập nhật <code>fopt = s_new</code>, đặt lại biến đếm <code>cntOpt = 1</code>, và lưu lại phương án <code>xopt[]</code> (vì duyệt `j` từ `1..n` nên nghiệm tìm thấy đầu tiên cũng chính là nghiệm nhỏ nhất theo thứ tự từ điển!).<br>• Ngược lại, nếu <code>s_new == fopt</code> (bằng đúng kỷ lục hiện tại): Tăng biến đếm <code>cntOpt++</code> (giữ nguyên `xopt[]` đầu tiên)."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, c[15][15];
int minRow[15], remMin[15];
int x[15], xopt[15];
bool used[15];
int fopt = 1e9;
long long cntOpt = 0; // Biến đếm số lượng phương án cùng đạt chi phí nhỏ nhất fopt

void Try(int i, int s) {
    for (int j = 1; j <= n; j++) {
        if (!used[j]) {
            x[i] = j;
            used[j] = true;
            int s_new = s + c[i][j];
            
            if (i == n) {
                if (s_new < fopt) {
                    // Tìm thấy kỷ lục MỚI nhỏ hơn hẳn -> reset đếm về 1 và lưu xopt
                    fopt = s_new;
                    cntOpt = 1;
                    for (int k = 1; k <= n; k++) xopt[k] = x[k];
                } else if (s_new == fopt) {
                    // Tìm thấy thêm 1 phương án khác có chi phí BẰNG kỷ lục -> tăng đếm
                    cntOpt++;
                }
            } else {
                int g = s_new + remMin[i + 1];
                // LƯU Ý QUAN TRỌNG: Phải dùng g <= fopt (có dấu =) để không cắt mất các nghiệm bằng fopt!
                if (g <= fopt) {
                    Try(i + 1, s_new);
                }
            }
            
            used[j] = false;
        }
    }
}

int main() {
    cin >> n;
    for (int i = 1; i <= n; i++) {
        minRow[i] = 1e9;
        for (int j = 1; j <= n; j++) {
            cin >> c[i][j];
            minRow[i] = min(minRow[i], c[i][j]);
        }
    }
    
    remMin[n + 1] = 0;
    for (int i = n; i >= 1; i--) {
        remMin[i] = remMin[i + 1] + minRow[i];
    }
    
    memset(used, false, sizeof(used));
    Try(1, 0);
    
    cout << fopt << " " << cntOpt << endl;
    for (int i = 1; i <= n; i++) cout << xopt[i] << " ";
    cout << endl;
    return 0;
}`,
            deepQuiz: [
                { q: "Tại sao trong bài TRR1_4009 ta BẮT BUỘC phải dùng `if (g <= fopt)` thay vì `if (g < fopt)`?", options: ["Vì cần đếm tất cả các phương án cùng đạt `fopt`; nếu dùng `<` thì những nhánh có cận dưới `g == fopt` sẽ bị cắt bỏ và làm đếm thiếu", "Vì `g` luôn bằng `fopt`", "Để tránh tràn số", "Dùng `<` hay `<=` đều đếm ra kết quả giống nhau"], ans: 0, explain: "Ở test mẫu `[[2,2,5],[2,2,5],[5,5,1]]`, nghiệm 1 là `(1,2,3)` cho `fopt = 5`. Khi sang nghiệm 2 là `(2,1,3)`, cận dưới dọc đường đi đúng bằng `5 == fopt`. Nếu dùng `<`, nhánh `(2,1,3)` sẽ bị cắt và chỉ đếm được 1 thay vì 2!" },
                { q: "Với Input mẫu `n = 3` và ma trận `[[2, 2, 5], [2, 2, 5], [5, 5, 1]]`, hai phương án cùng đạt tổng chi phí nhỏ nhất `5` là những phương án nào?", options: ["(1, 2, 3) và (2, 1, 3)", "(1, 2, 3) và (1, 3, 2)", "(2, 1, 3) và (3, 1, 2)", "(1, 3, 2) và (2, 3, 1)"], ans: 0, explain: "(1, 2, 3) tốn 2 + 2 + 1 = 5; (2, 1, 3) tốn 2 + 2 + 1 = 5. Tổng cộng có 2 phương án tối ưu." },
                { q: "Tại sao `xopt[]` được lưu ở nhánh `if (s_new < fopt)` lại chắc chắn là phương án tối ưu có thứ tự từ điển NHỎ NHẤT?", options: ["Vì vòng lặp `for (int j = 1; j <= n; j++)` duyệt các hoán vị theo đúng thứ tự từ điển tăng dần, nên nghiệm đầu tiên đạt giá trị `fopt` cũng là nghiệm nhỏ nhất theo thứ tự từ điển", "Vì hàm `min` tự chọn thứ tự từ điển", "Vì mảng `xopt` được sắp xếp lại lúc cuối", "Không chắc chắn là nhỏ nhất theo thứ tự từ điển"], ans: 0, explain: "Quay lui duyệt `j` từ `1` đến `n` sinh cấu hình theo thứ tự từ điển tăng dần. Mọi nghiệm bằng `fopt` xuất hiện về sau (ở nhánh `else if (s_new == fopt)`) đều có thứ tự từ điển lớn hơn nghiệm đầu tiên." },
                { q: "Nếu trong ma trận kích thước `n = 4`, tất cả 16 ô `c[i][j]` đều bằng `1`, chương trình sẽ in ra `fopt` và `cntOpt` bằng bao nhiêu?", options: ["fopt = 4 và cntOpt = 24 (tức 4!)", "fopt = 4 và cntOpt = 1", "fopt = 1 và cntOpt = 4", "fopt = 16 và cntOpt = 24"], ans: 0, explain: "Mọi hoán vị trong `4! = 24` hoán vị đều cho tổng chi phí bằng `1 + 1 + 1 + 1 = 4`, nên `fopt = 4` và `cntOpt = 24`." },
                { q: "Khi gặp `s_new < fopt`, tại sao ta phải đặt lại `cntOpt = 1;` chứ không phải `cntOpt++;`?", options: ["Vì các phương án đếm được trước đó thuộc về kỷ lục cũ (đắt hơn), nay tìm được kỷ lục mới rẻ hơn thì phải đếm lại từ 1 cho kỷ lục mới này", "Vì `cntOpt` chưa được khởi tạo", "Để tránh tràn số `long long`", "Vì chỉ có tối đa 1 nghiệm tối ưu"], ans: 0, explain: "Số lượng phương án tối ưu chỉ tính các phương án đạt giá trị nhỏ nhất cuối cùng `fopt`. Phá kỷ lục thì bộ đếm cũ phải xóa đi đếm lại từ 1." },
                { q: "Nếu viết hai câu lệnh `if` rời nhau: `if (s_new < fopt) { ... }` và ngay dưới là `if (s_new == fopt) { cntOpt++; }` (không có chữ `else`), lỗi gì sẽ xảy ra?", options: ["Ngay sau khi gán `fopt = s_new` ở `if` đầu tiên, điều kiện `s_new == fopt` ở `if` thứ hai sẽ lại đúng và làm `cntOpt` bị tăng thành 2!", "Không có lỗi gì, chạy giống hệt `else if`", "Bị lỗi biên dịch", "Bị vòng lặp vô tận"], ans: 0, explain: "Cảnh báo lỗi kinh điển! Khi vừa cập nhật `fopt = s_new`, giá trị của `s_new` và `fopt` bằng nhau. Nếu dùng `if` rời thay vì `else if`, `cntOpt` sẽ bị cộng đúp thành 2!" },
                { q: "Kiểu dữ liệu `long long cntOpt = 0;` được dùng thay cho `int` nhằm mục đích gì?", options: ["Phòng trường hợp n lớn (ví dụ n = 13 hoặc 14) và nhiều nghiệm trùng nhau vượt quá giới hạn kiểu `int`", "Vì `cntOpt` có thể nhận số thập phân", "Để nhân nhanh hơn", "Bắt buộc khi dùng `else if`"], ans: 0, explain: "13! = 6,227,020,800 đã vượt quá giới hạn 2.14 × 10^9 của kiểu `int`. Dùng `long long` giúp không bao giờ tràn bộ đếm." },
                { q: "Nếu đề bài yêu cầu in ra TẤT CẢ `cntOpt` phương án tối ưu thay vì chỉ in phương án đầu tiên, ta dùng cấu trúc dữ liệu nào của C++ để lưu danh sách nghiệm?", options: ["vector<vector<int>> allOpt; (xóa sạch bằng `allOpt.clear()` khi `s_new < fopt`, và thêm vào bằng `allOpt.push_back(...)` khi `<= fopt`)", "Một mảng 1 chiều `int xopt[15]`", "Một biến `string`", "Không lưu được nhiều nghiệm"], ans: 0, explain: "`vector<vector<int>>` là mảng 2 chiều động giúp lưu bao nhiêu nghiệm tối ưu cũng được và dễ dàng xóa sạch bằng `.clear()` khi phá kỷ lục." },
                { q: "Với Input `n = 2` và ma trận `[[3, 4], [5, 6]]`, giá trị `fopt` và `cntOpt` là bao nhiêu?", options: ["fopt = 9 và cntOpt = 2 (cả (1,2) -> 3+6=9 và (2,1) -> 4+5=9 đều bằng 9)", "fopt = 9 và cntOpt = 1", "fopt = 8 và cntOpt = 1", "fopt = 10 và cntOpt = 2"], ans: 0, explain: "3 + 6 = 9 và 4 + 5 = 9, nên cả 2 hoán vị đều đạt chi phí tối thiểu 9!" },
                { q: "Độ phức tạp thời gian của chương trình TRR1_4009 trong trường hợp mọi phần tử ma trận bằng nhau là:", options: ["O(n * n!)", "O(n^2)", "O(2^n)", "O(n log n)"], ans: 0, explain: "Khi mọi ô bằng nhau, `g <= fopt` luôn đúng nên chương trình duyệt qua tất cả `n!` hoán vị." }
            ]
        }
    ]
};

window.CH5_DATA = {
    id: 5,
    day: 3,
    title: "Chương 5 — Tổng hợp & Chọn cấu hình nâng cao (4 bài)",
    subtitle: "Kết hợp Sinh, Quay lui, Nhánh cận & Kỹ thuật tối ưu tốc độ chống TLE trong phòng thi PTIT",
    theory: `
        <div class='space-y-8'>
            <!-- PHẦN A: TỔNG KẾT KỸ THUẬT CHỌN CẤU HÌNH TRONG C++ -->
            <div class='bg-blue-50/70 border border-blue-200 rounded-2xl p-5 space-y-4'>
                <div class='flex items-center gap-2'>
                    <span class='bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg'>PHẦN A</span>
                    <h3 class='font-extrabold text-lg text-blue-950'>Bí Kíp Chọn Thuật Toán & Sống Sót Trong Phòng Thi PTIT</h3>
                </div>
                <div class='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div class='bg-white p-4 rounded-xl border border-blue-100 space-y-2'>
                        <h4 class='font-bold text-sm text-blue-800'>1. Bảng tra cứu chọn thuật toán theo giới hạn N</h4>
                        <ul class='text-xs text-slate-700 space-y-1.5 list-disc pl-4'>
                            <li><b><code>N &le; 10</code>:</b> Duyệt hoán vị <code>O(N!)</code> thoải mái (<code>10! = 3.6 &times; 10<sup>6</sup></code>). Dùng <code>next_permutation</code> hoặc Quay lui hoán vị.</li>
                            <li><b><code>N &le; 15</code>:</b> Bài toán tối ưu trên hoán vị (TSP, Phân việc) &rarr; Dùng <b>Nhánh cận</b> cắt tỉa.</li>
                            <li><b><code>N &le; 20</code>:</b> Duyệt tập con / xâu nhị phân <code>O(2<sup>N</sup>)</code> thoải mái (<code>2<sup>20</sup> = 10<sup>6</sup></code>). Dùng Quay lui nhị phân hoặc Sinh nhị phân.</li>
                            <li><b><code>N &gt; 25</code>:</b> Tuyệt đối <b>CẤM</b> vét cạn <code>2<sup>N</sup></code> hay <code>N!</code> (sẽ bị TLE 100%) &rarr; Phải dùng công thức tổ hợp, truy hồi hoặc quy hoạch động.</li>
                        </ul>
                    </div>
                    <div class='bg-white p-4 rounded-xl border border-blue-100 space-y-2'>
                        <h4 class='font-bold text-sm text-blue-800'>2. Danh sách kiểm tra 5 lỗi mất điểm oan (Checklist)</h4>
                        <ul class='text-xs text-slate-700 space-y-1.5 list-disc pl-4'>
                            <li><b>Lỗi WA (Wrong Answer):</b> Quên kiểm tra điều kiện vô nghiệm (in <code>-1</code> hoặc <code>0</code>), quên reset mảng đánh dấu <code>used[j] = false</code>, hoặc tràn số <code>int</code> (quên dùng <code>long long</code>).</li>
                            <li><b>Lỗi TLE (Time Limit Exceeded):</b> Quên cắt nhánh sớm khi đã vượt điều kiện (VD: tổng hiện tại <code>sum &gt; K</code> thì dừng ngay, không cộng tiếp).</li>
                            <li><b>Lỗi RE (Runtime Error):</b> Truy cập ngoài chỉ số mảng (khai báo mảng <code>a[20]</code> nhưng <code>n = 20</code> và truy cập <code>a[20]</code> sát biên &rarr; luôn khai báo dư ra +10 phần tử!).</li>
                            <li><b>Tăng tốc nhập xuất:</b> Thêm 2 dòng <code>ios::sync_with_stdio(false); cin.tie(NULL);</code> đầu hàm <code>main()</code> giúp đọc ghi nhanh gấp 5 lần.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- PHẦN B: TƯ DUY BÀI TOÁN CHỌN CẤU HÌNH PHỐI HỢP -->
            <div class='bg-red-50/70 border border-red-200 rounded-2xl p-5 space-y-4'>
                <div class='flex items-center gap-2'>
                    <span class='bg-red-700 text-white text-xs font-bold px-2.5 py-1 rounded-lg'>PHẦN B</span>
                    <h3 class='font-extrabold text-lg text-red-950'>4 Mô Hình Chọn Cấu Hình Kinh Điển Chương 5</h3>
                </div>
                <div class='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div class='bg-white p-4 rounded-xl border border-red-100 space-y-1.5'>
                        <h4 class='font-bold text-sm text-red-800'>1. Hoán vị có ràng buộc liền kề (Các quả cầu)</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Xếp <code>n</code> phần tử thuộc nhiều nhóm màu sao cho <b>không có hai phần tử cùng màu đứng cạnh nhau</b>. Khi quay lui tại vị trí <code>i</code>, chỉ cần kiểm tra thêm điều kiện <code>color[j] != color[x[i - 1]]</code>!
                        </p>
                    </div>
                    <div class='bg-white p-4 rounded-xl border border-red-100 space-y-1.5'>
                        <h4 class='font-bold text-sm text-red-800'>2. Chọn số trên Ma trận vuông (Mỗi hàng 1 số, mỗi cột 1 số)</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Chọn <code>n</code> số trên ma trận <code>n &times; n</code> sao cho không có 2 số nào cùng hàng hoặc cùng cột và tổng bằng <code>K</code>. Đây chính là sinh hoán vị <code>x[1..n]</code> với tổng <code>&Sigma; a[i][x[i]] == K</code>!
                        </p>
                    </div>
                    <div class='bg-white p-4 rounded-xl border border-red-100 space-y-1.5'>
                        <h4 class='font-bold text-sm text-red-800'>3. Chọn tập con / cặp số có tổng bằng K (Cắt nhánh theo tổng)</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Dùng quay lui tổ hợp hoặc nhị phân, mang theo biến <code>sum</code>. Nếu các phần tử đều dương, hễ <code>sum &gt; K</code> thì cắt nhánh ngay lập tức.
                        </p>
                    </div>
                    <div class='bg-white p-4 rounded-xl border border-red-100 space-y-1.5'>
                        <h4 class='font-bold text-sm text-red-800'>4. Chọn xâu nhị phân theo mẫu điều kiện kết hợp</h4>
                        <p class='text-xs text-slate-700 leading-relaxed'>
                            Sinh/quay lui xâu nhị phân độ dài <code>n</code> thỏa mãn đồng thời nhiều tiêu chí (số bit 1, tính đối xứng, không có dãy con cấm).
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `,
    mcqs: [
        {
            q: "[Tổng hợp Ch1 - Logic & Tập hợp] Cho tập S = {1, 2, 3, 4, 5}, A = {1, 3, 5} và B = {2, 3, 4}. Xâu nhị phân biểu diễn tập hiệu đối xứng A ⊕ B = (A \\ B) ∪ (B \\ A) là:",
            options: ["11011", "00100", "11111", "10101"],
            ans: 0,
            explain: "A có xâu 10101, B có xâu 01110. Phép hiệu đối xứng tương ứng phép XOR bit: (1^0)=1, (0^1)=1, (1^1)=0, (0^1)=1, (1^0)=1 => 11011 (tức tập {1, 2, 4, 5})."
        },
        {
            q: "[Tổng hợp Ch1 - Chia kẹo Euler] Có bao nhiêu nghiệm nguyên không âm của phương trình x1 + x2 + x3 + x4 + x5 = 8?",
            options: ["C(12, 4) = 495", "C(8, 5) = 56", "C(7, 4) = 35", "5^8"],
            ans: 0,
            explain: "n = 5 ẩn, tổng k = 8. Số nghiệm nguyên không âm là C(n + k - 1, n - 1) = C(5 + 8 - 1, 5 - 1) = C(12, 4) = 495."
        },
        {
            q: "[Tổng hợp Ch2 - Nguyên lý bù trừ] Có bao nhiêu số nguyên dương từ 1 đến 500 chia hết cho 4 hoặc chia hết cho 6?",
            options: ["167", "208", "125", "166"],
            ans: 0,
            explain: "Bội của 4: floor(500/4) = 125. Bội của 6: floor(500/6) = 83. Bội của BCNN(4, 6) = 12: floor(500/12) = 41. Đáp số: 125 + 83 - 41 = 167."
        },
        {
            q: "[Tổng hợp Ch2 - Nguyên lý Dirichlet] Một túi đựng 5 loại kẹo khác nhau. Cần lấy ra ít nhất bao nhiêu viên kẹo để chắc chắn có ít nhất 6 viên cùng một loại?",
            options: ["26", "30", "25", "11"],
            ans: 0,
            explain: "Trường hợp xấu nhất lấy mỗi loại 5 viên (5 × 5 = 25 viên). Lấy thêm 1 viên nữa (26 viên) chắc chắn có 6 viên cùng loại."
        },
        {
            q: "[Tổng hợp Ch2 - Hệ thức truy hồi] Dãy số a_n thỏa mãn a_n = 2a_{n-1} + 3a_{n-2} với a_0 = 1, a_1 = 3. Giá trị của a_3 là:",
            options: ["27", "15", "21", "9"],
            ans: 0,
            explain: "a_2 = 2*a_1 + 3*a_0 = 2*3 + 3*1 = 9. a_3 = 2*a_2 + 3*a_1 = 2*9 + 3*3 = 18 + 9 = 27."
        },
        {
            q: "[Tổng hợp Ch3 - Thuật toán sinh] Cho hoán vị X = (2, 5, 4, 3, 1). Hoán vị KẾ TIẾP của X theo thứ tự từ điển là:",
            options: ["(3, 1, 2, 4, 5)", "(2, 5, 4, 1, 3)", "(3, 5, 4, 2, 1)", "(2, 5, 1, 3, 4)"],
            ans: 0,
            explain: "Từ phải qua tìm j đầu tiên có x[j] < x[j+1]: j = 1 (x[1] = 2 < 5). Phần tử nhỏ nhất > 2 bên phải là 3 (k = 4). Đổi chỗ 2 và 3 được (3, 5, 4, 2, 1). Lật ngược đoạn sau j=1 từ {5, 4, 2, 1} thành {1, 2, 4, 5} => (3, 1, 2, 4, 5)."
        },
        {
            q: "[Tổng hợp Ch3 - Thuật toán sinh] Cho tổ hợp chập k = 3 của n = 6 là X = (2, 5, 6). Tổ hợp KẾ TIẾP của X theo thứ tự từ điển là:",
            options: ["(3, 4, 5)", "(2, 6, 7)", "(3, 5, 6)", "(4, 5, 6)"],
            ans: 0,
            explain: "Giới hạn trên tại i là 6 - 3 + i = 3 + i. Xét từ cuối: x[3]=6 (max), x[2]=5 (max), x[1]=2 < 4 (chưa max). Tăng x[1] = 3, kéo theo x[2] = 4, x[3] = 5 => (3, 4, 5)."
        },
        {
            q: "[Tổng hợp Ch3 - Quay lui] Khi sinh tất cả các xâu nhị phân độ dài n bằng quay lui, cây tìm kiếm có chiều cao bao nhiêu (tính từ gốc mức 0 đến lá)?",
            options: ["n", "2^n", "n!", "n - 1"],
            ans: 0,
            explain: "Gốc ở mức 0, mỗi bước chọn 1 bit tăng độ sâu thêm 1, tới nút lá là mức n."
        },
        {
            q: "[Tổng hợp Ch4 - Nhánh cận] Trong bài toán Người du lịch qua n = 6 thành phố, chi phí nhỏ nhất giữa 2 thành phố là cmin = 4. Tại bước đã đi qua 4 thành phố với tổng chi phí s = 18, cận dưới g bằng bao nhiêu?",
            options: ["30", "26", "34", "22"],
            ans: 0,
            explain: "Số cạnh còn lại = n - i + 1 = 6 - 4 + 1 = 3 cạnh. Cận dưới g = 18 + 3 * 4 = 30."
        },
        {
            q: "[Tổng hợp Ch4 - Nhánh cận] Trong bài toán Cái túi 0-1 (tìm Max), nếu tại một nút ta tính được cận trên g = 45 trong khi kỷ lục hiện tại là fopt = 45, ta có cần gọi đệ quy đi tiếp nhánh này không (nếu chỉ cần tìm 1 nghiệm tối ưu)?",
            options: ["Không cần, vì g <= fopt nghĩa là nhánh này không thể tạo ra giá trị lớn hơn hẳn 45", "Bắt buộc phải đi tiếp", "Cập nhật fopt = 46", "Bị lỗi tràn số"],
            ans: 0,
            explain: "Để tìm 1 giá trị Max, chỉ đi tiếp khi cận trên lạc quan nhất lớn hơn hẳn kỷ lục hiện tại (`g > fopt`)."
        },
        {
            q: "[Tổng hợp Ch5 - Ma trận vuông] Cho ma trận vuông A kích thước n × n. Muốn chọn ra n phần tử sao cho mỗi hàng lấy đúng 1 phần tử và mỗi cột lấy đúng 1 phần tử, có tất cả bao nhiêu cách chọn?",
            options: ["n!", "n^2", "2^n", "C(n^2, n)"],
            ans: 0,
            explain: "Gọi x[i] là cột được chọn ở hàng i. Vì mỗi cột cũng chỉ được chọn 1 lần nên (x[1], x[2], ..., x[n]) là một hoán vị của {1, 2, ..., n} => Có n! cách."
        },
        {
            q: "[Tổng hợp Ch5 - Hoán vị ràng buộc] Có 3 quả cầu Đỏ đánh số 1, 2, 3 và 2 quả cầu Xanh đánh số 4, 5 (5 quả cầu phân biệt). Hỏi có bao nhiêu cách xếp 5 quả cầu thành một hàng ngang sao cho KHÔNG có hai quả cầu cùng màu đứng cạnh nhau?",
            options: ["12", "120", "24", "6"],
            ans: 0,
            explain: "Vì có 3 Đỏ và 2 Xanh nên cách xếp xen kẽ duy nhất về màu là: Đỏ - Xanh - Đỏ - Xanh - Đỏ. Xếp 3 quả Đỏ vào 3 vị trí lẻ có 3! = 6 cách; xếp 2 quả Xanh vào 2 vị trí chẵn có 2! = 2 cách. Tổng: 6 × 2 = 12 cách."
        },
        {
            q: "[Đọc hiểu Code C++] Đoạn code sau thực hiện công việc gì?\nint s = 0;\nfor (int i = 1; i <= n; i++) s += a[i][x[i]];",
            options: ["Tính tổng các phần tử được chọn trên ma trận a tại các tọa độ (1, x[1]), (2, x[2]), ..., (n, x[n])", "Tính tổng toàn bộ ma trận a", "Tính tổng đường chéo chính của ma trận a", "Tìm phần tử lớn nhất trên ma trận a"],
            ans: 0,
            explain: "Ở mỗi hàng `i`, ta lấy phần tử nằm ở cột `x[i]` và cộng dồn vào biến `s`."
        },
        {
            q: "[Tối ưu phòng thi] Khi làm bài trên hệ thống chấm PTIT, gặp lỗi 'Time Limit Exceeded (TLE)' có nghĩa là gì?",
            options: ["Chương trình chạy quá thời gian quy định (thường là 1 giây) do thuật toán có độ phức tạp quá lớn hoặc bị lặp vô tận", "Chương trình in sai định dạng output", "Chương trình bị chia cho 0 hoặc tràn mảng", "Chương trình viết sai cú pháp C++"],
            ans: 0,
            explain: "TLE xảy ra khi số phép tính vượt quá ngưỡng ~10^8 phép tính/giây của máy chấm."
        },
        {
            q: "[Tối ưu phòng thi] Gặp lỗi 'Runtime Error (RE)' hoặc 'Segmentation Fault' trong C++ thường do nguyên nhân nào gây ra?",
            options: ["Truy cập phần tử vượt quá kích thước mảng đã khai báo (Out of Bounds), chia cho 0, hoặc đệ quy quá sâu gây tràn ngăn xếp", "In thiếu dấu xuống dòng endl", "Thuật toán chạy chậm", "Khai báo thừa biến không dùng"],
            ans: 0,
            explain: "Lỗi RE phổ biến nhất là khai báo mảng `int a[10];` nhưng lại truy cập `a[10]` hoặc `a[15]`."
        },
        {
            q: "[Tối ưu phòng thi] Gặp lỗi 'Wrong Answer (WA)' dù đã chạy đúng với test ví dụ của đề bài, nguyên nhân hàng đầu thường là gì?",
            options: ["Tràn số nguyên `int` (chưa đổi sang `long long`), hoặc chưa xử lý đúng các trường hợp biên (n = 1, K = 0, vô nghiệm in -1)", "Máy chấm bị hỏng", "Dùng `#include <bits/stdc++.h>`", "Đặt tên biến khác với đề bài"],
            ans: 0,
            explain: "Test ví dụ thường có số nhỏ (n = 3, 4), trong khi test ẩn của hệ thống chấm có n lớn gây tràn số `int` hoặc các test biên đặc biệt."
        },
        {
            q: "[Đọc hiểu Code C++] Cho chuỗi `string s;`. Đoạn lệnh `string rev = s; reverse(rev.begin(), rev.end()); if (s == rev)` kiểm tra tính chất gì của chuỗi `s`?",
            options: ["Kiểm tra chuỗi `s` có phải là xâu đối xứng (Palindrome) hay không", "Đảo ngược chuỗi `s`", "Kiểm tra chuỗi `s` có toàn số 0 hay không", "Sắp xếp chuỗi `s` tăng dần"],
            ans: 0,
            explain: "Tạo bản sao `rev`, lật ngược `rev` rồi so sánh `s == rev`: nếu bằng nhau thì đọc xuôi và đọc ngược giống hệt nhau (xâu đối xứng)."
        },
        {
            q: "[Tổng hợp Ch3 & Ch5] Tại sao khi dùng `next_permutation` để sinh hoán vị của một mảng có các phần tử trùng nhau (ví dụ `{1, 1, 2}`), hàm này vẫn hoạt động cực kỳ thông minh?",
            options: ["Vì `next_permutation` tự động chỉ sinh ra các hoán vị PHÂN BIỆT (với `{1, 1, 2}` chỉ sinh đúng 3 hoán vị: 112, 121, 211 mà không bị lặp!)", "Nó sẽ sinh ra 6 hoán vị bị trùng lặp", "Nó báo lỗi khi có phần tử trùng nhau", "Nó tự xóa bớt phần tử trùng"],
            ans: 0,
            explain: "Một ưu điểm tuyệt vời của `std::next_permutation` trong C++ là nó sinh hoán vị lặp chuẩn xác mà không bao giờ bị trùng cấu hình!"
        },
        {
            q: "[Tổng hợp Ch2 - Đếm cặp] Cho dãy gồm n = 6 số nguyên. Có bao nhiêu cách chọn ra một cặp 2 phần tử `(a[i], a[j])` với `1 <= i < j <= 6`?",
            options: ["C(6, 2) = 15", "6 × 6 = 36", "A(6, 2) = 30", "6"],
            ans: 0,
            explain: "Mỗi tập con 2 phần tử của 6 phần tử tương ứng duy nhất một cặp chỉ số `i < j`, có C(6, 2) = (6 × 5) / 2 = 15 cặp."
        },
        {
            q: "[Tổng hợp Ch5 - Cắt nhánh tổng] Trong bài toán tìm tập con của dãy số nguyên dương `a[1..n]` có tổng bằng `K`, tại sao ta nên sắp xếp mảng `a` GIẢM DẦN trước khi quay lui?",
            options: ["Vì thử các số lớn trước giúp tổng `sum` nhanh chóng chạm hoặc vượt ngưỡng `K`, giúp điều kiện cắt nhánh `if (sum > K)` loại bỏ nhánh sớm hơn rất nhiều", "Vì quay lui chỉ chạy trên mảng giảm dần", "Để kết quả in ra tăng dần", "Không có tác dụng gì"],
            ans: 0,
            explain: "Đây là mẹo tối ưu kinh điển cho bài toán Subset Sum (Tổng tập con): cộng số lớn trước giúp vượt ngưỡng K ngay từ độ sâu nhỏ."
        },
        {
            q: "[Tổng hợp Ch1 - Logic] Phủ định của mệnh đề 'Tất cả sinh viên lớp D23 đều qua môn Toán Rời Rạc 1' là:",
            options: ["Tồn tại ít nhất một sinh viên lớp D23 không qua môn Toán Rời Rạc 1", "Tất cả sinh viên lớp D23 đều trượt môn Toán Rời Rạc 1", "Không có sinh viên nào qua môn", "Đa số sinh viên qua môn"],
            ans: 0,
            explain: "Phủ định của lượng từ với mọi (∀) là lượng từ tồn tại (∃) kèm phủ định vị từ: ¬(∀x P(x)) ≡ ∃x ¬P(x)."
        },
        {
            q: "[Tổng hợp Ch3 - Tổ hợp] Số lượng tổ hợp chập 4 của 10 phần tử bằng với số lượng tổ hợp chập bao nhiêu của 10 phần tử?",
            options: ["6", "5", "4", "10"],
            ans: 0,
            explain: "Tính chất đối xứng của tổ hợp: C(n, k) = C(n, n - k) => C(10, 4) = C(10, 6) = 210."
        },
        {
            q: "[Tổng hợp Ch4 - Nhánh cận] Trong thuật toán Nhánh cận, nếu hàm đánh giá cận trên `g` (với bài tìm Max) được thiết kế sai làm cho `g` NHỎ HƠN giá trị thực tế mà nhánh đó có thể đạt được, hậu quả gì sẽ xảy ra?",
            options: ["Thuật toán có thể cắt nhầm mất nhánh chứa nghiệm tối ưu và cho ra kết quả SAI (WA)", "Thuật toán vẫn ra kết quả đúng nhưng chạy chậm hơn", "Thuật toán chạy nhanh hơn và luôn đúng", "Bị lỗi tràn bộ nhớ"],
            ans: 0,
            explain: "Cận trên bắt buộc phải >= giá trị tối ưu thực sự của nhánh đó. Nếu ước tính thấp hơn thực tế, nhánh tốt nhất có thể bị cắt bỏ oan."
        },
        {
            q: "[Tổng hợp Ch4 - Nhánh cận] Ngược lại, nếu hàm đánh giá cận trên `g` (với bài tìm Max) được thiết kế quá lỏng (quá lớn, ví dụ gán luôn `g = 1e9` ở mọi nút), thuật toán sẽ hoạt động như thế nào?",
            options: ["Vẫn cho ra kết quả ĐÚNG 100%, nhưng không cắt tỉa được nhánh nào nên suy biến thành vét cạn hoàn toàn (chạy chậm)", "Cho ra kết quả sai", "Bị vòng lặp vô tận", "Trả về 1e9"],
            ans: 0,
            explain: "Khi `g = 1e9` luôn lớn hơn `fopt`, điều kiện `g > fopt` luôn đúng nên thuật toán duyệt hết toàn bộ cây như quay lui vét cạn."
        },
        {
            q: "[Đọc hiểu Code C++] Cho `vector<vector<int>> res;`. Lệnh `res.push_back(v);` có ý nghĩa gì?",
            options: ["Thêm toàn bộ mảng động `v` (một nghiệm tìm được) vào cuối danh sách `res`", "Xóa phần tử cuối của `res`", "Sắp xếp danh sách `res`", "In danh sách `res` ra màn hình"],
            ans: 0,
            explain: "Rất tiện lợi khi đề bài yêu cầu in số lượng nghiệm ở dòng 1, sau đó mới in danh sách tất cả các nghiệm ở các dòng tiếp theo: ta lưu từng nghiệm `v` vào `res`, cuối cùng in `res.size()` rồi duyệt `res` để in!"
        },
        {
            q: "[Tổng hợp Ch2 - Đếm xâu] Có bao nhiêu xâu nhị phân độ dài 6 có chứa ĐÚNG 2 bit 1 và hai bit 1 này KHÔNG đứng cạnh nhau?",
            options: ["10", "15", "20", "12"],
            ans: 0,
            explain: "Tổng số xâu độ dài 6 có 2 bit 1 là C(6, 2) = 15. Số xâu có 2 bit 1 đứng cạnh nhau ('11') là 5 vị trí (1-2, 2-3, 3-4, 4-5, 5-6). Trừ đi: 15 - 5 = 10 xâu."
        },
        {
            q: "[Tổng hợp Ch3 - Sinh ngược] Cho xâu nhị phân độ dài 5 là `10100`. Xâu nhị phân LIỀN TRƯỚC của nó theo thứ tự từ điển là:",
            options: ["10011", "10101", "10000", "01111"],
            ans: 0,
            explain: "Duyệt từ phải qua: hai bit 0 cuối biến thành 1, bit 1 thứ 3 từ trái sang biến thành 0 => `10011`."
        },
        {
            q: "[Tổng hợp Ch5 - Kỹ thuật C++] Lệnh `sort(res.begin(), res.end());` khi `res` là một `vector<vector<int>>` sẽ sắp xếp các vector bên trong theo thứ tự nào?",
            options: ["Thứ tự từ điển tăng dần (so sánh phần tử đầu tiên, nếu bằng nhau so sánh phần tử thứ hai, ...)", "Theo tổng các phần tử của mỗi vector", "Theo độ dài của mỗi vector", "Ngẫu nhiên"],
            ans: 0,
            explain: "Trong C++, `std::vector` đã định nghĩa sẵn phép so sánh `<` theo đúng chuẩn thứ tự từ điển! Chỉ cần gọi `sort(res.begin(), res.end())` là mọi nghiệm tự động xếp chuẩn thứ tự từ điển."
        },
        {
            q: "[Tổng hợp Ch1 - Phép toán bit] Cho số nguyên `mask = 5` (nhị phân `101`). Giá trị của biểu thức `(mask >> 2) & 1` bằng bao nhiêu?",
            options: ["1", "0", "2", "5"],
            ans: 0,
            explain: "Dịch phải `101` đi 2 bit được `001`, sau đó AND với `1` cho kết quả `1` (đây là cách lấy bit thứ 2 của số nguyên `mask` trong kỹ thuật bitmask)."
        },
        {
            q: "[Tổng hợp Ch5 - Tinh thần thi cử] Khi gặp một bài code khó trong phòng thi Toán Rời Rạc 1 PTIT mà chưa nghĩ ra thuật toán tối ưu, chiến thuật khôn ngoan nhất là gì?",
            options: ["Cài đặt ngay thuật toán Quay lui / Sinh vét cạn chuẩn xác để ăn trọn điểm các bộ test nhỏ và vừa (thường chiếm 70-80% số test)", "Bỏ trắng không nộp bài", "Cố nghĩ thuật toán tối ưu suốt 60 phút không viết dòng code nào", "In bừa số 0"],
            ans: 0,
            explain: "Trong đề thi TRR1 PTIT, hầu hết các bộ test đều có giới hạn N <= 10-20 vừa khít với Quay lui / Nhánh cận. Viết đúng code sạch sẽ, xử lý đủ trường hợp biên là nắm chắc điểm A+!"
        }
    ],
    problems: [
        {
            code: "TRR1_5001",
            title: "Các quả cầu",
            statement: "Có n quả cầu được đánh số từ 1 đến n (1 <= n <= 10). Quả cầu thứ i có màu được biểu diễn bởi một số nguyên dương c[i] (1 <= c[i] <= n). Hãy đếm số cách xếp tất cả n quả cầu này thành một hàng ngang sao cho KHÔNG có hai quả cầu nào cùng màu đứng cạnh nhau, đồng thời liệt kê các cách xếp thỏa mãn theo thứ tự từ điển (nếu không có cách nào thì chỉ in ra 0).",
            inputSpec: "Dòng đầu chứa số nguyên dương n (1 <= n <= 10).\nDòng thứ hai chứa n số nguyên dương c[1], c[2], ..., c[n] là màu của từng quả cầu.",
            outputSpec: "Dòng đầu ghi số lượng cách xếp thỏa mãn.\nCác dòng tiếp theo, mỗi dòng ghi một hoán vị chỉ số quả cầu x1, x2, ..., xn theo thứ tự từ điển tăng dần.",
            sampleIn: "4\n1 1 2 3",
            sampleOut: "12\n1 3 2 4\n1 3 4 2\n1 4 2 3\n1 4 3 2\n2 3 1 4\n2 3 4 1\n2 4 1 3\n2 4 3 1\n3 1 4 2\n3 2 4 1\n4 1 3 2\n4 2 3 1",
            analysis: [
                "<b>Bước 1 — Phân tích bài toán:</b> Các quả cầu được đánh số phân biệt từ <code>1</code> đến <code>n</code>, nên mỗi cách xếp hàng ngang chính là một <b>hoán vị <code>x[1..n]</code></b> của <code>{1, 2, ..., n}</code>.",
                "<b>Bước 2 — Điều kiện cắt nhánh quay lui cực kỳ gọn nhẹ:</b><br>• Khi đang chọn quả cầu <code>j</code> cho vị trí thứ <code>i</code> (<code>1 &le; i &le; n</code>):<br>  1) Quả cầu <code>j</code> chưa được xếp (<code>!used[j]</code>).<br>  2) Nếu <code>i &gt; 1</code>, màu của quả cầu <code>j</code> phải <b>khác</b> màu của quả cầu đứng ngay trước nó: <code>c[j] != c[x[i - 1]]</code>!<br>• Nhờ kiểm tra điều kiện màu ngay tại bước <code>i</code>, mọi tiền tố vi phạm bị cắt bỏ ngay lập tức!",
                "<b>Bước 3 — Lưu nghiệm vào <code>vector&lt;vector&lt;int&gt;&gt; ans</code>:</b> Vì đề yêu cầu in tổng số cách trước rồi mới in danh sách cách xếp, ta lưu từng mảng nghiệm vào <code>ans</code>, cuối cùng in <code>ans.size()</code> và duyệt in từng dòng."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, c[15], x[15];
bool used[15];
vector<vector<int>> ans; // Lưu tất cả các hoán vị thỏa mãn

void Try(int i) {
    for (int j = 1; j <= n; j++) {
        if (!used[j]) {
            // Điều kiện ràng buộc màu: nếu không phải vị trí đầu tiên (i > 1),
            // màu quả cầu j phải khác màu quả cầu đứng ngay trước nó x[i - 1]
            if (i == 1 || c[j] != c[x[i - 1]]) {
                x[i] = j;
                used[j] = true;
                
                if (i == n) {
                    // Lưu nghiệm hiện tại vào danh sách ans
                    vector<int> cur(x + 1, x + n + 1);
                    ans.push_back(cur);
                } else {
                    Try(i + 1);
                }
                
                used[j] = false; // Quay lui trả lại quả cầu j
            }
        }
    }
}

int main() {
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> c[i]; // Nhập màu của n quả cầu
    
    memset(used, false, sizeof(used));
    Try(1);
    
    cout << ans.size() << endl; // In số lượng cách xếp thỏa mãn (0 nếu vô nghiệm)
    for (auto &perm : ans) {
        for (int idx : perm) cout << idx << " ";
        cout << endl;
    }
    return 0;
}`,
            deepQuiz: [
                { q: "Trong câu lệnh `if (i == 1 || c[j] != c[x[i - 1]])`, tại sao bắt buộc phải có điều kiện `i == 1` đứng trước?", options: ["Để khi `i = 1`, chương trình không truy cập vào `x[0]` (vốn chưa có giá trị quả cầu nào)", "Vì quả cầu đầu tiên luôn có màu 1", "Để vòng lặp chạy nhanh hơn", "Không cần `i == 1` vẫn chạy đúng"], ans: 0, explain: "Toán tử `||` trong C++ có tính chất đoản mạch (short-circuit): khi `i == 1` đúng, vế sau `c[j] != c[x[0]]` sẽ không bị tính toán, tránh truy cập `x[0]`." },
                { q: "Nếu Input là `n = 4` và mảng màu `c = [1, 1, 1, 2]` (có 3 quả cầu màu 1 và chỉ 1 quả màu 2), chương trình in ra kết quả gì?", options: ["0 (vì không thể xếp 3 quả màu 1 mà không có 2 quả đứng cạnh nhau)", "4", "24", "6"], ans: 0, explain: "Theo nguyên lý Dirichlet, xếp 3 quả màu 1 vào 4 vị trí chắc chắn có ít nhất 2 quả đứng cạnh nhau => vô nghiệm, `ans.size()` bằng 0." },
                { q: "Dòng lệnh `vector<int> cur(x + 1, x + n + 1);` có tác dụng gì?", options: ["Tạo một vector `cur` sao chép nhanh toàn bộ `n` phần tử từ `x[1]` đến `x[n]`", "Xóa mảng `x` từ 1 đến n", "Sắp xếp mảng `x` từ 1 đến n", "Tạo một vector gồm `n + 1` số 0"], ans: 0, explain: "Đây là hàm khởi tạo (constructor) sao chép khoảng `[x + 1, x + n + 1)` của `std::vector` cực kỳ tiện lợi trong C++." },
                { q: "Các hoán vị được lưu trong `ans` có tự động sắp xếp theo thứ tự từ điển tăng dần không?", options: ["Có, vì vòng lặp `for (int j = 1; j <= n; j++)` duyệt chỉ số quả cầu tăng dần từ 1 đến n", "Không, phải gọi thêm `sort(ans.begin(), ans.end())`", "Chỉ đúng khi `n <= 5`", "Xếp theo thứ tự giảm dần"], ans: 0, explain: "Vì `j` luôn chạy tăng dần `1..n` ở mọi tầng đệ quy nên các nghiệm được đẩy vào `ans` đã theo đúng thứ tự từ điển tăng dần." },
                { q: "Nếu đề bài đổi yêu cầu: 'In ra màu sắc của hàng quả cầu thay vì chỉ số quả cầu', ta sửa dòng `cout << idx << ' ';` thành gì?", options: ["cout << c[idx] << ' ';", "cout << x[idx] << ' ';", "cout << i << ' ';", "Không in được"], ans: 0, explain: "`idx` là chỉ số của quả cầu, nên `c[idx]` chính là màu sắc của quả cầu đó (lưu ý nếu in màu thì cần khử trùng các dãy màu giống hệt nhau bằng `sort` + `unique`)." },
                { q: "Tại sao trong vòng lặp in kết quả `for (auto &perm : ans)`, ta dùng dấu tham chiếu `&` trước `perm`?", options: ["Để tránh sao chép lại từng vector con trong bộ nhớ, giúp in kết quả nhanh hơn", "Bắt buộc phải có dấu `&` mới biên dịch được", "Để xóa `perm` sau khi in", "Để đảo ngược `perm`"], ans: 0, explain: "Dùng `auto &perm` truy cập trực tiếp vào vector gốc bên trong `ans` mà không tốn công copy dữ liệu." },
                { q: "Nếu Input là `n = 4` và 4 quả cầu có 4 màu đôi một khác nhau `c = [1, 2, 3, 4]`, chương trình in ra bao nhiêu cách xếp?", options: ["24 (tức 4!)", "12", "4", "0"], ans: 0, explain: "Khi 4 quả cầu khác màu nhau hoàn toàn, mọi hoán vị trong 4! = 24 hoán vị đều không có 2 quả cùng màu kề nhau." },
                { q: "Khi `n = 10` và tất cả 10 quả cầu cùng một màu `c = [5, 5, ..., 5]`, chương trình mất bao nhiêu bước để kết luận `0`?", options: ["Chỉ mất đúng 10 bước ở tầng `i = 1` và bị chặn toàn bộ ở tầng `i = 2` (chạy trong 0.0001 giây!)", "Phải duyệt đủ 10! = 3.6 triệu bước", "Bị TLE", "Mất 100 bước"], ans: 0, explain: "Nhờ cắt nhánh ngay tại bước `i = 2` (`c[j] != c[x[1]]` luôn sai), cây tìm kiếm bị cắt cụt ngay từ tầng 2!" },
                { q: "Nếu mảng màu `c[i]` có giá trị lớn tới `10^9` (mã màu kiểu số lớn), đoạn code TRR1_5001 ở trên có cần sửa gì không?", options: ["Không cần sửa gì cả, vì ta chỉ so sánh bằng/khác `c[j] != c[x[i - 1]]` chứ không dùng `c[i]` làm chỉ số mảng", "Phải khai báo mảng `used[10^9]`", "Bị tràn mảng `c[15]`", "Phải dùng `long long` cho `x`"], ans: 0, explain: "Ta chỉ lưu mã màu vào mảng `c[1..10]` (kiểu `int` chứa tốt tới `2 × 10^9`) và so sánh hai giá trị màu với nhau nên chạy hoàn hảo." },
                { q: "Độ phức tạp thời gian tồi tệ nhất của TRR1_5001 là:", options: ["O(n * n!)", "O(n^2)", "O(2^n)", "O(n log n)"], ans: 0, explain: "Khi n quả cầu khác màu nhau hoàn toàn, chương trình sinh và lưu đủ n! hoán vị." }
            ]
        },
        {
            code: "TRR1_5005",
            title: "Chọn số 03",
            statement: "Cho một ma trận vuông A cấp n (1 <= n <= 10) gồm các số nguyên dương và một số nguyên dương K. Hãy tìm tất cả các cách chọn ra n phần tử của ma trận A sao cho: ở mỗi hàng chọn đúng 1 phần tử, ở mỗi cột chọn đúng 1 phần tử, và TỔNG của n phần tử được chọn bằng đúng K.",
            inputSpec: "Dòng đầu chứa hai số nguyên dương n và K (1 <= n <= 10, 1 <= K <= 10^6).\nn dòng tiếp theo, mỗi dòng chứa n số nguyên dương mô tả ma trận A[i][j].",
            outputSpec: "Dòng đầu ghi số lượng cách chọn tìm được.\nCác dòng tiếp theo, mỗi dòng ghi một hoán vị chỉ số cột x1, x2, ..., xn (trong đó x[i] là cột được chọn ở hàng i) theo thứ tự từ điển tăng dần.",
            sampleIn: "3 10\n2 4 3\n1 3 6\n4 2 4",
            sampleOut: "2\n1 3 2\n3 2 1",
            analysis: [
                "<b>Bước 1 — Nhận diện cấu trúc toán học:</b> Chọn mỗi hàng 1 phần tử, mỗi cột 1 phần tử trên ma trận vuông cấp <code>n</code> chính là tìm một <b>hoán vị <code>x[1..n]</code></b> của tập cột <code>{1, 2, ..., n}</code> sao cho tổng <code>A[1][x[1]] + A[2][x[2]] + ... + A[n][x[n]] == K</code>!",
                "<b>Bước 2 — Cắt nhánh theo tổng (Vì ma trận gồm số nguyên dương):</b><br>• Truyền tham số tổng tích lũy <code>sum</code> vào hàm quay lui <code>Try(int i, int sum)</code>.<br>• Khi thử chọn cột <code>j</code> ở hàng <code>i</code>, tính <code>sum_new = sum + A[i][j]</code>.<br>• Nếu <code>sum_new &gt; K</code> thì <b>cắt nhánh ngay lập tức</b> (không gọi đệ quy nữa vì các số phía sau đều dương nên tổng chỉ có thể tăng thêm chứ không giảm đi!).<br>• Khi <code>i == n</code>, kiểm tra <code>if (sum_new == K)</code> thì lưu nghiệm <code>x[1..n]</code> vào danh sách kết quả."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, K, A[15][15];
int x[15];
bool used[15]; // Đánh dấu cột j đã được chọn ở các hàng trên chưa
vector<vector<int>> ans;

void Try(int i, int sum) {
    for (int j = 1; j <= n; j++) {
        if (!used[j]) {
            int sum_new = sum + A[i][j];
            if (sum_new > K) continue; // Cắt nhánh sớm: tổng đã vượt K thì bỏ qua luôn!
            
            x[i] = j;
            used[j] = true;
            
            if (i == n) {
                if (sum_new == K) { // Đã chọn đủ n hàng và tổng bằng đúng K
                    ans.push_back(vector<int>(x + 1, x + n + 1));
                }
            } else {
                Try(i + 1, sum_new);
            }
            
            used[j] = false; // Quay lui trả lại cột j
        }
    }
}

int main() {
    cin >> n >> K;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            cin >> A[i][j];
        }
    }
    
    memset(used, false, sizeof(used));
    Try(1, 0); // Bắt đầu từ hàng 1 với tổng tích lũy bằng 0
    
    cout << ans.size() << endl;
    for (auto &v : ans) {
        for (int col : v) cout << col << " ";
        cout << endl;
    }
    return 0;
}`,
            deepQuiz: [
                { q: "Với Input mẫu `n = 3, K = 10` và ma trận `[[2, 4, 3], [1, 3, 6], [4, 2, 4]]`, cách chọn `1 3 2` tương ứng với việc chọn những số nào trên ma trận?", options: ["A[1][1] = 2, A[2][3] = 6, A[3][2] = 2 => Tổng = 2 + 6 + 2 = 10", "A[1][1] = 2, A[2][2] = 3, A[3][3] = 4 => Tổng = 9", "A[1][3] = 3, A[2][2] = 3, A[3][1] = 4 => Tổng = 10", "A[1][2] = 4, A[2][1] = 1, A[3][3] = 4 => Tổng = 9"], ans: 0, explain: "`x = [1, 3, 2]` nghĩa là hàng 1 lấy cột 1 (2), hàng 2 lấy cột 3 (6), hàng 3 lấy cột 2 (2), tổng bằng 10." },
                { q: "Lệnh `if (sum_new > K) continue;` trong vòng lặp `for` có tác dụng gì?", options: ["Bỏ qua cột `j` hiện tại vì tổng đã vượt quá `K` rồi, chuyển sang thử cột `j + 1` tiếp theo", "Thoát khỏi toàn bộ hàm `Try`", "Kết thúc chương trình", "Đặt lại `sum_new = K`"], ans: 0, explain: "`continue` chỉ bỏ qua lượt lặp `j` hiện tại mà không làm ảnh hưởng tới trạng thái `used[j]` (vì ta đặt `continue` trước khi gán `used[j] = true`!)." },
                { q: "Nếu ma trận đầu vào có thể chứa SỐ ÂM (ví dụ `A[i][j] = -5`), câu lệnh `if (sum_new > K) continue;` có còn hợp lệ không?", options: ["Không hợp lệ! Vì khi có số âm, tổng hiện tại dù lớn hơn K vẫn có thể cộng thêm số âm ở hàng dưới để giảm về đúng bằng K", "Vẫn hợp lệ hoàn toàn", "Chỉ hợp lệ khi K > 0", "Bị lỗi biên dịch"], ans: 0, explain: "Rất quan trọng! Cắt nhánh `sum_new > K` chỉ đúng khi tất cả các phần tử phía sau đều không âm (`>= 0`)." },
                { q: "Có thể giải bài TRR1_5005 bằng `next_permutation` thay cho quay lui được không?", options: ["Được! Vì `n <= 10`, ta khởi tạo mảng `x[i] = i` rồi dùng `do ... while (next_permutation(x + 1, x + n + 1))` và tính tổng từng hoán vị", "Không thể dùng `next_permutation`", "Bị TLE với `n = 10`", "Sai thứ tự từ điển"], ans: 0, explain: "Với `n <= 10`, `10! = 3.6 × 10^6` hoán vị, dùng `next_permutation` viết chỉ mất 10 dòng code và chạy dưới 0.1 giây!" },
                { q: "Nếu không có cách chọn nào cho tổng bằng `K`, chương trình trên sẽ in ra kết quả gì?", options: ["In ra duy nhất số `0`", "Không in gì cả", "In ra `-1`", "Bị lỗi runtime"], ans: 0, explain: "Khi không tìm được nghiệm nào, vector `ans` rỗng nên `ans.size()` bằng `0`, chương trình in `0` và vòng lặp in nghiệm không chạy." },
                { q: "Tại sao trong `if (i == n)` ta lại phải kiểm tra thêm `if (sum_new == K)` dù ở trên đã chặn `if (sum_new > K) continue;`?", options: ["Vì `sum_new` có thể NHỎ HƠN `K` (`sum_new < K`), những trường hợp thiếu tổng này cũng phải loại bỏ", "Không cần kiểm tra `sum_new == K`", "Để tránh tràn số", "Để sắp xếp kết quả"], ans: 0, explain: "Chặn trên chỉ loại bỏ `sum_new > K`, còn ở nút lá `i == n` ta phải đối chiếu chính xác `sum_new == K`." },
                { q: "Nếu đề bài cho ma trận không vuông kích thước `M` hàng × `N` cột với `M <= N <= 10` (mỗi hàng 1 phần tử, mỗi cột tối đa 1 phần tử), ta chỉ cần sửa 1 chỗ nào trong code?", options: ["Đổi vòng lặp `for (int j = 1; j <= N; j++)` và điều kiện dừng `if (i == M)`", "Không giải được khi `M != N`", "Thêm `N - M` hàng toàn số 0", "Cả hai cách A và C đều đúng"], ans: 0, explain: "Khi `M < N`, `j` duyệt qua `N` cột còn đệ quy dừng ở hàng thứ `M` là chuẩn xác!" },
                { q: "Khai báo `int A[15][15];` với giới hạn đề bài `n <= 10` có ý nghĩa gì?", options: ["Tránh lỗi truy cập ngoài mảng khi đánh chỉ số từ 1 đến 10", "Bắt buộc n phải bằng 15", "Tiết kiệm bộ nhớ", "Để chứa số âm"], ans: 0, explain: "Luôn khai báo mảng dư ra 5-10 phần tử so với giới hạn đề bài." },
                { q: "Nếu `K` lên tới `10^12` và các phần tử `A[i][j]` lên tới `10^11`, kiểu dữ liệu của `K, A, sum, sum_new` phải dùng kiểu gì?", options: ["long long", "int", "double", "float"], ans: 0, explain: "Dùng `long long` để lưu trữ an toàn tới `9 × 10^18`." },
                { q: "Độ phức tạp thời gian tồi tệ nhất của thuật toán TRR1_5005 là:", options: ["O(n * n!)", "O(n^2)", "O(2^n)", "O(n^3)"], ans: 0, explain: "Trong trường hợp xấu nhất không cắt được nhánh nào, thuật toán duyệt qua n! hoán vị." }
            ]
        },
        {
            code: "TRR1_5021",
            title: "Chọn cặp số 08",
            statement: "Cho dãy gồm n số nguyên dương phân biệt a[1], a[2], ..., a[n] (2 <= n <= 20) và một số nguyên dương K. Hãy liệt kê theo thứ tự từ điển tất cả các cặp chỉ số (i, j) với 1 <= i < j <= n thỏa mãn tổng hai phần tử tương ứng chia hết cho K: (a[i] + a[j]) % K == 0.",
            inputSpec: "Dòng đầu chứa hai số nguyên dương n và K (2 <= n <= 20, 1 <= K <= 10^6).\nDòng thứ hai chứa n số nguyên dương a[1], a[2], ..., a[n].",
            outputSpec: "Dòng đầu ghi số lượng cặp chỉ số (i, j) thỏa mãn.\nCác dòng tiếp theo, mỗi dòng ghi một cặp chỉ số i và j theo thứ tự từ điển tăng dần.",
            sampleIn: "5 4\n1 2 3 5 7",
            sampleOut: "4\n1 3\n1 5\n3 4\n4 5",
            analysis: [
                "<b>Bước 1 — Phân tích bản chất tổ hợp chập 2 của n:</b> Việc chọn một cặp phần tử <code>(a[i], a[j])</code> với <code>1 &le; i &lt; j &le; n</code> chính là liệt kê tổ hợp chập <code>k = 2</code> của <code>n</code> phần tử!",
                "<b>Bước 2 — Cài đặt cực gọn bằng 2 vòng lặp lồng nhau:</b><br>• Cho <code>i</code> chạy từ <code>1</code> đến <code>n - 1</code>.<br>• Cho <code>j</code> chạy từ <code>i + 1</code> đến <code>n</code>.<br>• Thứ tự duyệt này tự động đảm bảo <code>1 &le; i &lt; j &le; n</code> và tuân thủ <b>tuyệt đối thứ tự từ điển tăng dần</b>!<br>• Kiểm tra điều kiện <code>(a[i] + a[j]) % K == 0</code>, nếu đúng thì lưu cặp <code>{i, j}</code> vào <code>vector&lt;pair&lt;int, int&gt;&gt; ans</code>."
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long K;
    cin >> n >> K;
    
    long long a[25];
    for (int i = 1; i <= n; i++) cin >> a[i];
    
    // Dùng vector lưu danh sách các cặp chỉ số (i, j) thỏa mãn
    vector<pair<int, int>> ans;
    
    // Duyệt tất cả tổ hợp chập 2 theo thứ tự từ điển tăng dần
    for (int i = 1; i <= n - 1; i++) {
        for (int j = i + 1; j <= n; j++) {
            // Kiểm tra tổng hai phần tử có chia hết cho K hay không
            if ((a[i] + a[j]) % K == 0) {
                ans.push_back({i, j}); // Thêm cặp (i, j) vào danh sách kết quả
            }
        }
    }
    
    cout << ans.size() << endl; // In tổng số cặp tìm được
    for (auto p : ans) {
        cout << p.first << " " << p.second << endl; // p.first là i, p.second là j
    }
    
    return 0;
}`,
            deepQuiz: [
                { q: "Trong C++, kiểu dữ liệu `pair<int, int>` lưu trữ gì và cách truy cập hai thành phần của biến `p` là gì?", options: ["Lưu một cặp gồm 2 số nguyên; truy cập qua `p.first` (số thứ nhất) và `p.second` (số thứ hai)", "Lưu một mảng 2 phần tử; truy cập qua `p[0]` và `p[1]`", "Lưu một phân số; tự động rút gọn", "Chỉ dùng được trong thuật toán đồ thị"], ans: 0, explain: "`std::pair` là cấu trúc cặp đôi chuẩn của C++, cực kỳ tiện lợi khi cần lưu tọa độ `(x, y)` hoặc cặp chỉ số `(i, j)`." },
                { q: "Với Input mẫu `n = 5, K = 4` và dãy `a = [1, 2, 3, 5, 7]`, tại sao cặp `(1, 3)` và `(1, 5)` được chọn?", options: ["Vì a[1] + a[3] = 1 + 3 = 4 chia hết cho 4, và a[1] + a[5] = 1 + 7 = 8 chia hết cho 4", "Vì 1 + 3 = 4 bằng K", "Vì chỉ số 1 và 3 đều lẻ", "Vì 1 và 3 nguyên tố cùng nhau"], ans: 0, explain: "4 % 4 == 0 và 8 % 4 == 0 nên cả hai cặp chỉ số này đều thỏa mãn." },
                { q: "Tại sao trong điều kiện `if ((a[i] + a[j]) % K == 0)`, cặp ngoặc đơn bao quanh `(a[i] + a[j])` lại BẮT BUỘC phải có?", options: ["Vì toán tử chia lấy dư `%` có độ ưu tiên cao hơn phép cộng `+`; nếu thiếu ngoặc sẽ thành `a[i] + (a[j] % K)` gây sai hoàn toàn!", "Không cần dấu ngoặc vẫn tính tổng trước", "Báo lỗi biên dịch nếu thiếu ngoặc", "Để ép kiểu sang `long long`"], ans: 0, explain: "Lỗi ưu tiên toán tử kinh điển! Trong C++, `*`, `/`, `%` luôn được tính trước `+`, `-`." },
                { q: "Nếu đề bài yêu cầu đếm cặp phần tử có tổng BẰNG ĐÚNG K (thay vì chia hết cho K), ta chỉ cần sửa điều kiện trong `if` thành gì?", options: ["if (a[i] + a[j] == K)", "if (a[i] + a[j] <= K)", "if (a[i] * a[j] == K)", "if ((a[i] + a[j]) / K == 0)"], ans: 0, explain: "Đúng vậy! Thay phép chia dư `% K == 0` bằng so sánh bằng `== K`." },
                { q: "Nếu đề bài cho các phần tử `a[i]` có thể nhận giá trị ÂM (ví dụ `a[1] = -5, a[2] = 1, K = 4`), phép toán `(-5 + 1) % 4` trong C++ cho kết quả bằng bao nhiêu?", options: ["0 (vì -4 chia hết cho 4 nên vẫn bằng 0, nhưng nếu dư khác 0 thì phép `%` số âm trong C++ trả về số dư âm!)", "4", "-1", "Lỗi chia cho 0"], ans: 0, explain: "Khi chia hết thì phép `%` với số âm vẫn trả về `0`. Còn nếu muốn lấy số dư dương chuẩn toán học với số âm thì viết `((x % K) + K) % K`." },
                { q: "Lệnh `ans.push_back({i, j});` sử dụng cặp ngoặc nhọn `{i, j}` có ý nghĩa gì?", options: ["Tạo nhanh một đối tượng `pair<int, int>` từ hai giá trị `i` và `j` (cú pháp C++11 trở lên)", "Tạo một tập hợp `set`", "Tạo một mảng 2 chiều", "Báo lỗi cú pháp trong C++"], ans: 0, explain: "Ngoài `make_pair(i, j)`, C++ hiện đại cho phép viết gọn `{i, j}` để khởi tạo `pair`." },
                { q: "Nếu `n = 1000` (lớn hơn 20), thuật toán 2 vòng lặp lồng nhau `O(n^2)` ở trên có chạy qua giới hạn 1 giây của PTIT không?", options: ["Có, nhưng nhớ phải tăng kích thước khai báo mảng `a[1005]` lên theo giới hạn `n`", "Không, bị TLE", "Bị tràn mảng `a[25]` nếu giữ nguyên", "Cả A và C đều đúng"], ans: 0, explain: "Về thời gian `O(1000^2)` chạy cực nhanh, nhưng nhớ phải tăng kích thước khai báo mảng `a[1005]` lên theo giới hạn `n`!" },
                { q: "Nếu đề bài yêu cầu chọn BỘ BA CHỈ SỐ `(i, j, k)` với `1 <= i < j < k <= n` có tổng chia hết cho `K`, ta mở rộng code trên bằng cách nào?", options: ["Dùng 3 vòng lặp lồng nhau: `i` từ `1..n-2`, `j` từ `i+1..n-1`, `k` từ `j+1..n`", "Dùng 1 vòng lặp duy nhất", "Không thể dùng vòng lặp lồng nhau", "Dùng `prev_permutation`"], ans: 0, explain: "Với `n <= 20`, 3 vòng lặp lồng nhau chỉ mất `C(20, 3) = 1140` bước — chạy trong nháy mắt!" },
                { q: "Nếu không tìm thấy cặp số nào thỏa mãn, chương trình trên sẽ in ra những gì?", options: ["In ra duy nhất số `0`", "In ra `-1`", "Không in gì cả", "In ra `0 0`"], ans: 0, explain: "`ans.size()` bằng 0 nên chương trình in `0` và kết thúc." },
                { q: "Độ phức tạp thời gian của đoạn code TRR1_5021 là:", options: ["O(n^2)", "O(n)", "O(2^n)", "O(n!)"], ans: 0, explain: "Hai vòng lặp lồng nhau chạy `n * (n - 1) / 2` lần => O(n^2)." }
            ]
        },
        {
            code: "TRR1_5022",
            title: "Chọn xâu nhị phân 08",
            statement: "Cho số nguyên dương n (2 <= n <= 20) và số nguyên không âm K (0 <= K <= n). Hãy đếm số lượng và liệt kê theo thứ tự từ điển tất cả các xâu nhị phân độ dài n thỏa mãn đồng thời hai điều kiện sau:\n1) Xâu đó là xâu đối xứng (Palindrome).\n2) Tổng số bit 1 trong xâu bằng đúng K.",
            inputSpec: "Một dòng duy nhất chứa hai số nguyên n và K (2 <= n <= 20, 0 <= K <= n).",
            outputSpec: "Dòng đầu ghi số lượng xâu nhị phân thỏa mãn.\nCác dòng tiếp theo, mỗi dòng ghi một xâu nhị phân theo thứ tự từ điển tăng dần.",
            sampleIn: "5 3",
            sampleOut: "2\n01110\n10101",
            analysis: [
                "<b>Bước 1 — Tư duy kết hợp:</b> Bài toán yêu cầu xâu độ dài <code>n</code> vừa <b>đối xứng</b>, vừa có <b>đúng K bit 1</b>.<br>• Chỉ cần quay lui xây dựng nửa đầu xâu từ vị trí <code>1</code> đến <code>mid = (n + 1) / 2</code>. Mỗi bit <code>x[i]</code> đặt ở nửa đầu sẽ tự động nhân bản sang vị trí đối xứng <code>x[n + 1 - i] = x[i]</code> ở nửa sau!<br>• Nếu <code>i &lt; n + 1 - i</code> thì cặp bit đối xứng đóng góp <code>2</code> bit 1 (nếu đặt bit 1); còn nếu <code>i == n + 1 - i</code> (bit chính giữa khi <code>n</code> lẻ) thì đóng góp <code>1</code> bit 1.",
                "<b>Bước 2 — Cài đặt Quay lui nửa đầu xâu:</b> Chạy nhanh gấp 1000 lần vì chỉ duyệt tối đa <code>2<sup>10</sup> = 1024</code> nhánh ngay cả khi <code>n = 20</code>!"
            ],
            cppCode: `#include <bits/stdc++.h>
using namespace std;

int n, K, mid;
int x[25];
vector<string> ans;

// Quay lui xây dựng nửa đầu xâu từ vị trí i = 1 đến mid = (n + 1) / 2
// cnt1: tổng số bit 1 đã tạo ra trên CẢ HAI NỬA đối xứng
void Try(int i, int cnt1) {
    // Tính trọng số đóng góp bit 1 của vị trí i và vị trí đối xứng (n + 1 - i)
    // Nếu i == n + 1 - i (bit chính giữa khi n lẻ) -> đóng góp 1 bit 1
    // Ngược lại -> đóng góp 2 bit 1 (một ở đầu, một ở cuối)
    int weight = (i == n + 1 - i) ? 1 : 2;
    
    // Thử đặt bit 0 trước (để đảm bảo thứ tự từ điển tăng dần)
    x[i] = x[n + 1 - i] = 0;
    if (i == mid) {
        if (cnt1 == K) {
            string s = "";
            for (int j = 1; j <= n; j++) s += char('0' + x[j]);
            ans.push_back(s);
        }
    } else {
        Try(i + 1, cnt1);
    }
    
    // Thử đặt bit 1 nếu tổng số bit 1 sau khi cộng thêm weight không vượt quá K
    if (cnt1 + weight <= K) {
        x[i] = x[n + 1 - i] = 1;
        if (i == mid) {
            if (cnt1 + weight == K) {
                string s = "";
                for (int j = 1; j <= n; j++) s += char('0' + x[j]);
                ans.push_back(s);
            }
        } else {
            Try(i + 1, cnt1 + weight);
        }
    }
}

int main() {
    cin >> n >> K;
    mid = (n + 1) / 2; // Vị trí kết thúc của nửa đầu xâu
    Try(1, 0);
    
    cout << ans.size() << endl;
    for (string s : ans) {
        cout << s << endl;
    }
    return 0;
}`,
            deepQuiz: [
                { q: "Trong bài TRR1_5022, khi `n` là số CHẴN (ví dụ `n = 6`) và `K` là số LẺ (ví dụ `K = 3`), có tồn tại xâu nhị phân đối xứng nào có đúng `K` bit 1 không?", options: ["Không bao giờ tồn tại (output luôn là 0), vì khi n chẵn mọi bit đều đi thành từng cặp đối xứng nên tổng số bit 1 luôn là số chẵn!", "Luôn tồn tại ít nhất 1 xâu", "Tồn tại C(6, 3) = 20 xâu", "Tồn tại 8 xâu"], ans: 0, explain: "Khi `n` chẵn, mọi vị trí `i` đều khác `n + 1 - i` nên `weight` luôn bằng 2. Do đó tổng số bit 1 của xâu đối xứng độ dài chẵn luôn là số chẵn!" },
                { q: "Ý nghĩa của biểu thức `int weight = (i == n + 1 - i) ? 1 : 2;` là gì?", options: ["Nếu vị trí `i` nằm đúng chính giữa của xâu độ dài lẻ (`i == n + 1 - i`) thì đặt bit 1 chỉ tăng tổng bit 1 lên 1; ngược lại đặt bit 1 ở `i` kéo theo bit đối xứng `n + 1 - i` cũng bằng 1 nên tăng lên 2", "Tính độ dài của xâu", "Kiểm tra `i` chẵn hay lẻ", "Đếm số lượng xâu"], ans: 0, explain: "Ví dụ `n = 5`: ở `i = 1`, `n + 1 - 1 = 5 != 1` => `weight = 2`; ở `i = 2`, `n + 1 - 2 = 4 != 2` => `weight = 2`; ở `i = 3`, `n + 1 - 3 = 3 == 3` => `weight = 1`." },
                { q: "Tại sao việc quay lui chỉ đến `mid = (n + 1) / 2` vẫn đảm bảo các xâu sinh ra có thứ tự từ điển TĂNG DẦN?", options: ["Vì nửa đầu của xâu quyết định thứ tự từ điển trước nửa sau; nửa đầu tăng dần thì cả xâu đối xứng cũng tăng dần theo thứ tự từ điển", "Vì hàm `Try` tự sắp xếp chuỗi", "Chỉ tăng dần khi `n` chẵn", "Phải gọi `sort(ans.begin(), ans.end())` mới tăng dần"], ans: 0, explain: "So sánh từ điển xét các ký tự từ trái sang phải (tức nửa đầu trước), nên nửa đầu tăng dần sẽ kéo theo toàn bộ xâu tăng dần." },
                { q: "Lệnh `s += char('0' + x[j]);` trong code mẫu chuyển đổi số nguyên `x[j]` (0 hoặc 1) thành ký tự như thế nào?", options: ["Cộng mã ASCII của ký tự `'0'` (48) với 0 hoặc 1 rồi ép kiểu sang `char` để được `'0'` hoặc `'1'`", "Cộng chuỗi '0' với số `x[j]`", "Nhân `'0'` với `x[j]`", "Báo lỗi biên dịch"], ans: 0, explain: "Trong bảng mã ASCII, `'0'` có mã 48, `'1'` có mã 49. Do đó `char('0' + 1)` cho ra ký tự `'1'`." },
                { q: "Với Input `n = 6, K = 4`, có tất cả bao nhiêu xâu nhị phân đối xứng độ dài 6 chứa đúng 4 bit 1?", options: ["3 xâu (011110, 101101, 110011)", "15 xâu", "6 xâu", "0 xâu"], ans: 0, explain: "Nửa đầu độ dài 3 cần có 4 / 2 = 2 bit 1. Có C(3, 2) = 3 cách chọn nửa đầu (`011`, `101`, `110`), đối xứng lại thành `011110`, `101101`, `110011`." },
                { q: "Nếu đề bài cho `n = 20`, vòng lặp quay lui ở code TRR1_5022 sẽ chạy tối đa bao nhiêu nhánh?", options: ["Tối đa 2^10 = 1,024 nhánh (siêu nhanh!)", "2^20 = 1,048,576 nhánh", "20! nhánh", "400 nhánh"], ans: 0, explain: "Nhờ chỉ quay lui trên `mid = (20 + 1) / 2 = 10` vị trí đầu tiên, số nhánh giảm từ `2^20` xuống còn `2^10 = 1024`!" },
                { q: "Nếu Input là `n = 5, K = 0`, chương trình in ra kết quả gì?", options: ["Dòng đầu in `1`, dòng hai in `00000`", "Dòng đầu in `0`", "Dòng đầu in `1`, dòng hai in `11111`", "Bị lỗi chia cho 0"], ans: 0, explain: "Xâu `00000` vừa đối xứng vừa có 0 bit 1 nên có 1 nghiệm duy nhất." },
                { q: "Nếu Input là `n = 4, K = 1`, chương trình in ra kết quả gì?", options: ["0", "4", "2", "1"], ans: 0, explain: "`n = 4` chẵn nhưng `K = 1` lẻ nên không tồn tại xâu đối xứng nào có 1 bit 1 => in ra `0`." },
                { q: "Có thể thêm cắt nhánh cho nhánh đặt bit 0 (`x[i] = x[n + 1 - i] = 0`) giống bài TRR1_3027 để nhanh hơn nữa không?", options: ["Có! Chỉ đặt bit 0 nếu tổng trọng số tối đa còn lại từ `i + 1` đến `mid` đủ bù cho `K - cnt1` bit 1 còn thiếu", "Không thể cắt nhánh cho bit 0", "Bit 0 không ảnh hưởng tới `cnt1`", "Bắt buộc phải cắt nhánh bit 0 mới chạy đúng"], ans: 0, explain: "Với `mid <= 10` (tối đa 1024 nhánh), chạy trực tiếp đã mất chưa tới 0.0001 giây nên code trên vừa ngắn gọn dễ hiểu vừa đạt tốc độ tối đa." },
                { q: "Độ phức tạp không gian của đoạn code TRR1_5022 là:", options: ["O(n * 2^(n/2)) (để lưu danh sách nghiệm vào vector `ans`)", "O(n!)", "O(n^3)", "O(1)"], ans: 0, explain: "Có tối đa `2^((n+1)/2)` xâu đối xứng, mỗi xâu dài `n` ký tự." }
            ]
        }
    ]
};
