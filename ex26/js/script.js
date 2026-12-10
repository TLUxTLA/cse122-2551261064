document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registerForm");
    const alertBox = document.getElementById("alertMessage");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const fullName = document.getElementById("fullName").value.trim();
        const studentId = document.getElementById("studentId").value.trim();
        const email = document.getElementById("email").value.trim();
        const selectedClass = document.getElementById("classSelect").value;
        const skill = document.querySelector('input[name="skill"]:checked').value;
        const goal = document.getElementById("goal").value.trim();
        const isCommitted = document.getElementById("commitment").checked;
        if (!fullName || !studentId || !email || !goal) {
            alert("Vui lòng điền đầy đủ tất cả các thông tin bắt buộc!");
            return;
        }
        if (!isCommitted){
            alert("Bạn cần đánh dấu vào ô cam kết tham gia sinh hoạt CLB!");
            return;
        }
        alertBox.innerHTML = `
            <strong>Đăng ký thành công!</strong><br>
            - Họ và tên: ${fullName} (${studentId})<br>
            - Lớp: ${selectedClass} | Email: ${email}<br>
            - Kỹ năng yêu thích: ${skill}<br>
            - Mục tiêu: ${goal}
        `;
        alertBox.classList.remove("d-none");
    });
    form.addEventListener("reset", function () {
        alertBox.classList.add("d-none");
    });
});