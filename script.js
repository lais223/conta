const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){

    let valid = true;

    const inputs = document.querySelectorAll("input");

    inputs.forEach(input => {

        const error = input.nextElementSibling;

        if(input.value.trim() === ""){
            input.classList.add("input-error");
            error.style.display = "block";
            valid = false;
        } else {
            input.classList.remove("input-error");
            error.style.display = "none";
        }

    });

    if(valid){
        alert("Cadastro realizado com sucesso!");
    }
});