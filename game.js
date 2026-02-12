const numeroSecreto = Math.floor(Math.random() * 100) + 1;

let intento;
let intentos = 0;

alert("🎮 Bienvenido al juego 'Frío o Caliente'\nAdivina el número entre 1 y 100");

while (true) {
    intento = Number(prompt("Ingresa tu número:"));
    
    if (isNaN(intento)) {
        alert("⚠️ Por favor ingresa un número válido.");
        continue;
    }

    intentos++;

    let diferencia = Math.abs(numeroSecreto - intento);

    if (intento === numeroSecreto) {
        alert(`🎉 ¡Correcto! Adivinaste el número en ${intentos} intentos.`);
        break;
    } else if (diferencia > 30) {
        alert("🥶 ¡Muy frío!");
    } else if (diferencia > 15) {
        alert("❄️ Frío");
    } else if (diferencia > 5) {
        alert("😐 Tibio");
    } else {
        alert("🔥 ¡Muy caliente!");
    }
}


