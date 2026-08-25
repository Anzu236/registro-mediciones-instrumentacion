# Sistema de Registro de Mediciones - Versión 1.0

Aplicación de consola desarrollada en JavaScript para registrar y analizar mediciones de instrumentos industriales. Permite almacenar tags, valores, unidades y límites operacionales, y determina automáticamente si cada medición se encuentra normal, en alarma baja o en alarma alta.

## Funcionalidades

- Registrar mediciones.
- Mostrar todas las mediciones.
- Buscar una medición por tag.
- Filtrar mediciones en alarma.
- Mostrar un resumen operacional.
- Calcular estadísticas por unidad.
- Validar textos, números, límites y opciones del menú.

## Cómo ejecutar el proyecto

1. Abre esta carpeta en Visual Studio Code.
2. Ejecuta `index.html` con Live Server o ábrelo directamente en el navegador.
3. Presiona `F12` y selecciona la pestaña **Consola**.
4. Utiliza el menú emergente para operar la aplicación.

No requiere instalaciones ni dependencias.

## Menú

1. Registrar medición.
2. Mostrar mediciones.
3. Buscar medición por tag.
4. Mostrar alarmas.
5. Mostrar resumen.
6. Mostrar estadísticas.
7. Salir.

## Estados

- **ALARMA BAJA:** valor menor que el límite mínimo.
- **NORMAL:** valor comprendido entre ambos límites, incluidos los límites.
- **ALARMA ALTA:** valor mayor que el límite máximo.

## Datos de prueba sugeridos

| Tag | Valor | Unidad | Mínimo | Máximo | Resultado |
| --- | ---: | --- | ---: | ---: | --- |
| LT-01 | 30 | % | 20 | 80 | NORMAL |
| LT-02 | 90 | % | 20 | 80 | ALARMA ALTA |
| LT-03 | 10 | % | 20 | 80 | ALARMA BAJA |

Con estos datos, el promedio es `43,33 %` y el porcentaje de alarmas es `66,67 %`.

## Conceptos aplicados

- Variables `const` y `let`.
- Entrada mediante `prompt()` y mensajes mediante `alert()`.
- Condicionales `if`, `else if`, `else` y `switch`.
- Ciclos `while`, `for...of` y `forEach()`.
- Funciones con parámetros y retorno.
- Arreglos y objetos.
- Métodos `push()`, `find()`, `filter()` y `map()`.
- Validaciones de entrada.
- Organización modular y comentarios explicativos.

## Estructura

```text
proyecto_registro_mediciones_v1/
├── index.html
├── app.js
├── README.md
├── documentacion/
│   ├── Informe_Proyecto_Registro_Mediciones.docx
│   └── Informe_Proyecto_Registro_Mediciones.pdf
└── evidencias/
    ├── 01-menu-principal.png
    └── ...
```

## Autoría

Proyecto realizado por **Angélica Peña** para la evaluación del Módulo 3: Fundamentos de programación en JavaScript.
