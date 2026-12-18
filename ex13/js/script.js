function layTenAnhSo(n) {
    return "images/" + n + ".png";
}

function capNhat() {
    const hienTai = new Date();
    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    document.getElementById("gio-chuc").src = layTenAnhSo(Math.floor(gio / 10));
    document.getElementById("gio-don-vi").src = layTenAnhSo(gio % 10);

    document.getElementById("phut-chuc").src = layTenAnhSo(Math.floor(phut / 10));
    document.getElementById("phut-don-vi").src = layTenAnhSo(phut % 10);

    document.getElementById("giay-chuc").src = layTenAnhSo(Math.floor(giay / 10));
    document.getElementById("giay-don-vi").src = layTenAnhSo(giay % 10);

    const theChao = document.getElementById("loi-chao");
    if (gio < 12) {
        theChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        theChao.textContent = "Chào buổi chiều";
    } else {
        theChao.textContent = "Chào buổi tối";
    }
}

capNhat();
setInterval(capNhat, 1000);