"use strict";

// ======================================
// INFORMACIÓN DEL SISTEMA
// ======================================

const sistema = {
    nombre: "Sistema de Registro de Mediciones",
    version: "1.0",
    area: "Instrumentación industrial",

    mostrarInformacion() {
        console.log("===== INFORMACIÓN DEL SISTEMA =====");
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Versión: ${this.version}`);
        console.log(`Área: ${this.area}`);
    }
};

const mediciones = [];

sistema.mostrarInformacion();


// ======================================
// FUNCIONES DE VALIDACIÓN
// ======================================

function solicitarTexto(mensaje) {
    while (true) {
        const entrada = prompt(mensaje);

        if (entrada === null) {
            return null;
        }

        const texto = entrada.trim();

        if (texto !== "") {
            return texto;
        }

        alert("El dato no puede quedar vacío.");
    }
}

function solicitarNumero(mensaje) {
    while (true) {
        const entrada = prompt(mensaje);

        if (entrada === null) {
            return null;
        }

        const numero = Number(entrada);

        if (entrada.trim() !== "" && Number.isFinite(numero)) {
            return numero;
        }

        alert("Debe ingresar un valor numérico válido.");
    }
}

function normalizarTag(tag) {
    return tag.trim().toUpperCase();
}


// ======================================
// ESTADO DE LA MEDICIÓN
// ======================================

function determinarEstado(valor, limiteMinimo, limiteMaximo) {
    if (valor < limiteMinimo) {
        return "ALARMA BAJA";
    } else if (valor > limiteMaximo) {
        return "ALARMA ALTA";
    } else {
        return "NORMAL";
    }
}


// ======================================
// REGISTRAR UNA MEDICIÓN
// ======================================

function registrarMedicion() {
    const tagIngresado = solicitarTexto("Ingrese el tag del instrumento:");
    if (tagIngresado === null) return;

    const tag = normalizarTag(tagIngresado);

    const tagExistente = mediciones.find(
        (medicion) => medicion.tag === tag
    );

    if (tagExistente) {
        alert(`El tag ${tag} ya se encuentra registrado.`);
        return;
    }

    const valor = solicitarNumero("Ingrese el valor medido:");
    if (valor === null) return;

    const unidad = solicitarTexto("Ingrese la unidad de medida (%, bar, °C, etc.):");
    if (unidad === null) return;

    const limiteMinimo = solicitarNumero("Ingrese el límite mínimo:");
    if (limiteMinimo === null) return;

    const limiteMaximo = solicitarNumero("Ingrese el límite máximo:");
    if (limiteMaximo === null) return;

    if (limiteMaximo <= limiteMinimo) {
        alert("El límite máximo debe ser mayor que el límite mínimo.");
        return;
    }

    const estado = determinarEstado(valor, limiteMinimo, limiteMaximo);

    const medicion = {
        tag,
        valor,
        unidad,
        limiteMinimo,
        limiteMaximo,
        estado
    };

    mediciones.push(medicion);

    console.log("===== MEDICIÓN REGISTRADA =====");
    console.log(`Tag: ${medicion.tag}`);
    console.log(`Valor: ${medicion.valor} ${medicion.unidad}`);
    console.log(`Límite mínimo: ${medicion.limiteMinimo} ${medicion.unidad}`);
    console.log(`Límite máximo: ${medicion.limiteMaximo} ${medicion.unidad}`);
    console.log(`Estado: ${medicion.estado}`);

    alert(`Medición de ${medicion.tag} registrada correctamente.`);
}


// ======================================
// MOSTRAR TODAS LAS MEDICIONES
// ======================================

function mostrarMediciones() {
    if (mediciones.length === 0) {
        alert("No existen mediciones registradas.");
        return;
    }

    console.log("===== LISTADO DE MEDICIONES =====");

    mediciones.forEach((medicion, indice) => {
        console.log(
            `${indice + 1} - ${medicion.tag}: ${medicion.valor} ` +
            `${medicion.unidad} - ${medicion.estado}`
        );
    });

    console.table(mediciones);
    alert(`Se mostraron ${mediciones.length} mediciones en la consola.`);
}


// ======================================
// BUSCAR POR TAG
// ======================================

function buscarMedicionPorTag() {
    if (mediciones.length === 0) {
        alert("No existen mediciones registradas.");
        return;
    }

    const tagIngresado = solicitarTexto("Ingrese el tag que desea buscar:");
    if (tagIngresado === null) return;

    const tag = normalizarTag(tagIngresado);
    const medicionEncontrada = mediciones.find(
        (medicion) => medicion.tag === tag
    );

    if (!medicionEncontrada) {
        alert(`No se encontró una medición con el tag ${tag}.`);
        return;
    }

    console.log("===== MEDICIÓN ENCONTRADA =====");
    console.table([medicionEncontrada]);

    alert(
        "MEDICIÓN ENCONTRADA\n\n" +
        `Tag: ${medicionEncontrada.tag}\n` +
        `Valor: ${medicionEncontrada.valor} ${medicionEncontrada.unidad}\n` +
        `Estado: ${medicionEncontrada.estado}`
    );
}


// ======================================
// MOSTRAR ALARMAS
// ======================================

function mostrarAlarmas() {
    const medicionesEnAlarma = mediciones.filter(
        (medicion) => medicion.estado !== "NORMAL"
    );

    if (medicionesEnAlarma.length === 0) {
        alert("No existen mediciones en alarma.");
        return;
    }

    console.log("===== MEDICIONES EN ALARMA =====");
    console.table(medicionesEnAlarma);

    alert(`Se encontraron ${medicionesEnAlarma.length} mediciones en alarma.`);
}


// ======================================
// RESUMEN OPERACIONAL
// ======================================

function mostrarResumen() {
    if (mediciones.length === 0) {
        alert("No existen mediciones registradas.");
        return;
    }

    let normales = 0;
    let alarmasBajas = 0;
    let alarmasAltas = 0;

    for (const medicion of mediciones) {
        switch (medicion.estado) {
            case "NORMAL":
                normales++;
                break;
            case "ALARMA BAJA":
                alarmasBajas++;
                break;
            case "ALARMA ALTA":
                alarmasAltas++;
                break;
        }
    }

    console.log("===== RESUMEN OPERACIONAL =====");
    console.log(`Total de mediciones: ${mediciones.length}`);
    console.log(`Mediciones normales: ${normales}`);
    console.log(`Alarmas bajas: ${alarmasBajas}`);
    console.log(`Alarmas altas: ${alarmasAltas}`);

    alert(
        "RESUMEN OPERACIONAL\n\n" +
        `Total: ${mediciones.length}\n` +
        `Normales: ${normales}\n` +
        `Alarmas bajas: ${alarmasBajas}\n` +
        `Alarmas altas: ${alarmasAltas}`
    );
}


// ======================================
// ESTADÍSTICAS POR UNIDAD
// ======================================

function mostrarEstadisticas() {
    if (mediciones.length === 0) {
        alert("No existen mediciones registradas.");
        return;
    }

    const unidadIngresada = solicitarTexto(
        "Ingrese la unidad que desea analizar (%, bar, °C, etc.):"
    );
    if (unidadIngresada === null) return;

    const medicionesDeUnidad = mediciones.filter(
        (medicion) => medicion.unidad.toLowerCase() === unidadIngresada.toLowerCase()
    );

    if (medicionesDeUnidad.length === 0) {
        alert(`No existen mediciones registradas en ${unidadIngresada}.`);
        return;
    }

    const valores = medicionesDeUnidad.map((medicion) => medicion.valor);
    let suma = 0;

    for (const valor of valores) {
        suma += valor;
    }

    const promedio = suma / valores.length;
    const minimo = Math.min(...valores);
    const maximo = Math.max(...valores);
    const cantidadAlarmas = medicionesDeUnidad.filter(
        (medicion) => medicion.estado !== "NORMAL"
    ).length;
    const porcentajeAlarmas = cantidadAlarmas * 100 / medicionesDeUnidad.length;

    console.log("===== ESTADÍSTICAS =====");
    console.log(`Unidad analizada: ${unidadIngresada}`);
    console.log(`Cantidad de mediciones: ${medicionesDeUnidad.length}`);
    console.log(`Promedio: ${promedio.toFixed(2)} ${unidadIngresada}`);
    console.log(`Valor mínimo: ${minimo} ${unidadIngresada}`);
    console.log(`Valor máximo: ${maximo} ${unidadIngresada}`);
    console.log(`Porcentaje de alarmas: ${porcentajeAlarmas.toFixed(2)}%`);

    alert(
        `ESTADÍSTICAS DE ${unidadIngresada}\n\n` +
        `Cantidad: ${medicionesDeUnidad.length}\n` +
        `Promedio: ${promedio.toFixed(2)} ${unidadIngresada}\n` +
        `Mínimo: ${minimo} ${unidadIngresada}\n` +
        `Máximo: ${maximo} ${unidadIngresada}\n` +
        `Porcentaje de alarmas: ${porcentajeAlarmas.toFixed(2)}%`
    );
}


// ======================================
// MENÚ PRINCIPAL
// ======================================

function ejecutarSistema() {
    let continuar = true;

    while (continuar) {
        const opcion = prompt(
            "SISTEMA DE MEDICIONES\n\n" +
            "1. Registrar medición\n" +
            "2. Mostrar mediciones\n" +
            "3. Buscar medición por tag\n" +
            "4. Mostrar alarmas\n" +
            "5. Mostrar resumen\n" +
            "6. Mostrar estadísticas\n" +
            "7. Salir\n\n" +
            "Seleccione una opción:"
        );

        if (opcion === null) {
            continuar = false;
            alert("Sistema finalizado correctamente.");
            continue;
        }

        switch (opcion.trim()) {
            case "1":
                registrarMedicion();
                break;
            case "2":
                mostrarMediciones();
                break;
            case "3":
                buscarMedicionPorTag();
                break;
            case "4":
                mostrarAlarmas();
                break;
            case "5":
                mostrarResumen();
                break;
            case "6":
                mostrarEstadisticas();
                break;
            case "7":
                continuar = false;
                alert("Sistema finalizado correctamente.");
                break;
            default:
                alert("Opción inválida. Seleccione una opción del 1 al 7.");
        }
    }
}

ejecutarSistema();
