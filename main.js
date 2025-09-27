
// validation FORM
var form=document.getElementById("form");
var inputName=document.getElementsByName("textName")[0];
var inputEmail=document.getElementsByName("email")[0];
var inputPassword=document.getElementsByName("password")[0];
var inputConfirmPassword=document.getElementsByName("ConfirmPassword")[0];
var errorMName=document.getElementById("spanName");
var errorMEmail=document.getElementById("spanE");
var errorMPass=document.getElementById("spanP");
var errorMconfirPassword=document.getElementById("spanconfirPassword");
form.addEventListener("submit",(event)=>{
    // validat NAME
    errorMName.innerText="";
    if(inputName.value.trim() ===""){
        event.preventDefault();
        errorMName.innerText="Please enter your name.";
       
    }else if(!isNaN(inputName.value)){
        event.preventDefault();
        errorMName.innerText="Please enter a valid string.";
      
    }else if(inputName.value.length<=1){
        event.preventDefault();
        errorMName.innerText="Please enter more than one character";
       
    }
    // Validate Email
    errorMEmail.innerText ="";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(inputEmail.value.trim() ===""){
        event.preventDefault();
        errorMEmail.innerText="Please enter your email";
    }
        else if(!emailPattern.test(inputEmail.value)){
            event.preventDefault();
            errorMEmail.innerText="Please enter your Valid Password";}
        // Validate Password
    if(inputPassword.value.trim() ===""){
        event.preventDefault();
        errorMPass.innerText="Please enter your Password.";
    
    }else if(inputPassword.value.length<=10){
        event.preventDefault();
        errorMPass.innerText="Please enter more than 10";
       
    }
    // Validate Confirm Password
    if(inputConfirmPassword.value.trim() ===""){
        event.preventDefault();
        errorMconfirPassword.innerText="Please enter your confirm Password.";
    
    }else if(inputConfirmPassword.value!==inputPassword.value){
        event.preventDefault();
        errorMconfirPassword.innerText="Please enter valid confirm Password";
       
    }
    // const name = document.getElementById('name').value;
    // const email = document.getElementById('email').value;
    // const password= document.getElementById('password').value;
    localStorage.setItem('name', inputName.value);
    localStorage.setItem('email', inputEmail.value);
    localStorage.setItem('password', inputPassword.value);

    });
