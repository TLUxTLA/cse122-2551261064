const dsKyQuan = [
    {
        tieuDe: "1. Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        hinhAnh: "images/ha-long-bay.jpg"
    },
    {
        tieuDe: "2. Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        hinhAnh: "images/son-doong-cave.jpg"
    },
    {
        tieuDe: "3. Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        hinhAnh: "images/ban-gioc-waterfall.jpg"
    },
    {
        tieuDe: "4. Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        hinhAnh: "images/fansipan.jpg"
    },
    {
        tieuDe: "5. Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        hinhAnh: "images/mekong-delta.jpg"
    },
    {
        tieuDe: "6. Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        hinhAnh: "images/phong-nha-cave.jpg"
    }
];

const khungLuoi = document.getElementById("danh-sach-ky-quan");

khungLuoi.innerHTML = dsKyQuan.map(item => `
    <article class="the">
        <img src="${item.hinhAnh}" alt="${item.tieuDe}">
        <div class="noi-dung">
            <h3>${item.tieuDe}</h3>
            <p>${item.moTa}</p>
        </div>
    </article>
`).join("");