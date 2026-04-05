// if (localStorage.getItem("isLoggedIn") === "true") {
//     // Nếu đã đăng nhập, đẩy thẳng sang trang chủ, không cho ở lại trang login
//     window.location.href = "index.html"; 
// }

let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let rememberCheckbox = document.getElementById("checkbox");

let errorEmail = document.querySelector(".error-email");
let error2Email = document.querySelector(".error-email-2");

let errorPw1 = document.querySelector(".error-pw1");
let errorPw2 = document.querySelector(".error-pw2");

let btnLogin = document.getElementById("btn-submit");
//Email

let userList = JSON.parse(localStorage.getItem("users")) || [];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
emailInput.addEventListener("input", () => {
    errorEmail.style.display = "none";
    error2Email.style.display = "none";
    emailInput.style.borderColor = "";

    if(emailInput.value.trim() === ""){
        errorEmail.style.display = "block";
        emailInput.style.borderColor = "red";
    }else if(!emailRegex.test(emailInput.value.trim())){
        error2Email.style.display = "block";
        emailInput.style.borderColor = "red";
    }
})

//password
const passwordRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
passwordInput.addEventListener("input", () => {
    errorPw1.style.display = "none";
    errorPw2.style.display = "none";
    passwordInput.style.borderColor = "";

    if(passwordInput.value.trim() === ""){
        errorPw2.style.display = "block";
        passwordInput.style.borderColor = "red";
    }else if(!passwordRegex.test(passwordInput.value.trim())){
        errorPw1.style.display = "block";
        passwordInput.style.borderColor = "red";
    }
});


//toast
function showToast(title, message, type = 'success') {
    const container = document.getElementById('toast-container');
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-title">${title}</span>
            <span class="toast-msg">${message}</span>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = "slideIn 0.5s ease reverse forwards";
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}



//submit
btnLogin.addEventListener("click", (e) => {
    e.preventDefault();

    let iEmail = emailInput.value.trim();
    let password = passwordInput.value.trim();

    let isValid = true;

    if(iEmail === ""){
        errorEmail.style.display = "block";
        emailInput.style.borderColor = "red";
        isValid = false;
    }else if(!emailRegex.test(iEmail)){
        error2Email.style.display = "block";
        errorEmail.style.display = "none";
        emailInput.style.borderColor = "red";
        isValid = false;
    }
    

    if(password === ""){
        errorPw2.style.display = "block";
        errorPw1.style.display = "none";
        passwordInput.style.borderColor = "red";
        isValid = false;
    }else if(!passwordRegex.test(password)){
        errorPw2.style.display = "none";
        errorPw1.style.display = "block";
        passwordInput.style.borderColor = "red";
        isValid = false;
    }

    if(isValid){
        let userfind = userList.find(user => user.email === iEmail && user.password === password);

        if(userfind){
            if(rememberCheckbox.checked){
                localStorage.setItem("rememberUser", JSON.stringify({
                    email: iEmail,
                    password: password,
                }));
            }else{
                localStorage.removeItem("remember");
            }
            localStorage.setItem("currentUser", JSON.stringify(userfind));
            // localStorage.setItem("isLoggedIn", "true");
            showToast("Đăng nhập thành công", "Chào mừng bạn đến với trang web của Rikkei", "success");
        
            setTimeout(() => {
                window.location.href = "admin.html";
            }, 1000);
        }else{
            showToast("Đăng nhập thất bại", "Tài khoản hoặc mật khẩu sai.", "error");
        }    
    }
    
});
