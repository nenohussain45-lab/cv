
let List = document.querySelector(".list");
let newAccount = document.querySelector(".new-account")
function showList() {
    List.style.visibility = "visible";
    List.style.top = "70px";
    List.style.opacity = 1;
}
//  to show the new form to (الاستشارة)
let getNewForm = document.querySelector(".get-new-form");
function showForm() {
    getNewForm.style.display = "flex";
} 
// 
function showAccount() {
    newAccount.style.display = "flex"
}

// to remove all the 
function removeAll() {
    getNewForm.style.display = "none";
    newAccount.style.display = "none";
};

