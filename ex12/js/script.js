function capNhatLoiChao() {
    const gioHienTai = new Date().getHours();
    const theLoiChao = document.getElementById("loi-chao");

    if (gioHienTai < 12) {
        theLoiChao.textContent = "Chào buổi sáng!";
    } else if (gioHienTai < 18) {
        theLoiChao.textContent = "Chào buổi chiều!";
    } else {
        theLoiChao.textContent = "Chào buổi tối!";
    }
}

function inToLich() {
    const ngay = parseInt(document.getElementById("input-ngay").value, 10);
    const thang = parseInt(document.getElementById("input-thang").value, 10);
    const nam = parseInt(document.getElementById("input-nam").value, 10);

    const doiTuongNgay = new Date(nam, thang - 1, ngay);

    const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
    const thuTrongTuan = dinhDangThu.format(doiTuongNgay);

    document.getElementById("hien-thi-nam").textContent = nam;
    document.getElementById("hien-thi-thang").textContent = "Tháng " + thang;
    document.getElementById("hien-thi-ngay").textContent = ngay;
    document.getElementById("hien-thi-thu").textContent = thuTrongTuan;
}

const formLich = document.getElementById("form-lich");
formLich.addEventListener("submit", function (event) {
    event.preventDefault();
    inToLich();
});

capNhatLoiChao();
inToLich();