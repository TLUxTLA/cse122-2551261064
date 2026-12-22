const nutCheDo = document.getElementById("nut-che-do");
const trangThai = document.getElementById("trang-thai");

nutCheDo.addEventListener("click", function () {
    document.body.classList.toggle("toi");

    if (document.body.classList.contains("toi")) {
        trangThai.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
    } else {
        trangThai.textContent = "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }
});