const hienThiPhepTinh = document.getElementById("phep-tinh");
const hienThiKetQua = document.getElementById("ket-qua");
const cacNut = document.querySelectorAll(".nut");

let bieuThuc = "";
let daTinhXong = false;

function dinhDangHienThi(chuoi) {
    return chuoi
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/\+/g, " + ")
        .replace(/-/g, " − ");
}

cacNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
        const hanhDong = nut.getAttribute("data-action");
        const giaTri = nut.getAttribute("data-value");

        if (hanhDong === "clear") {
            bieuThuc = "";
            daTinhXong = false;
            hienThiPhepTinh.textContent = "";
            hienThiKetQua.textContent = "0";
            return;
        }

        if (hanhDong === "equal") {
            if (bieuThuc === "") return;
            try {
                const bieuThucChuan = bieuThuc.replace(/%/g, "/100");
                const ketQua = Function("return " + bieuThucChuan)();
                hienThiPhepTinh.textContent = dinhDangHienThi(bieuThuc);
                hienThiKetQua.textContent = Number.isFinite(ketQua) ? Number(ketQua.toFixed(10)) : "Lỗi";
                bieuThuc = String(ketQua);
                daTinhXong = true;
            } catch (e) {
                hienThiKetQua.textContent = "Lỗi";
                bieuThuc = "";
                daTinhXong = false;
            }
            return;
        }

        if (daTinhXong && /[0-9.]/.test(giaTri)) {
            bieuThuc = "";
        }
        daTinhXong = false;

        bieuThuc += giaTri;
        hienThiPhepTinh.textContent = dinhDangHienThi(bieuThuc);
    });
});