console.log("Training & Placement Portal Loaded Successfully");
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let msg = document.getElementById("message").value;

            if (name === "" || email === "" || msg === "") {
                alert("All fields are required!");
            } else {
                alert("Thank you! Your message has been submitted.");
                form.reset();
            }
        });
    }
});
