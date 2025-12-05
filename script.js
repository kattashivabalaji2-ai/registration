// ==========================
// SAVE PAGE 1 DATA
// ==========================
if (document.getElementById("form1")) {
    document.getElementById("form1").addEventListener("submit", function(e){
        e.preventDefault();

        localStorage.setItem("name", document.getElementById("name").value);
        localStorage.setItem("dob", document.getElementById("dob").value);
        localStorage.setItem("gender", document.getElementById("gender").value);

        window.location.href = "page2.html";
    });
}

// ==========================
// SAVE PAGE 2 DATA
// ==========================
if (document.getElementById("form2")) {
    document.getElementById("form2").addEventListener("submit", function(e){
        e.preventDefault();

        localStorage.setItem("email", document.getElementById("email").value);
        localStorage.setItem("phone", document.getElementById("phone").value);
        localStorage.setItem("address", document.getElementById("address").value);

        window.location.href = "page3.html";
    });
}

// ==========================
// LOAD DATA ON PAGE 3
// ==========================
if (window.location.pathname.includes("page3.html")) {
    document.getElementById("outName").textContent = localStorage.getItem("name");
    document.getElementById("outDob").textContent = localStorage.getItem("dob");
    document.getElementById("outGender").textContent = localStorage.getItem("gender");

    document.getElementById("outEmail").textContent = localStorage.getItem("email");
    document.getElementById("outPhone").textContent = localStorage.getItem("phone");
    document.getElementById("outAddress").textContent = localStorage.getItem("address");
}

// ==========================
// FINISH BUTTON
// ==========================
function finishRegistration() {
    alert("Registration Completed Successfully!");
    localStorage.clear();
    window.location.href = "page1.html";
}
