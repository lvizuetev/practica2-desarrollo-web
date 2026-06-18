document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formulario");

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const edad = document.getElementById("edad");
    const password = document.getElementById("password");

    const genero = document.getElementsByName("genero");

    const terminos = document.getElementById("terminos");

    const mensajeExito =
        document.getElementById("mensaje-exito");

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        let valido = true;

        if (!validarNombre()) valido = false;
        if (!validarEmail()) valido = false;
        if (!validarEdad()) valido = false;
        if (!validarPassword()) valido = false;
        if (!validarGenero()) valido = false;
        if (!validarTerminos()) valido = false;

        if (valido) {

            formulario.style.display = "none";

            mensajeExito.style.display = "block";
        }
    });

    /* VALIDACIÓN EN TIEMPO REAL */

    nombre.addEventListener("blur", validarNombre);
    email.addEventListener("blur", validarEmail);
    edad.addEventListener("blur", validarEdad);
    password.addEventListener("blur", validarPassword);

    genero.forEach(opcion => {
        opcion.addEventListener(
            "change",
            validarGenero
        );
    });

    terminos.addEventListener(
        "change",
        validarTerminos
    );

    /* VALIDAR NOMBRE */

    function validarNombre() {

        const valor = nombre.value.trim();

        const regex =
            /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

        if (valor === "") {

            mostrarError(
                nombre,
                "error-nombre",
                "El nombre es obligatorio"
            );

            return false;
        }

        if (!regex.test(valor)) {

            mostrarError(
                nombre,
                "error-nombre",
                "Solo se permiten letras"
            );

            return false;
        }

        limpiarError(
            nombre,
            "error-nombre"
        );

        return true;
    }

    /* VALIDAR EMAIL */

    function validarEmail() {

        const valor = email.value.trim();

        const regex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regex.test(valor)) {

            mostrarError(
                email,
                "error-email",
                "Ingrese un email válido"
            );

            return false;
        }

        limpiarError(
            email,
            "error-email"
        );

        return true;
    }

    /* VALIDAR EDAD */

    function validarEdad() {

        const valor = parseInt(edad.value);

        if (
            isNaN(valor) ||
            valor < 18
        ) {

            mostrarError(
                edad,
                "error-edad",
                "Debe ser mayor de 18 años"
            );

            return false;
        }

        limpiarError(
            edad,
            "error-edad"
        );

        return true;
    }

    /* VALIDAR CONTRASEÑA */

    function validarPassword() {

        const valor = password.value;

        const regex =
            /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10}$/;

        if (valor === "") {

            mostrarError(
                password,
                "error-password",
                "La contraseña es obligatoria"
            );

            return false;
        }

        if (!regex.test(valor)) {

            mostrarError(
                password,
                "error-password",
                "Debe tener exactamente 10 caracteres con letras, números y símbolo"
            );

            return false;
        }

        limpiarError(
            password,
            "error-password"
        );

        return true;
    }

    /* VALIDAR GÉNERO */

    function validarGenero() {

        let seleccionado = false;

        genero.forEach(opcion => {

            if (opcion.checked) {
                seleccionado = true;
            }

        });

        if (!seleccionado) {

            document.getElementById(
                "error-genero"
            ).textContent =
                "Seleccione un género";

            return false;
        }

        document.getElementById(
            "error-genero"
        ).textContent = "";

        return true;
    }

    /* VALIDAR TÉRMINOS */

    function validarTerminos() {

        if (!terminos.checked) {

            document.getElementById(
                "error-terminos"
            ).textContent =
                "Debe aceptar los términos y condiciones";

            return false;
        }

        document.getElementById(
            "error-terminos"
        ).textContent = "";

        return true;
    }

    /* MANEJO DE ERRORES */

    function mostrarError(
        input,
        idError,
        mensaje
    ) {

        document.getElementById(
            idError
        ).textContent = mensaje;

        input.classList.add(
            "error-input"
        );

        input.classList.remove(
            "success"
        );
    }

    function limpiarError(
        input,
        idError
    ) {

        document.getElementById(
            idError
        ).textContent = "";

        input.classList.remove(
            "error-input"
        );

        input.classList.add(
            "success"
        );
    }

});