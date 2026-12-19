
const loginbutton = document.getElementById("loginbutton");

loginbutton.addEventListener("click", function(event) {

    event.preventDefault();

    // Step 1: Show processing
    loginbutton.textContent = "Processing...";
    loginbutton.style.backgroundColor = "black";
    loginbutton.style.color = "white";

    // Step 2: Wait for 2 seconds
    setTimeout(function() {

        // Step 3: Show success message
        loginbutton.textContent = "Login Successful!";
        loginbutton.style.backgroundColor = "green";
        loginbutton.style.color = "white";

    }, 2000);

});
