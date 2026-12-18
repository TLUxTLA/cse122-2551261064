let danhSachCongViec = [
    { ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
    { ten: "Làm bài tập CSS Grid", hoanThanh: false },
    { ten: "Quay video OBS nộp bài", hoanThanh: false }
];

const formThemViec = document.getElementById("form-them-viec");
const oNhapViec = document.getElementById("o-nhap-viec");
const ulDanhSach = document.getElementById("danh-sach-viec");
const pThongKe = document.getElementById("thong-ke");

function hienThiDanhSach() {
    ulDanhSach.innerHTML = "";

    danhSachCongViec.forEach(function (congViec, viTri) {
        const li = document.createElement("li");
        if (congViec.hoanThanh) {
            li.classList.add("done");
        }

        const divNoiDung = document.createElement("div");
        divNoiDung.className = "noi-dung-viec";

        const spanOKiem = document.createElement("span");
        spanOKiem.className = "o-kiem";

        const spanTenViec = document.createElement("span");
        spanTenViec.className = "ten-viec";
        spanTenViec.textContent = congViec.ten;

        divNoiDung.appendChild(spanOKiem);
        divNoiDung.appendChild(spanTenViec);

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";

        li.addEventListener("click", function () {
            danhSachCongViec[viTri].hoanThanh = !danhSachCongViec[viTri].hoanThanh;
            hienThiDanhSach();
        });

        nutXoa.addEventListener("click", function (event) {
            event.stopPropagation();
            danhSachCongViec.splice(viTri, 1);
            hienThiDanhSach();
        });

        li.appendChild(divNoiDung);
        li.appendChild(nutXoa);
        ulDanhSach.appendChild(li);
    });

    capNhatThongKe();
}

function capNhatThongKe() {
    const soViecChuaXong = danhSachCongViec.filter(function (viec) {
        return !viec.hoanThanh;
    }).length;

    pThongKe.textContent = "Còn " + soViecChuaXong + " việc chưa hoàn thành";
}

formThemViec.addEventListener("submit", function (event) {
    event.preventDefault();

    const tenMoi = oNhapViec.value.trim();
    if (tenMoi === "") {
        return; 
    }

    danhSachCongViec.push({
        ten: tenMoi,
        hoanThanh: false
    });

    oNhapViec.value = "";
    oNhapViec.focus();

    hienThiDanhSach();
});

hienThiDanhSach();