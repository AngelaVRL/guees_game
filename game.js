const numeroSecreto = Math.floor(Math.random() * 201) - 100;

let intento;
let intentos = 0;

while (true) {
    intento = Number(prompt("Adivina el número entre -100 y 100:"));

    if (isNaN(intento)) {
        alert("Ingresa un número válido.");
        continue;
    }

    intentos++;

    let diferencia = Math.abs(numeroSecreto - intento);

    if (intento === numeroSecreto) {
        alert(`🎉 ¡Correcto! Lo lograste en ${intentos} intentos.`);
        break;
    } else if (diferencia > 30) {
        alert("🥶 Muy frío");
    } else if (diferencia > 10) {
        alert("❄️ Frío");
    } else {
        alert("🔥 Caliente");
    }
}



