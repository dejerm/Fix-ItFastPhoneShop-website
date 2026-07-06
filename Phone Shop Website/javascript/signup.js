const form = document.querySelector(".form");
const fName = document.querySelector("#fname");
const mName = document.querySelector("#mname");
const lName = document.querySelector("#sname");
const emailInput = document.querySelector("#email");
const number = document.querySelector("#number");
const password = document.querySelector("#password");
const retry = document.querySelector("#retry");
const btn = document.querySelector("#btn");

btn.addEventListener("click", function(e){
    e.preventDefault();

    let fname = fName.value.trim();
    let mname = mName.value.trim();
    let lname = lName.value.trim();
    let email = emailInput.value.trim();
    let contact = Number(number.value.trim());
    let pword = password.value.trim();
    let reword = retry.value.trim();

    // First name validation
    if(!fname){
        const fnameSpan = document.querySelector("#fnameSpan");
        fnameSpan.innerText = "Enter your first name";
        fnameSpan.style.color = "red";
        fnameSpan.style.fontSize = "13px";
        fnameSpan.style.marginLeft = "15px";
    }
    // Middle name validation
    if(mname == ""){
        mName.placeholder = "This field is optional";
    }
    // Surname validation
    if(!lname){
        const lnameSpan = document.querySelector("#lnameSpan");
        lnameSpan.innerText = "Enter your surname";
        lnameSpan.style.fontSize = "13px";
        lnameSpan.style.marginLeft = "15px";
        lnameSpan.style.color = "red";
    }
    // Email validation
    if(!email){
        const emailSpan = document.querySelector("#emailSpan");
        emailSpan.innerText = "Email field should be filled";
        emailSpan.style.marginLeft = "15px";
        emailSpan.style.fontSize = "13px";
        emailSpan.style.color = "red";
    }
    //Contact validation
    if(contact !== Number(contact)){
        const contactSpan = document.querySelector("#contactSpan");
        contactSpan.innerText = "Contact should be numbers only";
        contactSpan.style.marginLeft = "15px";
        contactSpan.style.fontSize = "13px";
        contactSpan.style.color = "red";
    }
    else if(!contact){
        contactSpan.innerText = "Contact field must be filled";
        contactSpan.style.color = "red";
        contactSpan.style.fontSize = "13px";
        contactSpan.style.marginLeft = "15px";
    }
    else{
        contactSpan.innerText = " ";
    }
    // Password validation
    if(!pword){
        const pwordSpan = document.querySelector("#pwordSpan");
        pwordSpan.innerText = "Password is required";
        pwordSpan.style.color = "red";
        pwordSpan.style.fontSize = "13px";
        pwordSpan.style.marginLeft = "15px";
    }
    // Password length validation
    if(pword < 8){
        pwordSpan.innerText = "Characters should be more than 8 but less than 20";
        pwordSpan.style.color = "red";
        pwordSpan.style.fontSize = "13px";
        pwordSpan.style.marginLeft = "15px";
    }
    else{
        pwordSpan.innerText = " "
    }
    // Confirm password validation
    let confirm = (reword == password.value.trim());
    
    // If statement for retry validation
    if(!reword){
        const retrySpan = document.querySelector("#retrySpan");
        retrySpan.innerText = "This field is required";
        retrySpan.style.color = "red";
        retrySpan.style.fontSize = "13px";
        retrySpan.style.marginLeft = "15px";
    }
    // If retry password doesn't match main password
    else if(!confirm){
        retrySpan.innerText = "Password doesn't match";
        retrySpan.style.color = "red";
        retrySpan.style.fontSize = "13px";
        retrySpan.style.marginLeft = "15px";
    }
    else{
        retrySpan.innerText = " ";
    }
})