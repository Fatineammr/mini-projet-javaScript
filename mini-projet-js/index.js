let reservations = [];

function hideWelcome() {

  document.querySelector("h1").style.display = "none";
  document.querySelector("p").style.display = "none";

  let buttons = document.querySelectorAll(".choiceBtn");

  buttons.forEach(btn => {
    btn.style.display = "none";
  });
}

function showClient() {

  hideWelcome();

  document.getElementById("clientLogin").classList.remove("hidden");
  document.getElementById("hotelierLogin").classList.add("hidden");
}

function showHotelier() {

  hideWelcome();

  document.getElementById("hotelierLogin").classList.remove("hidden");
  document.getElementById("clientLogin").classList.add("hidden");
}

function clientLogin() {

  let gmail = document.getElementById("gmail").value;
  let password = document.getElementById("password").value;

  if (gmail.includes("@") && password.length >= 4) {
    window.location.href = "client.html";
  }
  else {
    alert("Veuillez remplir les champs");
  }
}

function hotelierLogin() {

  let code = document.getElementById("codeHotelier").value;
  let nom = document.getElementById("nomHotelier").value;

  if (code === "HOTEL123" && nom !== "") {
    window.location.href = "hotelier.html";
  }
  else {
    alert("Code incorrect");
  }
}
function annulerReservation() {

  let confirmation = confirm("Voulez-vous annuler la réservation ?");

  if (confirmation) {

    document.querySelector("form").reset();

    document.getElementById("prixFinal").innerHTML = "";

    alert("Réservation annulée");
  }
}
function reserver(event) {

  event.preventDefault();

  let telephone = document.getElementById("telephone").value;

  if (telephone.length != 10) {

    alert("Le numéro de téléphone doit contenir 10 chiffres");
    return;

  }

  alert("Réservation réussie");
  document.querySelector("form").reset();


}
document.getElementById("telephone").addEventListener("input", function () {

  this.value = this.value.replace(/[^0-9]/g, "");

});
function calculer() {

  let categorie = document.getElementById("categorie").value;
  let jours = document.getElementById("jours").value;

  let total = categorie * jours;

  document.getElementById("prixFinal").innerHTML =
    "Prix Final : " + total + " DH";


  let liste = document.getElementById("listeReservations");

  if (liste) {

    let option = document.createElement("option");
    option.text = categorie + " DH | " + jours + " jours | " + total + " DH";
    option.value = reservations.length;

    reservations.push(option.text);
    liste.add(option);
  }
}

function afficherReservation() {

  let liste = document.getElementById("listeReservations");

  if (liste.value !== "") {
    alert(liste.value);
  }
}


