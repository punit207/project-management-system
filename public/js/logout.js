const logoutBtn = document.getElementById("logoutBtn");

const cancelBtn = document.getElementById("cancelBtn");


logoutBtn.addEventListener("click",()=>{

    alert("Logged Out Successfully");

    localStorage.clear();

    window.location.href="login.html";

});


cancelBtn.addEventListener("click",()=>{

    window.history.back();

});