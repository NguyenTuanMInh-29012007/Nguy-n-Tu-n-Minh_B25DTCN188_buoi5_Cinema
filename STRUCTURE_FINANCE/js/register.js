let users = [
    {
        id: 1,
        fullName: "Admin Chính",
        email: "LQTuan@rikkei.edu.vn",
        password: "Admin123456",
        role: "admin", //"admin hoặc user"
        createdAt: "2026-03-03T12:27:21.617Z", //Ngày tạo tài khoản
        isActive: true, //trạng thái
    },
    {
        id: 2,
        fullName: "Nguyễn Văn A",
        email: "nguyenvana@example.com",
        password: "Matkhau123",
        role: "user",
        createdAt: "2026-03-01T12:26:21.617Z", 
        isActive: true, 
    },
    {
        id: 3,
        fullName: "Trần Thị B",
        email: "tranthib@example.com",
        password: "12345678",
        role: "user",
        createdAt: "2026-03-03T12:26:21.617Z",
        isActive: true, 
    },
];

// localStorage.setItem("users", JSON.stringify(users));

let userList = JSON.parse(localStorage.getItem("users")) || [];

console.log(userList);



let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let passwordAgainInput = document.getElementById("password-again");
let btnSubmit = document.getElementById("submit-register");
let checkboxInput = document.getElementById("checkbox");

let errorName = document.querySelector(".error-name");

let errorEmail = document.querySelector(".error-email");
let error2Email = document.querySelector(".error-email-2");

let errorPw1 = document.querySelector(".error-pw1");
let errorPw2 = document.querySelector(".error-pw2");
let errorPw3 = document.querySelector(".error-pw3");

let errorCheckbox = document.querySelector(".error-checkbox");


//Ten
nameInput.addEventListener("input", () => {
    if(nameInput.value.trim() === ""){
        errorName.style.display = "block";
        nameInput.style.borderColor = "red";
        return;
    }else{
        errorName.style.display = "none";
        nameInput.style.borderColor = "";
    }     
});

//Email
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
})

passwordAgainInput.addEventListener("input", () => {
    let pw = passwordInput.value.trim();
    let pwag = passwordAgainInput.value.trim();

    if(pwag === ""){
        errorPw3.style.display = "block";
        passwordAgainInput.style.borderColor = "red";
    }else if(pwag !== pw){
        errorPw3.style.display = "block";
        passwordAgainInput.style.borderColor = "red";
    }else{
        errorPw3.style.display = "none";
        passwordAgainInput.style.borderColor = "#94A3B8";
    }   
});

//checkbox
checkboxInput.addEventListener("change" , () => {
    if(checkboxInput.checked){
        errorCheckbox.style.display = "none";
    }
})


// let eyeIcons = document.querySelectorAll(".icon-eye");

// eyeIcons.forEach((icon) => {
//     icon.addEventListener("click", function() {
//         const input = this.parentElement.querySelector("input");

//         if(input.type === "text"){
//             input.type= "text";
//             this.src="./assets/icons/password-2.png";
//         }else{
//             input.type= "password";
//             this.src="/assets/icons/password.png";
//         }
//     })
// })

//dang ky
btnSubmit.addEventListener("click", (e) => {
    e.preventDefault();

    let iName = nameInput.value.trim();
    let iEmail = emailInput.value.trim();
    let password = passwordInput.value.trim();
    let passwordAgain = passwordAgainInput.value.trim();

    let isValid = true;

    if(iName === ""){
        errorName.style.display = "block";
        nameInput.style.borderColor = "red";
        isValid = false;
    }else{
        errorName.style.display = "none";
        nameInput.style.borderColor = "";
    }
    

    let checkEmail = userList.find(user => user.email === iEmail);
    if(checkEmail){
        error2Email.innerText = "Email này đã được sử dụng!";
        error2Email.style.display = "block";
        emailInput.style.borderColor = "red";
        isValid = false;
    }else if(iEmail === ""){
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

    if(passwordAgain !== password){
        errorPw3.style.display = "block";
        passwordAgainInput.style.borderColor = "red";
        isValid = false;
    }else{
        errorPw3.style.display = "none";
    }

    if(!checkboxInput.checked){
        errorCheckbox.style.display = "block";
        isValid = false;
    }else{
        errorCheckbox.style.display = "none";
    }

    if(isValid){
        let newUser = {
            id: userList.length > 0 ? userList[userList.length-1].id + 1 : 1, //lay ID cuoi + 1
            fullName: nameInput.value,
            email: emailInput.value,
            password: password,
            role: "user",
            createdAt: new Date().toISOString(), //luu thoi gian khi bam submit
            isActive: true,
        }

        userList.push(newUser);

        localStorage.setItem("users", JSON.stringify(userList));

        Swal.fire({
        title: "Đăng ký thành công!",
        icon: "success",
        draggable: true
        }).then((result) => {
            if(result.isConfirmed || result.isDismissed){
                window.location.href= "login.html";
            }
        });    
    }

    
});


