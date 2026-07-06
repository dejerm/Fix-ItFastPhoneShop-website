const form = document.querySelector(".form");
const btn = document.querySelector("button");
const nameSpan = document.getElementById("nameSpan");
const emailSpan = document.getElementById("emailSpan");
const contactSpan = document.getElementById("contactSpan");
const addressSpan = document.getElementById("addressSpan");
const card = document.querySelector(".bank");

// Momo validation
const momoSpan = document.querySelector("#momoSpan");
const momoRadio = document.getElementById("momoRadio");
const momoInput = document.getElementById("momo");

// Credit Card Validation
const cardRadio = document.getElementById("cardRadio");
const cardInput = card.querySelectorAll("input");

btn.addEventListener("click", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let contact = document.getElementById("contact").value.trim();
    let deliveryAddress = document.getElementById("address").value.trim();
    let momo = document.getElementById("momo").value.trim();
    let cardNumber = document.getElementById("card-number").value.trim();
    let expiryDate = document.getElementById("expiry-date").value.trim();
    let cvv = document.getElementById("cvv").value.trim();


    // Name input validation
    if(!name){
        nameSpan.innerText = "Name field should not be empty";
        nameSpan.style.color = "red";
        nameSpan.style.fontSize = "12px";
    }
    else{
        nameSpan.innerText = " ";
    }
    
    // Email input validation
    if(!email){
        emailSpan.innerText = "Email field should not be empty";
        emailSpan.style.color = "red";
        emailSpan.style.fontSize = "12px";
    }
    else{
        emailSpan.innerText = " ";
    }

    // Contact validation
    if(!contact){
        contactSpan.innerText = "Contact field should not be empty";
        contactSpan.style.color = "red";
        contactSpan.style.fontSize = "12px";
    }
    else{
        contactSpan.innerText = " ";
    }

    // Delivery address validation
     if(!deliveryAddress){
        addressSpan.innerText = "Address field should not be empty";
        addressSpan.style.color = "red";
        addressSpan.style.fontSize = "12px";
    }
    else{
        addressSpan.innerText = " ";
    }

  

    // Creating user object
    let userInfo = { 
        name: name,
        email: email,
        contact: contact,
        deliveryAddress: deliveryAddress,
        momo: momo,
        cardNumber: cardNumber,
        expiryDate: expiryDate,
        cvv: cvv
    };

    // Storing userInfo in local storage
    localStorage.setItem("userInfo", JSON.stringify(userInfo));
})


document.addEventListener("DOMContentLoaded", function(){

    // Momo radio toggle function
    function momoInputs(){
        if(momoRadio.checked){
            momoInput.disabled = false;
            cardInput.forEach(input => input.disabled = true);
        }
        else{
            momoInput.disabled = true;
            cardInput.forEach(input => input.disabled = true);
        }
    }

    // If momo input is empty
    function momoNumber(){
        if(momoRadio.checked){
            if(momoInput.value.trim() === ""){
                alert("This field can't be empty");
                return;
            }
        }
    }

    // Card radio toggle function
    function cardInputs(){
        if(cardRadio.checked){
            momoInput.disabled = true;
            cardInput.forEach(input => input.disabled = false);
        }
        else{
            momoInput.disabled = true;
            cardInput.forEach(input => input.disabled = true);
        }
    }

    momoRadio.addEventListener("change", momoInputs, momo);
    cardRadio.addEventListener("change", cardInputs);

    // Run immediately to set initials
    momoInputs();
    cardInputs();
})