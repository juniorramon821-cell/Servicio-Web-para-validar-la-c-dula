
// ==========================================
// PROYECTO: VALIDADOR DE CEDULA DOMINICANA
// ALGORITMO: MODULO 10 (LUHN)
// LENGUAJE: JAVASCRIPT
// ==========================================


// ==========================================
// 1. OBTENER ELEMENTOS DEL HTML
// ==========================================

// Obtener el campo donde se introduce la cédula.
const campoCedula = document.getElementById("cedula");

// Obtener el botón que ejecuta la validación.
const botonValidar = document.getElementById("validar");

// Obtener el botón que limpia el formulario.
const botonLimpiar = document.getElementById("limpiar");

// Obtener el espacio donde se muestran los resultados.
const resultado = document.getElementById("resultado");


// ==========================================
// 2. FUNCION PARA VALIDAR LA CEDULA
// ==========================================

function validarCedula(cedula) {

    // Eliminar todos los caracteres que no sean números.
    // Esto permite introducir la cédula con o sin guiones.
    cedula = cedula.replace(/\D/g, "");


    // Comprobar que la cédula tenga exactamente 11 dígitos.
    // Si no cumple esta condición, se considera inválida.
    if (!/^\d{11}$/.test(cedula)) {
        return false;
    }


    // Variable que almacenará la suma de los resultados.
    let suma = 0;


    // Recorrer los primeros 10 dígitos de la cédula.
    // El último dígito es el verificador.
    for (let i = 0; i < 10; i++) {

        // Obtener el dígito de la posición actual.
        let digito = Number(cedula[i]);


        // Multiplicar alternadamente por 1 y por 2.
        // Las posiciones pares utilizan 1.
        // Las posiciones impares utilizan 2.
        let multiplicador = (i % 2 === 0) ? 1 : 2;


        // Multiplicar el dígito por el multiplicador.
        let producto = digito * multiplicador;


        // Si el resultado tiene dos cifras,
        // sumar sus dos dígitos.
        if (producto >= 10) {

            producto = Math.floor(producto / 10)
                     + (producto % 10);

        }


        // Agregar el resultado a la suma total.
        suma += producto;

    }


    // Calcular el dígito verificador esperado.
    // Se utiliza el módulo 10 para obtener el complemento.
    let digitoCalculado = (10 - (suma % 10)) % 10;


    // Obtener el último dígito de la cédula introducida.
    let digitoIngresado = Number(cedula[10]);


    // Comparar el dígito calculado con el ingresado.
    // Si son iguales, la validación matemática es correcta.
    return digitoCalculado === digitoIngresado;

}


// ==========================================
// 3. EVENTO DEL BOTON VALIDAR
// ==========================================

// Detectar cuando el usuario presiona el botón validar.
botonValidar.addEventListener("click", function() {


    // Obtener el contenido del campo de cédula.
    let cedula = campoCedula.value;


    // Eliminar los caracteres que no sean números
    // para comprobar la cantidad de dígitos.
    let cedulaNumerica = cedula.replace(/\D/g, "");


    // Comprobar que el usuario haya introducido 11 dígitos.
    if (cedulaNumerica.length !== 11) {

        // Mostrar un mensaje de error.
        resultado.textContent =
            "Error: Debes introducir exactamente 11 dígitos.";

        // Aplicar el estilo de error.
        resultado.className = "error";

        // Detener la ejecución del evento.
        return;

    }


    // Ejecutar la función que aplica el algoritmo módulo 10.
    let esValida = validarCedula(cedula);


    // Comprobar el resultado obtenido.
    if (esValida) {


        // Mostrar mensaje cuando el dígito verificador coincide.
        resultado.textContent =
            "✓ La cédula es VÁLIDA según el módulo 10.";

        // Aplicar el estilo visual de cédula válida.
        resultado.className = "valida";


    } else {


        // Mostrar mensaje cuando el dígito verificador no coincide.
        resultado.textContent =
            "✗ La cédula es INVÁLIDA según el módulo 10.";

        // Aplicar el estilo visual de cédula inválida.
        resultado.className = "invalida";

    }

});


// ==========================================
// 4. EVENTO DEL BOTON LIMPIAR
// ==========================================

// Detectar cuando el usuario presiona el botón limpiar.
botonLimpiar.addEventListener("click", function() {


    // Vaciar el campo donde se introduce la cédula.
    campoCedula.value = "";


    // Eliminar el mensaje anterior.
    resultado.textContent = "";


    // Quitar las clases visuales del resultado.
    resultado.className = "";


    // Colocar nuevamente el cursor en el campo de entrada.
    campoCedula.focus();

});


// ==========================================
// 5. CONTROLAR LOS DIGITOS DEL CAMPO
// ==========================================

// Detectar cada vez que el usuario escribe en el campo.
campoCedula.addEventListener("input", function() {


    // Eliminar cualquier carácter que no sea un número.
    let valor = this.value.replace(/\D/g, "");


    // Permitir como máximo 11 dígitos.
    this.value = valor.slice(0, 11);

});
