    // import list of salutations
    import {salutations} from '../data/salutations.js';

    // import list of countries
    import {countries} from '../data/countries.js'

    document.addEventListener('DOMContentLoaded', function() {
        initiateSalutations()
        initiateCountries() 
    });

    function initiateSalutations() {
        let select = document.querySelector('#salutation')        
        salutations.forEach(salutation => {
            let option = document.createElement('option')
            option.setAttribute('value', salutation)
            option.innerText = salutation
            select.appendChild(option)
        })
    }

    function initiateCountries() {
        let select = document.querySelector('#country')        
        countries.forEach(country => {
            let option = document.createElement('option')
            option.setAttribute('value', country.code)
            option.innerText = country.country
            select.appendChild(option)
        })
    }
    
    // eventListener for submit button
    document.querySelector("form > button").addEventListener("click", validateForm);

    const inputFields = document.querySelectorAll("form input, form select, form textarea");
        inputFields.forEach((element) => {
        element.addEventListener("focusout", validateForm)
    })

    // Define empty data-object for form data
    let data = {};
    // Define empty object for error messages
    let validationErrors = {};

    // function to validate form
    function validateForm(event) {
    // prevent default behavior (page refresh)
    event.preventDefault();

    // source of the 'focusout' event
    const source = event.srcElement.id;

    // remove error from 'focusout' field (ensures that previous errors stay)
    if(!(data[source] === undefined)) {
        delete validationErrors[source]
    }

    // Creation of properties in data-object
    data.salutation = document.querySelector("#salutation").value;
    data.firstName = document.querySelector("#firstName").value;
    data.lastName = document.querySelector("#lastName").value;
    data.street = document.querySelector("#street").value;
    data.city = document.querySelector("#city").value;
    data.country = document.querySelector("#country").value;
    data.email = document.querySelector("#email").value;
    data.telephone = document.querySelector("#telephone").value;
    data.company = document.querySelector("#company").value; 
    data.message = document.querySelector("#message").value;

    if (document.querySelector("form span")) {
    document.querySelectorAll("form span").forEach((element) => {
        element.remove();
    });
    }

    // send button is pressed
    if (source === "send") {
        // validate Salutation
        validateSalutation();
        // validate First Name
        validateFirstName();
        // validate Last Name
        validateLastName();
        // validate Street
        validateStreet();
        // validate City
        validateCity();
        // validate Country
        validateCountry();
        // validate Email Address
        validateEmail();
        // validate Telephone
        validateTelephone();
        // validate Company
        validateCompany();
        // validate Message
        validateMessage();
    }

    // individual field was exited ("focusout")
    if (source === "salutation") {
        // validate Salutation
        validateSalutation();
    }

    if (source === "firstName") {
        // validate Salutation
        validateFirstName();
    }

    if (source === "lastName") {
        // validate Salutation
        validateLastName();
    }

    if (source === "street") {
        // validate Salutation
        validateStreet();
    }

    if (source === "city") {
        // validate Salutation
        validateCity();
    }

    if (source === "country") {
        // validate Salutation
        validateCountry();
    }

    if (source === "email") {
        // validate Salutation
        validateEmail();
    }

    if (source === "telephone") {
        // validate Salutation
        validateTelephone();
    }

    if (source === "company") {
        // validate Salutation
        validateCompany();
    }

    if (source === "message") {
        // validate Salutation
        validateMessage();
    }

    const inputFields = document.querySelectorAll("form input, form select, form textarea");
        inputFields.forEach((element) => {
        element.classList.remove("invalid");
    })

    // In case there would be no errors the data would be sent to a back-end
    if (Object.keys(validationErrors).length === 0) {
        // here we would send the data to the back-end
        if (source === "send"){
            // console.log(data);
            // reset form
            document.querySelector("form").reset();
            // add success message
            const sendContainer = document.createElement("span");
            sendContainer.innerHTML = "Thank you for your message!";
            sendContainer.classList.add("success")
            const element = document.querySelector("#send");
            element.after(sendContainer);
            // remove success message after 5 sec
            setTimeout(() => {
                sendContainer.remove();
              }, "5000");
        }
    } else {
        // if we have errors we call the function that displays the errors on the website
        displayErrors(validationErrors);
    }
}

// function to validate Salutation
function validateSalutation(){
    
    // validate salutation
    if (!salutations.includes(data.salutation)) {
        validationErrors.salutation = "Please select a valid salutation from the dropdown.";
    }
}

// function to validate FirstName
function validateFirstName(){
    if (!data.firstName) {
        validationErrors.firstName = "No first name provided.";
    } else if (data.firstName.length < 2) {
        validationErrors.firstName = "First name must be at least 2 characters long.";
    } else if (data.firstName.length > 50) {
        validationErrors.firstName = "First name must not exceed 50 characters."
    } else {
        const firstNameRegex = /^[a-zA-Z]+$/;
        if (!firstNameRegex.test(data.firstName)) {
            validationErrors.firstName = 'Please only use alphabetical characters.';
        }
    }
}

// function to validate LastName
function validateLastName(){
    if (!data.lastName) {
        validationErrors.lastName = "No last name provided.";
    } else if (data.lastName.length < 1) {
        validationErrors.lastName = "Last name must be at least 1 characters long.";
    } else if (data.lastName.length > 50) {
        validationErrors.lastName = "Last name must not exceed 50 characters."
    } else {
        const lastNameRegex = /^[a-zA-Z]+$/;
        if (!lastNameRegex.test(data.lastName)) {
            validationErrors.lastName = 'Please only use alphabetical characters.';
        }
    }
}

// function to validate Street
function validateStreet(){
    if (!data.street) {
        validationErrors.street = "No street provided.";
    } else if (data.street.length < 5) {
        validationErrors.street = "Street must be at least 5 characters long.";
    } else if (data.street.length > 100) {
        validationErrors.street = "Street must not exceed 100 characters."
    } else {
        const streetRegex = /^[a-zA-Z0-9\s!#$%&'*+/=?^_`{|}~.,-]+$/;
        if (!streetRegex.test(data.street)) {
            validationErrors.street = 'Please only use alphabetical, numerical, whitespace and the following !#$%&\'*+/=?^_{|}~.,- characters.';
        }
    }
}

// function to validate City
function validateCity(){
    if (!data.city) {
        validationErrors.city = "No city provided.";
    } else if (data.city.length < 2) {
        validationErrors.city = "City must be at least 2 characters long.";
    } else if (data.city.length > 50) {
        validationErrors.city = "City must not exceed 50 characters."
    } else {
        const cityRegex = /^[a-zA-Z0-9\s]+$/;
        if (!cityRegex.test(data.city)) {
            validationErrors.city = 'Please only use alphabetical, numerical and whitespace characters.';
        }
    }
}

// function to validate Country
function validateCountry(){
    // extract country codes
    const countryCodes = countries.map(country => country.code);

    // validate country code
    if (!countryCodes.includes(data.country)) {
        validationErrors.country = "Please select a valid country from the dropdown.";
    }
}

// function to validate Email
function validateEmail(){
    if (!data.email) {
        validationErrors.email = "No email provided.";
    } else {
        // Source: https://www.regular-expressions.info/email.html
        const emailRegex = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
        if (!emailRegex.test(data.email)) {
            validationErrors.email = "Email is invalid, please check again";
        }
    }
}

// function to validate Telephone
function validateTelephone(){
    if (!data.telephone) {
        validationErrors.telephone = "No telephone provided.";
    } else if (data.telephone.length < 2) {
        validationErrors.telephone = "Telephone must be at least 2 characters long.";
    } else if (data.telephone.length > 50) {
        validationErrors.telephone = "Telephone must not exceed 50 characters."
    } else {
        const telephoneRegex = /^[a-zA-Z0-9\s!#$%&'*+/=?^_`{|}~.,\(\)\-]+$/;
        if (!telephoneRegex.test(data.telephone)) {
            validationErrors.telephone = 'Please only use alphabetical, numerical, whitespace and the following !#$%&\'*+/=?^_`{|}~.,-`() characters.';
        }
    }
}

// function to validate Company
function validateCompany(){
    if (data.company !== "" && data.company.length < 5) {
        validationErrors.company = "Company must be at least 5 characters long.";
    } else if (data.company !== "" && data.company.length > 50) {
        validationErrors.company = "Company must not exceed 50 characters."
    } else if (data.company !== "") {
        const companyRegex = /^[a-zA-Z0-9\s!#$%&'*+/=?^_`{|}~.,-]+$/;
        if (!companyRegex.test(data.company)) {
            validationErrors.company = 'Please only use alphabetical, numerical, whitespace and the following !#$%&\'*+/=?^_{|}~.,- characters.';
        }
    }
}

// function to validate Message
function validateMessage(){
    if (data.message !== "" && data.message.length < 20) {
        validationErrors.message = "The message must be at least 20 characters long";
    } else if (data.message !== "" && data.message.length > 1000) {
        validationErrors.message = "The message must not exceed 1000 characters.";
    }
}

// function to display error messages
function displayErrors(errors) {

    // display error message for Salutation
    if (errors.salutation) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.salutation;
        const element = document.querySelector("#salutation");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    // display error message for First Name
    if (errors.firstName) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.firstName;
        const element = document.querySelector("#firstName");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    // display error message for Last Name
    if (errors.lastName) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.lastName;
        const element = document.querySelector("#lastName");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    // display error message for Street
    if (errors.street) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.street;
        const element = document.querySelector("#street");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    // display error message for City
    if (errors.city) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.city;
        const element = document.querySelector("#city");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    
    // display error message for Country
    if (errors.country) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.country;
        const element = document.querySelector("#country");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    // display error message for Email
    if (errors.email) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.email;
        const element = document.querySelector("#email");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    // display error message for Telephone
    if (errors.telephone) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.telephone;
        const element = document.querySelector("#telephone");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    // display error message for Company
    if (errors.company) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.company;
        const element = document.querySelector("#company");
        element.classList.add("invalid");
        element.after(errContainer);
    }

    // display error message for Message
    if (errors.message) {
        const errContainer = document.createElement("span");
        errContainer.innerHTML = errors.message;
        const element = document.querySelector("#message");
        element.classList.add("invalid");
        element.after(errContainer);
    }
}