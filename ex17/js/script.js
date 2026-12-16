const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const registerForm = document.getElementById("registerForm");
const successMessage = document.getElementById("successMessage");

function showResult(input, messageId, isValid, message) {
    const messageElement = document.getElementById(messageId);

    if (isValid) {
        input.classList.remove("invalid");
        input.classList.add("valid");

        messageElement.style.color = "#16a34a";
        messageElement.textContent = "✓ Hợp lệ";

    } else {
        input.classList.remove("valid");
        input.classList.add("invalid");

        messageElement.style.color = "#dc2626";
        messageElement.textContent = "✗ " + message;

    }

    return isValid;
}

function checkFullname() {

    const value = fullname.value.trim();

    if (value.length < 2) {

        return showResult(
            fullname,
            "fullnameMessage",
            false,
            "Họ và tên phải có ít nhất 2 ký tự"
        );

    }

    return showResult(
        fullname,
        "fullnameMessage",
        true,
        ""
    );
}

function checkEmail() {
    const value = email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {

        return showResult(
            email,
            "emailMessage",
            false,
            "Email không hợp lệ (thiếu tên miền)"
        );

    }

    return showResult(
        email,
        "emailMessage",
        true,
        ""
    );
}

function checkPassword() {

    const value = password.value;

    if (value.length < 6) {

        return showResult(
            password,
            "passwordMessage",
            false,
            "Mật khẩu phải có ít nhất 6 ký tự"
        );

    }

    return showResult(
        password,
        "passwordMessage",
        true,
        ""
    );
}

function checkConfirmPassword() {

    const value = confirmPassword.value;

    if (value === "") {

        return showResult(
            confirmPassword,
            "confirmPasswordMessage",
            false,
            "Vui lòng xác nhận mật khẩu"
        );

    }

    if (value !== password.value) {

        return showResult(
            confirmPassword,
            "confirmPasswordMessage",
            false,
            "Mật khẩu xác nhận không khớp"
        );

    }

    return showResult(
        confirmPassword,
        "confirmPasswordMessage",
        true,
        ""
    );
}

fullname.addEventListener("input", checkFullname);

email.addEventListener("input", checkEmail);

password.addEventListener("input", function() {

    checkPassword();

    if (confirmPassword.value !== "") {
        checkConfirmPassword();
    }

});

confirmPassword.addEventListener("input", checkConfirmPassword);

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const validFullname = checkFullname();
    const validEmail = checkEmail();
    const validPassword = checkPassword();
    const validConfirmPassword = checkConfirmPassword();

    if (
        validFullname &&
        validEmail &&
        validPassword &&
        validConfirmPassword
    ) {

        successMessage.textContent =
            "✓ Đăng ký thành công!";

        alert("Đăng ký thành công!");

    } else {

        successMessage.textContent = "";

    }

});