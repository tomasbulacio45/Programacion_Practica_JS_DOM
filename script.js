let alumnos = []

// Funciones
function crearAlumno(nombre, edad, notas) {
    return {
        nombre,
        edad,
        notas
    }
}

function calcularPromedio(notas) {
    let suma = notas.reduce((acc, nota) => acc + nota, 0)
    return notas.length ? (suma / notas.length).toFixed(2) : 0
}

function obtenerCondicion(promedio) {
    return promedio >= 6 ? "Aprobado" : "Desaprobado"
}

function renderAlumnos() {
    const contenedor = document.getElementById("listaAlumnos")
    contenedor.innerHTML = ""

    for (let alumno of alumnos) {
        let promedio = calcularPromedio(alumno.notas)
        let condicion = obtenerCondicion(promedio)

        let div = document.createElement("div")
        div.classList.add("alumno")
        div.classList.add(condicion.toLowerCase())

        div.innerHTML = `
            <strong>${alumno.nombre}</strong> <br>
            Edad: ${alumno.edad} <br>
            Notas: ${alumno.notas.join(", ")} <br>
            Promedio: ${promedio} <br>
            Condición: ${condicion}
        `

        contenedor.appendChild(div)
    }

    mostrarEstadisticas()
}

// Estadísticas
function mostrarEstadisticas() {
    const total = alumnos.length

    let promedios = alumnos.map(a => parseFloat(calcularPromedio(a.notas)))
    let promedioGeneral = promedios.length
        ? (promedios.reduce((a, b) => a + b, 0) / promedios.length).toFixed(2)
        : 0

    let hayDesaprobados = alumnos.some(a => calcularPromedio(a.notas) < 6)

    document.getElementById("estadisticas").innerText = `
        Total alumnos: ${total} | Promedio general: ${promedioGeneral} | 
        ¿Hay desaprobados?: ${hayDesaprobados ? "Sí" : "No"}
    `
}

// Evento de envío del formulario
document.getElementById("formAlumno").addEventListener("submit", function(e) {
    e.preventDefault()

    const nombre = document.getElementById("nombre").value.trim()
    const edad = parseInt(document.getElementById("edad").value)
    const notasInput = document.getElementById("notas").value

    let error = ""

    // Validaciones
    if (!nombre) error = "El nombre es obligatorio"
    else if (!edad || edad <= 0) error = "Edad inválida"
    
    let notas = notasInput.split(",")
        .map(n => parseFloat(n))
        .filter(n => !isNaN(n))

    if (notas.length === 0) error = "Ingresar al menos una nota válida"

    if (error) {
        document.getElementById("error").innerText = error
        return
    }

    document.getElementById("error").innerText = ""

    let alumno = crearAlumno(nombre, edad, notas)
    alumnos.push(alumno)

    this.reset()
    renderAlumnos()
})
