const form = document.getElementById('form');
const firstNameInput = document.getElementById('firstname-input');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const repeatPasswordInput = document.getElementById('repeat-password-input');
const error_mesage = document.getElementById('error-message');
form.addEventListener('submit', (e) =>{
    let errors = [];
    if (firstNameInput){
        errors = getSignupFormErrors(firstNameInput.value, emailInput.value, passwordInput.value, repeatPasswordInput.value);

    }else{
        errors = getLoginFormErrors(emailInput.value, passwordInput.value);
    }
    if (errors.length > 0){
        e.preventDefault()
        error_mesage.innerText = errors.join('. ');
    }
})

function getSignupFormErrors(firstName, email, password, repeatPassword){
    let errors = [];
    if (firstName === "" || firstName == null ){
        errors.push("First name is required");
        firstNameInput.parentElement.classList.add('incorrect');
    }
    if (email === "" || email == null ){
        errors.push("Email is required");
        emailInput.parentElement.classList.add('incorrect');
    }
    if (password === "" || password == null ){
        errors.push("Password is required");
        passwordInput.parentElement.classList.add('incorrect');
    }
    return errors;
};


const allInputs = [firstNameInput, emailInput, passwordInput, repeatPasswordInput];
allInputs.forEach((input) =>{
    input.addEventListener('input', () =>{
        if(input.parentElement.classList.contains('incorrect')){
            input.parentElement.classList.remove('incorrect');
            error_mesage.innerText = "";
        }
    })
})