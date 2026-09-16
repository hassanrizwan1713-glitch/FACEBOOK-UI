const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const eyeIcon = togglePassword.querySelector("i");


togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");

    }

});




function loginhandler() {

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();



    const emailRegex =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


    if (!emailRegex.test(email)) {

        negativealert(
            "error",
            "Invalid Email",
            "Please enter a valid email address!"
        );

        return;
    }



    if (pass.length < 8) {

        negativealert(
            "error",
            "Weak Password",
            "Password must be at least 8 characters!"
        );

        return;
    }



    const registeredUser =
        JSON.parse(localStorage.getItem("user"));


    if (!registeredUser) {

        negativealert(
            "error",
            "User Not Found",
            "Please register your account first!"
        );

        return;
    }



    if (registeredUser.email !== email) {

        negativealert(
            "error",
            "Invalid Email",
            "This email is not registered!"
        );

        return;
    }


    if (registeredUser.password !== pass) {

        negativealert(
            "error",
            "Invalid Password",
            "The password you entered is incorrect!"
        );

        return;
    }


    positivealert();

}


function negativealert(icon, title, text) {

    Swal.fire({
        icon: icon,
        title: title,
        text: text
    });

}



function positivealert() {

    localStorage.setItem("isLoggedIn", "true");

    Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "User logged in successfully!"
    }).then(() => {

        window.location.href = "../dashboard/index.html";

    });

}
