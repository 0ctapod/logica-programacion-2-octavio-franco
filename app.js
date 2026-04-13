// let temperatura_celsius = document.getElementById(inputTemperetura);


// function conversionTemperaturas(C){
//     let temperatura_kelvin = (C+273.15);
//     let temperatura_farenheit = ((C*9/5)+32);
//     return `Grados Kelvin: ${temperatura_kelvin}\nGrados Fahrenheit: ${temperatura_farenheit}`
// }

// console.log(conversionTemperaturas(temperatura_celsius));


const formulario = document.getElementById("formularioTemperatura");
const inputTemperatura = document.getElementById("inputTemperatura");
const resultado = document.getElementById("resultado");

function convertirTemperatura(celsius) {
    const kelvin = celsius + 273.15;
    const fahrenheit = (celsius * 9 / 5) + 32;

    return {
        kelvin: kelvin,
        fahrenheit: fahrenheit
    };
}

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const valorIngresado = inputTemperatura.value.trim();

    if (valorIngresado === "" || isNaN(valorIngresado)) {
        resultado.classList.remove("d-none");
        resultado.innerHTML = `
            <div class="alert alert-danger mb-0" role="alert">
                Debes ingresar un valor numérico válido.
            </div>
        `;
        inputTemperatura.value = "";
        inputTemperatura.focus();
        return;
    }

    const temperaturaCelsius = Number(valorIngresado);
    const conversion = convertirTemperatura(temperaturaCelsius);

    resultado.classList.remove("d-none");
    resultado.innerHTML = `
        <div class="card border-0 shadow-sm mt-3">
            <div class="card-body">
                <h2 class="h4 mb-3">Resultados</h2>
                <p class="mb-2"><strong>Grados Kelvin:</strong> ${conversion.kelvin.toFixed(2)}</p>
                <p class="mb-0"><strong>Grados Fahrenheit:</strong> ${conversion.fahrenheit.toFixed(2)}</p>
            </div>
        </div>
    `;

    console.log("Grados Kelvin:", conversion.kelvin.toFixed(2));
    console.log("Grados Fahrenheit:", conversion.fahrenheit.toFixed(2));
});