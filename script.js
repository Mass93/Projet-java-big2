const form = document.getElementById("calculatorForm");
const errorDiv = document.getElementById("error");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    errorDiv.textContent = "";

    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);

    // Contrôle de saisie
    if (isNaN(num1) || isNaN(num2)) {
        errorDiv.textContent = "Veuillez remplir les deux champs avec des nombres valides.";
        return;
    }

    // Division par zéro
    if (num2 === 0) {
        errorDiv.textContent = "Division par zéro impossible.";
        return;
    }

    document.getElementById("somme").textContent = num1 + num2;
    document.getElementById("soustraction").textContent = num1 - num2;
    document.getElementById("produit").textContent = num1 * num2;
    document.getElementById("division").textContent = (num1 / num2).toFixed(2);
});