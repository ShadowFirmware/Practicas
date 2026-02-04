// Sistema de registro de usuarios

// Almacenamiento local de registros
const registros = [];
let contador = 0;

// Configuración del sistema
const CONFIG = {
    maxRegistros: 1000
};

// Función para sanitizar texto y prevenir XSS
function sanitizarTexto(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

// Función para validar formato de CURP
function validarCURP(curp) {
    const patronCURP = /^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9A-Z][0-9]$/;
    return patronCURP.test(curp.toUpperCase());
}

// Función para validar teléfono
function validarTelefono(telefono) {
    return /^[0-9]{10}$/.test(telefono);
}

// Función para validar email
function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Función principal de inicialización
function inicializar() {
    const formulario = document.getElementById('registroForm');
    if (!formulario) {
        return;
    }
    
    formulario.addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
}

// Función para guardar un registro
function guardarRegistro() {
    // Obtener valores del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const apellido1 = document.getElementById('apellido1').value.trim();
    const apellido2 = document.getElementById('apellido2').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const curp = document.getElementById('curp').value.trim().toUpperCase();
    const email = document.getElementById('email').value.trim();
    
    // Validaciones
    if (nombre === '') {
        alert('El campo nombre es obligatorio');
        return;
    }
    
    if (apellido1 === '') {
        alert('El campo primer apellido es obligatorio');
        return;
    }
    
    if (!validarTelefono(telefono)) {
        alert('El teléfono debe tener 10 dígitos');
        return;
    }
    
    if (!validarCURP(curp)) {
        alert('El formato del CURP no es válido');
        return;
    }
    
    if (!validarEmail(email)) {
        alert('El formato del email no es válido');
        return;
    }
    
    // Crear objeto de registro
    const nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: `${nombre} ${apellido1} ${apellido2}`,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString()
    };
    
    // Validar límite de registros
    if (registros.length >= CONFIG.maxRegistros) {
        alert('Se ha alcanzado el límite máximo de registros');
        return;
    }
    
    // Agregar al arreglo
    registros.push(nuevoRegistro);
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    // Simulación de envío a servidor
    enviarAServidor(nuevoRegistro);
}

// Función para agregar fila a la tabla (sanitizada para prevenir XSS)
function agregarFilaTabla(registro) {
    const tabla = document.getElementById('tablaRegistros');
    if (!tabla) {
        return;
    }
    
    // Crear elementos DOM en lugar de usar innerHTML
    const nuevaFila = document.createElement('tr');
    
    const celdaNombre = document.createElement('td');
    celdaNombre.textContent = registro.nombreCompleto;
    
    const celdaTelefono = document.createElement('td');
    celdaTelefono.textContent = registro.telefono;
    
    const celdaCURP = document.createElement('td');
    celdaCURP.textContent = registro.curp;
    
    const celdaEmail = document.createElement('td');
    celdaEmail.textContent = registro.email;
    
    nuevaFila.appendChild(celdaNombre);
    nuevaFila.appendChild(celdaTelefono);
    nuevaFila.appendChild(celdaCURP);
    nuevaFila.appendChild(celdaEmail);
    
    tabla.appendChild(nuevaFila);
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    // En producción, esto debería usar fetch() con configuración desde variables de entorno
    try {
        // Simulación de envío
        setTimeout(function() {
            // En producción: manejar respuesta del servidor aquí
        }, 1000);
    } catch (error) {
        console.error('Error al enviar datos:', error);
    }
}

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    inicializar();
});
