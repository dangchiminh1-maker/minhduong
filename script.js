
const products = [
    { "id": 1, "name": "Bình hoa men rạn cổ điển", "price": 250000, "rating": 4.7, "stock": 15, "category": "Bình hoa", "desc": "Bình hoa men rạn thủ công.", "image": "images/sp1.jpg" },
    { "id": 2, "name": "Bình men trống đồng", "price": 320000, "rating": 4.8, "stock": 10, "category": "Bình hoa", "desc": "Phong cách văn hóa Việt.", "image": "images/sp2.jpg" },
    {
        "id": 3,
        "name": "Tách trà men xanh ngọc",
        "price": 90000,
        "rating": 4.6,
        "stock": 22,
        "category": "Tách & Ly",
        "desc": "Tách trà nhỏ nhắn với nước men xanh ngọc nhẹ nhàng.",
        "image": "images/sp3.jpg"
    },
    {
        "id": 4,
        "name": "Ly gốm men nâu đất",
        "price": 110000,
        "rating": 4.5,
        "stock": 18,
        "category": "Tách & Ly",
        "desc": "Ly thủ công phong cách mộc mạc, bền bỉ.",
        "image": "images/sp4.jpg"
    },
    {
        "id": 5,
        "name": "Chậu cây mini hình tròn",
        "price": 80000,
        "rating": 4.7,
        "stock": 25,
        "category": "Chậu",
        "desc": "Chậu gốm nhỏ thích hợp cho sen đá và xương rồng.",
        "image": "images/sp5.jpg"
    },
    {
        "id": 6,
        "name": "Chậu gốm nghệ thuật họa tiết trừu tượng",
        "price": 150000,
        "rating": 4.9,
        "stock": 12,
        "category": "Chậu",
        "desc": "Chậu vẽ tay 100% với phong cách độc bản.",
        "image": "images/sp6.jpg"
    },
    {
        "id": 7,
        "name": "Đĩa gốm tráng men xanh biển",
        "price": 130000,
        "rating": 4.6,
        "stock": 20,
        "category": "Đĩa",
        "desc": "Đĩa gốm đẹp dùng để bày bánh, trái cây.",
        "image": "images/sp7.jpg"
    },
    {
        "id": 8,
        "name": "Đĩa sâu lòng men trắng",
        "price": 150000,
        "rating": 4.5,
        "stock": 19,
        "category": "Đĩa",
        "desc": "Đĩa sâu lòng đa dụng phù hợp cho món nước.",
        "image": "images/sp8.jpg"
    },
    {
        "id": 9,
        "name": "Tượng mèo tài lộc gốm",
        "price": 180000,
        "rating": 4.8,
        "stock": 14,
        "category": "Tượng trang trí",
        "desc": "Tượng mèo thủ công mang ý nghĩa may mắn.",
        "image": "images/sp9.jpg"
    },
    {
        "id": 10,
        "name": "Tượng cô gái múa",
        "price": 260000,
        "rating": 4.9,
        "stock": 9,
        "category": "Tượng trang trí",
        "desc": "Tượng nghệ thuật mô phỏng cô gái duyên dáng.",
        "image": "images/sp10.jpg"
    },

    <!-- 40 sản phẩm còn lại có cấu trúc tương tự -->

    {
        "id": 11,
        "name": "Bình hoa loe men hỏa biến",
        "price": 290000,
        "rating": 4.8,
        "stock": 16,
        "category": "Bình hoa",
        "desc": "Men hỏa biến tạo ra màu sắc độc nhất trên mỗi sản phẩm.",
        "image": "images/sp11.jpg"
    },
    {
        "id": 12,
        "name": "Bình trụ men tro cổ",
        "price": 310000,
        "rating": 4.7,
        "stock": 13,
        "category": "Bình hoa",
        "desc": "Bình gốm đốt củi với nước men tro cổ truyền.",
        "image": "images/sp12.jpg"
    },
    {
        "id": 13,
        "name": "Ly uống nước men lam",
        "price": 120000,
        "rating": 4.5,
        "stock": 30,
        "category": "Tách & Ly",
        "desc": "Ly men lam họa tiết hoa truyền thống.",
        "image": "images/sp13.jpg"
    },
    {
        "id": 14,
        "name": "Cốc cà phê dáng bầu",
        "price": 105000,
        "rating": 4.6,
        "stock": 28,
        "category": "Tách & Ly",
        "desc": "Cốc handmade tạo cảm giác ấm áp khi cầm.",
        "image": "images/sp14.jpg"
    },
    {
        "id": 15,
        "name": "Chậu cây tròn thấp",
        "price": 90000,
        "rating": 4.4,
        "stock": 27,
        "category": "Chậu",
        "desc": "Thiết kế đơn giản phù hợp trang trí bàn làm việc.",
        "image": "images/sp15.jpg"
    },
    {
        "id": 16,
        "name": "Chậu hình vuông men mịn",
        "price": 140000,
        "rating": 4.5,
        "stock": 24,
        "category": "Chậu",
        "desc": "Chậu vuông hiện đại, phù hợp decor tối giản.",
        "image": "images/sp16.jpg"
    },
    {
        "id": 17,
        "name": "Đĩa tròn lớn men xanh cổ",
        "price": 170000,
        "rating": 4.7,
        "stock": 21,
        "category": "Đĩa",
        "desc": "Đĩa lớn phù hợp bày biện món chính.",
        "image": "images/sp17.jpg"
    },
    {
        "id": 18,
        "name": "Đĩa vuông men đá",
        "price": 160000,
        "rating": 4.6,
        "stock": 18,
        "category": "Đĩa",
        "desc": "Đĩa vuông tạo điểm nhấn hiện đại.",
        "image": "images/sp18.jpg"
    },
    {
        "id": 19,
        "name": "Tượng voi may mắn",
        "price": 200000,
        "rating": 4.8,
        "stock": 15,
        "category": "Tượng trang trí",
        "desc": "Biểu tượng may mắn cho gia đình.",
        "image": "images/sp19.jpg"
    },
    {
        "id": 20,
        "name": "Tượng chim hạc",
        "price": 280000,
        "rating": 4.9,
        "stock": 11,
        "category": "Tượng trang trí",
        "desc": "Hạc tượng trưng cho trường thọ và bình an.",
        "image": "images/sp20.jpg"
    },
{
        "id": 21, "name": "Bình nhỏ men trắng", "price": 120000, "rating": 4.5, "stock": 20, "category": "Bình hoa", "desc": "Bình nhỏ gọn trang trí bàn.", "image": "images/sp21.jpg" },
    {
        "id": 22, "name": "Bình loe men nâu", "price": 150000, "rating": 4.7, "stock": 15, "category": "Bình hoa", "desc": "Nước men nâu ấm áp, mộc mạc.", "image": "images/sp22.jpg" },

    {
        "id": 23, "name": "Ly men xám tối giản", "price": 95000, "rating": 4.4, "stock": 25, "category": "Tách & Ly", "desc": "Phong cách Nordic tối giản.", "image": "images/sp23.jpg" },
    {
        "id": 24, "name": "Cốc men vàng nghệ", "price": 115000, "rating": 4.5, "stock": 18, "category": "Tách & Ly", "desc": "Màu vàng nghệ lạ mắt.", "image": "images/sp24.jpg" },

    {
        "id": 25, "name": "Chậu miệng vát men chảy", "price": 160000, "rating": 4.8, "stock": 14, "category": "Chậu", "desc": "Men chảy tạo vân độc đáo.", "image": "images/sp25.jpg" },
    {
        "id": 26, "name": "Chậu tròn men đen nhám", "price": 130000, "rating": 4.6, "stock": 17, "category": "Chậu", "desc": "Phong cách sang trọng, hiện đại.", "image": "images/sp26.jpg" },

    {
        "id": 27, "name": "Đĩa bầu dục men trắng", "price": 140000, "rating": 4.5, "stock": 20, "category": "Đĩa", "desc": "Thiết kế sang trọng.", "image": "images/sp27.jpg" },
    {
        "id": 28, "name": "Đĩa vẽ tay thủ công", "price": 180000, "rating": 4.8, "stock": 16, "category": "Đĩa", "desc": "Họa tiết độc bản.", "image": "images/sp28.jpg" },

    {
        "id": 29, "name": "Tượng cá chép", "price": 210000, "rating": 4.7, "stock": 12, "category": "Tượng trang trí", "desc": "Cá chép hóa rồng biểu tượng thành công.", "image": "images/sp29.jpg" },
    {
        "id": 30, "name": "Tượng mèo đen mini", "price": 140000, "rating": 4.6, "stock": 18, "category": "Tượng trang trí", "desc": "Phong cách Nhật Bản.", "image": "images/sp30.jpg" },

    {
        "id": 31, "name": "Bình gốm men ombre", "price": 170000, "rating": 4.7, "stock": 15, "category": "Bình hoa", "desc": "Chuyển màu tự nhiên đẹp mắt.", "image": "images/sp31.jpg" },
    {
        "id": 32, "name": "Bình mini tráng men", "price": 100000, "rating": 4.4, "stock": 22, "category": "Bình hoa", "desc": "Phù hợp decor kệ gỗ.", "image": "images/sp32.jpg" },

    {
        "id": 33, "name": "Ly uống trà dáng vintage", "price": 90000, "rating": 4.5, "stock": 27, "category": "Tách & Ly", "desc": "Thiết kế cổ điển.", "image": "images/sp33.jpg" },
    {
        "id": 34, "name": "Tách đôi men họa tiết cổ", "price": 160000, "rating": 4.8, "stock": 14, "category": "Tách & Ly", "desc": "Cặp tách tuyệt đẹp cho bàn trà.", "image": "images/sp34.jpg" },

    {
        "id": 35, "name": "Chậu bonsai men đá", "price": 190000, "rating": 4.7, "stock": 10, "category": "Chậu", "desc": "Chất liệu bền chắc, sang trọng.", "image": "images/sp35.jpg" },
    {
        "id": 36, "name": "Chậu nhỏ để bàn men xanh", "price": 85000, "rating": 4.4, "stock": 30, "category": "Chậu", "desc": "Phù hợp cây để bàn.", "image": "images/sp36.jpg" },

    {
        "id": 37, "name": "Đĩa bánh nhỏ men xanh", "price": 90000, "rating": 4.5, "stock": 22, "category": "Đĩa", "desc": "Đĩa nhỏ xinh xắn.", "image": "images/sp37.jpg" },
    {
        "id": 38, "name": "Đĩa lót ly gốm thủ công", "price": 60000, "rating": 4.6, "stock": 40, "category": "Đĩa", "desc": "Đường vân tự nhiên.", "image": "images/sp38.jpg" },

    {
        "id": 39, "name": "Tượng bé thiền", "price": 160000, "rating": 4.8, "stock": 15, "category": "Tượng trang trí", "desc": "Biểu tượng bình an.", "image": "images/sp39.jpg" },
    {
        "id": 40, "name": "Tượng mèo thần tài đỏ", "price": 230000, "rating": 4.9, "stock": 12, "category": "Tượng trang trí", "desc": "Thu hút tài lộc.", "image": "images/sp40.jpg" },

    {
        "id": 41, "name": "Bình cắm hoa dáng giọt nước", "price": 200000, "rating": 4.5, "stock": 14, "category": "Bình hoa", "desc": "Dáng uốn mềm mại.", "image": "images/sp41.jpg" },
    {
        "id": 42, "name": "Bình dáng hồ lô may mắn", "price": 220000, "rating": 4.7, "stock": 13, "category": "Bình hoa", "desc": "Tượng trưng cho bình an.", "image": "images/sp42.jpg" },

    {
        "id": 43, "name": "Ly men đỏ đậm", "price": 115000, "rating": 4.4, "stock": 20, "category": "Tách & Ly", "desc": "Màu đỏ sang trọng.", "image": "images/sp43.jpg" },
    {
        "id": 44, "name": "Cốc men tro vàng", "price": 125000, "rating": 4.5, "stock": 17, "category": "Tách & Ly", "desc": "Nước men tro độc đáo.", "image": "images/sp44.jpg" },

    {
        "id": 45, "name": "Chậu cây mini men trắng", "price": 75000, "rating": 4.3, "stock": 35, "category": "Chậu", "desc": "Nhỏ gọn tiện dụng.", "image": "images/sp45.jpg" },
    {
        "id": 46, "name": "Chậu để bàn men xám", "price": 95000, "rating": 4.5, "stock": 28, "category": "Chậu", "desc": "Màu xám hiện đại.", "image": "images/sp46.jpg" },

    {
        "id": 47, "name": "Đĩa tròn vân đá", "price": 160000, "rating": 4.7, "stock": 18, "category": "Đĩa", "desc": "Vân đá đẹp tự nhiên.", "image": "images/sp47.jpg" },
    {
        "id": 48, "name": "Đĩa tráng men rạn", "price": 150000, "rating": 4.6, "stock": 22, "category": "Đĩa", "desc": "Phong cách cổ điển.", "image": "images/sp48.jpg" },

    {
        "id": 49, "name": "Tượng chó may mắn", "price": 170000, "rating": 4.5, "stock": 15, "category": "Tượng trang trí", "desc": "Biểu tượng trung thành.", "image": "images/sp49.jpg" },
    {
        "id": 50, "name": "Tượng bé đọc sách", "price": 180000, "rating": 4.8, "stock": 12, "category": "Tượng trang trí", "desc": "Dễ thương, mang lại bình yên.", "image": "images/sp50.jpg" }
  
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentPage = 1;
const perPage = 12;

// ==========================
// HIỂN THỊ SẢN PHẨM
// ==========================
function renderProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    let filtered = filterProducts();

    const start = (currentPage - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);

    pageItems.forEach(p => {
        list.innerHTML += `
            <div class="product-card">
                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p>${p.price.toLocaleString()} đ</p>
                <button onclick="openModal(${p.id})">Xem</button>
                <button onclick="addToCart(${p.id})">Thêm vào giỏ</button>
            </div>
        `;
    });

    renderPagination(filtered.length);
}

// ==========================
// LỌC SẢN PHẨM
// ==========================
function filterProducts() {
    let kw = document.getElementById("searchInput").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;
    let minP = parseFloat(document.getElementById("minPrice").value);
    let maxP = parseFloat(document.getElementById("maxPrice").value);
    let sort = document.getElementById("sortFilter").value;

    let result = products.filter(p =>
        (p.name.toLowerCase().includes(kw) || p.desc.toLowerCase().includes(kw)) &&
        (category === "" || p.category === category) &&
        (isNaN(minP) || p.price >= minP) &&
        (isNaN(maxP) || p.price <= maxP)
    );

    if (sort === "priceAsc") result.sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") result.sort((a, b) => b.price - a.price);
    if (sort === "ratingDesc") result.sort((a, b) => b.rating - a.rating);

    return result;
}

// ==========================
// SỰ KIỆN LỌC TỰ ĐỘNG
// ==========================
document.getElementById("searchInput").oninput = () => { currentPage = 1; renderProducts(); };
document.getElementById("categoryFilter").onchange = () => { currentPage = 1; renderProducts(); };
document.getElementById("sortFilter").onchange = () => { currentPage = 1; renderProducts(); };
document.getElementById("minPrice").oninput =
document.getElementById("maxPrice").oninput = () => { currentPage = 1; renderProducts(); };

// ==========================
// PHÂN TRANG
// ==========================
function renderPagination(total) {
    const pages = Math.ceil(total / perPage);
    let html = "";
    for (let i = 1; i <= pages; i++) {
        html += `<button onclick="gotoPage(${i})">${i}</button>`;
    }
    document.getElementById("pagination").innerHTML = html;
}

function gotoPage(p) {
    currentPage = p;
    renderProducts();
}

// ==========================
// POPUP CHI TIẾT SẢN PHẨM
// ==========================
function openModal(id) {
    const p = products.find(x => x.id === id);

    document.getElementById("modalImg").src = p.image;
    document.getElementById("modalName").innerText = p.name;
    document.getElementById("modalDesc").innerText = p.desc;
    document.getElementById("modalPrice").innerText = p.price.toLocaleString();
    document.getElementById("modalStock").innerText = p.stock;

    document.getElementById("modalAddCart").onclick = () => addToCart(p.id);

    document.getElementById("productModal").style.display = "flex";
}

document.querySelector(".closeBtn").onclick = () =>
    document.getElementById("productModal").style.display = "none";

// ==========================
// GIỎ HÀNG
// ==========================
function addToCart(id) {
    let item = cart.find(x => x.id === id);
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });

    saveCart();
    updateCartCount();
}

function updateCartCount() {
    let total = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cartCount").innerText = total;
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

document.getElementById("cartBtn").onclick = openCart;

function openCart() {
    const box = document.getElementById("cartItems");
    box.innerHTML = "";

    let total = 0;

    cart.forEach(i => {
        const p = products.find(x => x.id === i.id);
        total += p.price * i.qty;

        box.innerHTML += `
            <div>
                <b>${p.name}</b> - ${p.price.toLocaleString()} đ x 
                <input type="number" min="1" value="${i.qty}" onchange="changeQty(${p.id}, this.value)">
                <button onclick="removeItem(${p.id})">X</button>
            </div>
        `;
    });

    document.getElementById("cartTotal").innerText = total.toLocaleString();
    document.getElementById("cartModal").style.display = "flex";
}

function changeQty(id, qty) {
    const item = cart.find(x => x.id === id);
    item.qty = Number(qty);
    saveCart();
    openCart();
}

function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    saveCart();
    openCart();
}

document.querySelector(".closeCart").onclick = () =>
    document.getElementById("cartModal").style.display = "none";

// ==========================
// THANH TOÁN + FORM THÔNG TIN KHÁCH HÀNG
// ==========================
document.getElementById("checkoutBtn").onclick = () => {
    if(cart.length === 0){
        alert("Giỏ hàng trống!");
        return;
    }

    let total = cart.reduce(
        (s, i) => s + products.find(p => p.id === i.id).price * i.qty,
        0
    );

    document.getElementById("checkoutSummary").innerHTML = `
        Bạn có ${cart.length} sản phẩm, tổng: ${total.toLocaleString()} đ
        <br><br>
        <label>Họ tên: <input type="text" id="fullname"></label><br>
        <label>SĐT: <input type="text" id="phone"></label><br>
        <label>Địa chỉ: <input type="text" id="address"></label><br>
        <label>Email: <input type="email" id="email"></label>
    `;

    document.getElementById("checkoutModal").style.display = "flex";
};

document.getElementById("confirmCheckout").onclick = () => {
    const name = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !phone || !address || !email) {
        alert("Vui lòng điền đầy đủ thông tin liên hệ!");
        return;
    }

    let total = cart.reduce(
        (s, i) => s + products.find(p => p.id === i.id).price * i.qty,
        0
    );

    alert(
        `Đơn hàng đã được ghi nhận!\n\nTên: ${name}\nSĐT: ${phone}\nĐịa chỉ: ${address}\nEmail: ${email}\nSố sản phẩm: ${cart.length}\nTổng: ${total.toLocaleString()} đ`
    );

    cart = [];
    saveCart();
    updateCartCount();
    document.getElementById("checkoutModal").style.display = "none";
};

// Đóng popup thanh toán
document.querySelector(".closeCheckout").onclick = () =>
    document.getElementById("checkoutModal").style.display = "none";

// ==========================
// KHỞI TẠO
// ==========================
renderProducts();
updateCartCount();

/* =====================
   MỞ / ĐÓNG POPUP ĐĂNG NHẬP – ĐĂNG KÝ
===================== */

// LOGIN
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.querySelector(".closeLogin");

loginBtn.onclick = () => loginModal.style.display = "block";
closeLogin.onclick = () => loginModal.style.display = "none";

// REGISTER
const registerBtn = document.getElementById("registerBtn");
const registerModal = document.getElementById("registerModal");
const closeRegister = document.querySelector(".closeRegister");

registerBtn.onclick = () => registerModal.style.display = "block";
closeRegister.onclick = () => registerModal.style.display = "none";

// CLICK RA NGOÀI ĐỂ TẮT
window.onclick = (e) => {
    if (e.target === loginModal) loginModal.style.display = "none";
    if (e.target === registerModal) registerModal.style.display = "none";
};


/* =====================
   XỬ LÝ ĐĂNG KÝ (localStorage)
===================== */
document.getElementById("doRegister").onclick = function () {
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPassword").value;

    if (name === "" || email === "" || pass === "") {
        alert("Hãy nhập đầy đủ thông tin!");
        return;
    }

    localStorage.setItem("user_" + email, JSON.stringify({ name, email, pass }));
    alert("Đăng ký thành công!");
    registerModal.style.display = "none";
};


/* =====================
   XỬ LÝ ĐĂNG NHẬP
===================== */
document.getElementById("doLogin").onclick = function () {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPassword").value;

    let data = localStorage.getItem("user_" + email);

    if (!data) {
        alert("Tài khoản không tồn tại!");
        return;
    }

    let user = JSON.parse(data);

    if (user.pass !== pass) {
        alert("Sai mật khẩu!");
        return;
    }

    // LƯU NGƯỜI ĐANG ĐĂNG NHẬP
    localStorage.setItem("currentUser", email);

    alert("Đăng nhập thành công!");
    loginModal.style.display = "none";
};


/* ==================================================
   KIỂM TRA ĐĂNG NHẬP KHI BẤM "THANH TOÁN"
================================================== */

document.getElementById("checkoutBtn").onclick = () => {

    // Kiểm tra đăng nhập
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        alert("Bạn cần đăng nhập trước khi thanh toán!");
        loginModal.style.display = "block";
        return;
    }

    // Nếu đã đăng nhập → hiển thị form checkout đầy đủ
    if(cart.length === 0){
        alert("Giỏ hàng trống!");
        return;
    }

    let total = cart.reduce(
        (s, i) => s + products.find(p => p.id === i.id).price * i.qty,
        0
    );

    document.getElementById("checkoutSummary").innerHTML = `
        Bạn có ${cart.length} sản phẩm, tổng: ${total.toLocaleString()} đ
        <br><br>
        <label>Họ tên: <input type="text" id="fullname"></label><br>
        <label>SĐT: <input type="text" id="phone"></label><br>
        <label>Địa chỉ: <input type="text" id="address"></label><br>
        <label>Email: <input type="email" id="email"></label>
    `;

    checkoutModal.style.display = "flex";
};
