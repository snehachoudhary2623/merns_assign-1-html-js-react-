
let form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let eventName = document.getElementById("event").value;
    let year = document.querySelector('input[name="year"]:checked');

    let message = document.getElementById("message");

    if (name == "" || email == "" || mobile == "" ||
        eventName == "" || year == null) {

        message.style.color = "red";
        message.innerHTML = "Please fill all the fields!";

    } else {

        message.style.color = "green";
        message.innerHTML = "Registration successful for " + name;

        form.reset();
    }

});
