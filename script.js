const form = document.querySelector(".forma-kontakt");

form.onsubmit = function(event) {

    const imie = document.getElementById("imie").value;
    const email = document.getElementById("email").value;
    const wiadomosc = document.getElementById("wiadomosc").value;

    if(imie == "" || email == "" || wiadomosc == "") {
        alert("Wypełnij wszystkie pola");
        event.preventDefault();
    }

};