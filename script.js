const valor = document.getElementById("valor");
const de = document.getElementById("de");
const a = document.getElementById("a");
const boton = document.getElementById("convertir");
const resultado = document.getElementById("resultado");


function checkForm() {
    if (valor.value !== "" && de.value !== "" && a.value !== "") {
        boton.disabled = false;
        boton.classList.add("enabled");
    } else {
        boton.disabled = true;
        boton.classList.remove("enabled");
    }
}


valor.addEventListener("input", checkForm);
de.addEventListener("change", checkForm);
a.addEventListener("change", checkForm);


boton.addEventListener("click", () => {
    let v = parseFloat(valor.value);
    let from = de.value;
    let to = a.value;
    let converted;


    // Primero convertimos a Celsius
    if (from === "C") converted = v;
    if (from === "F") converted = (v - 32) * 5 / 9;
    if (from === "K") converted = v - 273.15;


    // Luego convertimos a unidad final
    if (to === "C") converted = converted;
    if (to === "F") converted = (converted * 9 / 5) + 32;
    if (to === "K") converted = converted + 273.15;


    resultado.textContent = `Resultado: ${converted.toFixed(2)}°${to}`;
});