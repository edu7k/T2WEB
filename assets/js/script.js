const btnInicio = document.querySelector("#btnInicio");

btnInicio.addEventListener("click", function () {

    alert("Obrigado pelo interesse! Nossa equipe entrará em contato para ajudar na adoção.");

});


const btnSaibaMais = document.querySelector("#btnSaibaMais");

btnSaibaMais.addEventListener("click", function () {

    alert("Todos os nossos gatos são vacinados, castrados e recebem acompanhamento veterinário.");

});


const btnContato = document.querySelector("#btnContato");

btnContato.addEventListener("click", function () {

    alert("Entre em contato pelo telefone (67) 99999-9999.");

});


const cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("mouseenter", function(){

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", function(){

        card.style.transform = "translateY(0px)";

    });

});


const beneficios = document.querySelectorAll(".beneficio");

beneficios.forEach(function(beneficio){

    beneficio.addEventListener("mouseenter", function(){

        beneficio.style.transform = "scale(1.05)";

    });

    beneficio.addEventListener("mouseleave", function(){

        beneficio.style.transform = "scale(1)";

    });

});


const membros = document.querySelectorAll(".membro");

membros.forEach(function(membro){

    membro.addEventListener("mouseenter", function(){

        membro.style.transform = "translateY(-10px)";

    });

    membro.addEventListener("mouseleave", function(){

        membro.style.transform = "translateY(0px)";

    });

});







