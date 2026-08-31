// Welcome button

function welcomeMessage() {
    alert("Welcome to Arathii College of Engineering!");
}


// Management section buttons

function showMessage(section) {
    alert("You selected " + section + " section.");
}


// Display current year in console

const currentYear = new Date().getFullYear();

console.log(
    "College Management System - " + currentYear
);


// Student registration form validation

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".form-section form");

    // Check whether the form exists
    if (!form) {
        return;
    }


    form.addEventListener("submit", function (event) {

        const name = document
            .querySelector('input[name="name"]')
            .value
            .trim();

        const email = document
            .querySelector('input[name="email"]')
            .value
            .trim();

        const phone = document
            .querySelector('input[name="phone"]')
            .value
            .trim();

        const rollNo = document
            .querySelector('input[name="roll_no"]')
            .value
            .trim();

        const branch = document
            .querySelector('select[name="branch"]')
            .value;

        const studentYear = document
            .querySelector('select[name="year"]')
            .value;


        // Check empty fields

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            rollNo === "" ||
            branch === "" ||
            studentYear === ""
        ) {

            alert("Please fill all the fields.");

            event.preventDefault();

            return;
        }


        // Check phone number

        if (!/^[0-9]{10}$/.test(phone)) {

            alert(
                "Please enter a valid 10-digit phone number."
            );

            event.preventDefault();

            return;
        }


        // Check email

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {

            alert(
                "Please enter a valid email address."
            );

            event.preventDefault();

            return;
        }


        // All validation passed

        alert(
            "Student registration submitted successfully!"
        );

    });

});