const checkvalidate = (email,password)  =>{

const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
const IsPassValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/.test(password)
if(!isEmailValid)return "Email isnt Valid"
if(!IsPassValid)return "Password isnt valid"
return null;

}

export default checkvalidate