// Inicializar animaciones
new WOW().init();

// Base de datos de servicios realistas
const servicios = [
    // ===============================
    // SERVICIOS PRINCIPALES
    // ===============================
    { id: 1, categoria: 'servicio', descripcion: "Mantenimiento Industrial Preventivo", precioUnitario: 850.00, unidad: "DÍA", info: "Mantenimiento programado de maquinaria industrial" },
    { id: 2, categoria: 'servicio', descripcion: "Reparación de Maquinaria Industrial", precioUnitario: 1200.00, unidad: "DÍA", info: "Diagnóstico técnico y reparación especializada" },
    { id: 3, categoria: 'servicio', descripcion: "Limpieza Industrial de Plantas", precioUnitario: 650.00, unidad: "DÍA", info: "Limpieza técnica especializada" },
    { id: 4, categoria: 'servicio', descripcion: "Montaje de Equipos Industriales", precioUnitario: 950.00, unidad: "DÍA", info: "Instalación y alineamiento de equipos" },
    { id: 5, categoria: 'servicio', descripcion: "Construcción de Estructuras Metálicas", precioUnitario: 1800.00, unidad: "PROYECTO", info: "Fabricación e instalación estructural" },
    { id: 6, categoria: 'servicio', descripcion: "Instalación de Sistemas de Seguridad Industrial", precioUnitario: 750.00, unidad: "DÍA", info: "Sistemas de protección y señalización" },
    { id: 7, categoria: 'servicio', descripcion: "Pintura Industrial", precioUnitario: 500.00, unidad: "DÍA", info: "Pintura anticorrosiva e industrial" },
    { id: 8, categoria: 'servicio', descripcion: "Proyectos Especiales Industriales", precioUnitario: 2500.00, unidad: "PROYECTO", info: "Gestión integral de proyectos especiales" },

    // ===============================
    // INSUMOS Y GASTOS FRECUENTES
    // ===============================
    { id: 9, categoria: 'insumo', descripcion: "EPP Básico (Equipo de Protección Personal)", precioUnitario: 40.00, unidad: "UNIDAD", info: "Casco, guantes, lentes y chaleco" },
    { id: 10, categoria: 'insumo', descripcion: "Alquiler de Taladro Percutor", precioUnitario: 50.00, unidad: "DÍA", info: "Herramienta eléctrica especializada" },
    { id: 11, categoria: 'insumo', descripcion: "Alquiler de Amoladora", precioUnitario: 60.00, unidad: "DÍA", info: "Equipo de corte y desbaste" },
    { id: 12, categoria: 'insumo', descripcion: "Alquiler de Máquina de Soldar", precioUnitario: 80.00, unidad: "DÍA", info: "Equipo de soldadura industrial" },
    { id: 13, categoria: 'insumo', descripcion: "Transporte de Equipos y Personal", precioUnitario: 200.00, unidad: "VIAJE", info: "Movilización logística" },
    { id: 14, categoria: 'insumo', descripcion: "Materiales Varios", precioUnitario: 100.00, unidad: "LOTE", info: "Materiales básicos de apoyo" },
    { id: 15, categoria: 'insumo', descripcion: "Consumibles Varios", precioUnitario: 75.00, unidad: "LOTE", info: "Consumibles generales de trabajo" },

    // ===============================
    // MANO DE OBRA (HORAS NORMALES)
    // ===============================
    { id: 16, categoria: 'mano_obra', descripcion: "Mano de Obra - Seguridad", precioUnitario: 25.00, unidad: "HORA", info: "Personal especializado en seguridad industrial" },
    { id: 17, categoria: 'mano_obra', descripcion: "Mano de Obra - Residente", precioUnitario: 23.00, unidad: "HORA", info: "Supervisor / Residente de obra" },
    { id: 18, categoria: 'mano_obra', descripcion: "Mano de Obra - Mecánico Industrial", precioUnitario: 20.00, unidad: "HORA", info: "Mecánico industrial calificado" },
    { id: 19, categoria: 'mano_obra', descripcion: "Mano de Obra - Soldador Certificado", precioUnitario: 23.00, unidad: "HORA", info: "Soldador calificado" },

    // ===============================
    // HORAS EXTRAS 25%
    // ===============================
    { id: 20, categoria: 'mano_obra', descripcion: "Hora Extra 25% - Seguridad", precioUnitario: 31.25, unidad: "HORA", info: "Hora extra con recargo del 25%" },
    { id: 21, categoria: 'mano_obra', descripcion: "Hora Extra 25% - Residente", precioUnitario: 28.75, unidad: "HORA", info: "Hora extra con recargo del 25%" },
    { id: 22, categoria: 'mano_obra', descripcion: "Hora Extra 25% - Soldador", precioUnitario: 28.75, unidad: "HORA", info: "Hora extra con recargo del 25%" },
    { id: 23, categoria: 'mano_obra', descripcion: "Hora Extra 25% - Mecánico", precioUnitario: 25.00, unidad: "HORA", info: "Hora extra con recargo del 25%" },

    // ===============================
    // HORAS EXTRAS 35%
    // ===============================
    { id: 24, categoria: 'mano_obra', descripcion: "Hora Extra 35% - Seguridad", precioUnitario: 33.75, unidad: "HORA", info: "Hora extra con recargo del 35%" },
    { id: 25, categoria: 'mano_obra', descripcion: "Hora Extra 35% - Residente", precioUnitario: 31.05, unidad: "HORA", info: "Hora extra con recargo del 35%" },
    { id: 26, categoria: 'mano_obra', descripcion: "Hora Extra 35% - Soldador", precioUnitario: 31.05, unidad: "HORA", info: "Hora extra con recargo del 35%" },
    { id: 27, categoria: 'mano_obra', descripcion: "Hora Extra 35% - Mecánico", precioUnitario: 27.00, unidad: "HORA", info: "Hora extra con recargo del 35%" },

    // ===============================
    // MANTENIMIENTOS Y TRABAJOS ESPECIALIZADOS
    // ===============================
    { id: 28, categoria: 'servicio', descripcion: "Mantenimiento de Lavadoras Industriales", precioUnitario: 480.00, unidad: "SERVICIO", info: "Mantenimiento mecánico y eléctrico" },
    { id: 29, categoria: 'servicio', descripcion: "Mantenimiento de Lavadoras Domésticas", precioUnitario: 280.00, unidad: "SERVICIO", info: "Diagnóstico y corrección básica" },
    { id: 30, categoria: 'servicio', descripcion: "Mantenimiento Eléctrico Industrial", precioUnitario: 900.00, unidad: "DÍA", info: "Tableros, motores y sistemas eléctricos" },
    { id: 31, categoria: 'servicio', descripcion: "Mantenimiento Mecánico General", precioUnitario: 850.00, unidad: "DÍA", info: "Ajustes, desmontaje y alineación" },

    // ===============================
    // TRABAJOS DE TALLER Y SOLDADURA
    // ===============================
    { id: 32, categoria: 'servicio', descripcion: "Fabricación de Puertas Metálicas", precioUnitario: 650.00, unidad: "UNIDAD", info: "Fabricación en acero al carbono" },
    { id: 33, categoria: 'servicio', descripcion: "Fabricación de Escaleras Metálicas", precioUnitario: 1800.00, unidad: "PROYECTO", info: "Diseño, fabricación e instalación" },
    { id: 34, categoria: 'servicio', descripcion: "Fabricación de Parrillas de Acero Inoxidable", precioUnitario: 950.00, unidad: "UNIDAD", info: "Soldadura TIG con argón" },
    { id: 35, categoria: 'servicio', descripcion: "Fabricación de Hornos Metálicos", precioUnitario: 2200.00, unidad: "PROYECTO", info: "Estructura metálica con aislamiento térmico" },
    { id: 36, categoria: 'servicio', descripcion: "Soldadura MIG/MAG", precioUnitario: 120.00, unidad: "METRO", info: "Soldadura estructural en acero" },
    { id: 37, categoria: 'servicio', descripcion: "Soldadura Eléctrica (SMAW)", precioUnitario: 100.00, unidad: "METRO", info: "Soldadura general y refuerzos" },
    { id: 38, categoria: 'servicio', descripcion: "Soldadura TIG (Argón)", precioUnitario: 160.00, unidad: "METRO", info: "Alta precisión en acero inoxidable" },

    // ===============================
    // EPP E INSUMOS ESPECIALIZADOS
    // ===============================
    { id: 39, categoria: 'insumo', descripcion: "EPP Especializado para Soldadura", precioUnitario: 120.00, unidad: "LOTE", info: "Máscara, guantes, mandil y protección facial" },
    { id: 40, categoria: 'insumo', descripcion: "EPP para Trabajos Eléctricos", precioUnitario: 150.00, unidad: "LOTE", info: "Protección dieléctrica completa" },
    { id: 41, categoria: 'insumo', descripcion: "Gases para Soldadura TIG/MIG", precioUnitario: 180.00, unidad: "CARGA", info: "Argón o mezcla MIG" },
    { id: 42, categoria: 'insumo', descripcion: "Discos, Electrodos y Aportes de Soldadura", precioUnitario: 130.00, unidad: "LOTE", info: "Consumibles especializados" }
];

// Variables globales
let quoteItems = [];
let subtotal = 0;
let gastosGenerales = 0;
let utilidad = 0;
let valorVenta = 0;
let igv = 0;
let totalGeneral = 0;
let currentStep = 1;
let quotationNumber = generateQuotationNumber();
let clientData = {};

// Generar número de cotización único
function generateQuotationNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    return `WINS-${year}${month}${day}-${random}`;
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
    // Inicializar select de servicios
    initializeServiceSelect();
    
    // Establecer número de cotización inicial
    document.getElementById('finalRefNumber').textContent = quotationNumber;
    
    // Event Listeners para navegación de pasos
    document.getElementById('nextStepBtn').addEventListener('click', nextStep);
    document.getElementById('prevStepBtn').addEventListener('click', prevStep);
    
    // Event Listeners para cotizador
    document.getElementById('addServiceBtn').addEventListener('click', addService);
    document.getElementById('clearQuoteBtn').addEventListener('click', clearQuote);
    document.getElementById('finalizeQuoteBtn').addEventListener('click', finalizeQuote);
    
    // Event Listeners para modal
    document.getElementById('sendWhatsAppBtn').addEventListener('click', sendWhatsApp);
    document.getElementById('sendEmailBtn').addEventListener('click', sendEmail);
    document.getElementById('downloadPDFBtn').addEventListener('click', generatePDF);
    document.getElementById('downloadExcelBtn').addEventListener('click', generateExcel);
    
    // Actualizar etiqueta del nombre según tipo de cliente
    document.getElementById('clientType').addEventListener('change', function() {
        const label = document.querySelector('[for="clientName"]');
        if (this.value === 'persona_natural') {
            label.textContent = 'Nombres Completos *';
            document.getElementById('clientName').placeholder = 'Ej: Juan Pérez Rodríguez';
        } else {
            label.textContent = 'Razón Social o Nombre *';
            document.getElementById('clientName').placeholder = 'Ej: Cervecerías Backus S.A.A';
        }
    });
    
    // Permitir Enter para agregar servicio
    document.getElementById('serviceQuantity').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addService();
        }
    });
});

// Inicializar select de servicios
function initializeServiceSelect() {
    const serviceSelect = document.getElementById('serviceSelect');
    
    const grupos = {
        'servicio': '🔧 Servicios Principales',
        'insumo': '📦 Insumos y Equipos',
        'mano_obra': '👷 Mano de Obra'
    };
    
    for (const [categoria, nombreGrupo] of Object.entries(grupos)) {
        const optgroup = document.createElement('optgroup');
        optgroup.label = nombreGrupo;
        
        servicios
            .filter(servicio => servicio.categoria === categoria)
            .forEach(servicio => {
                const option = document.createElement('option');
                option.value = servicio.id;
                option.textContent = `${servicio.descripcion} - S/. ${servicio.precioUnitario.toFixed(2)}/${servicio.unidad}`;
                option.title = servicio.info;
                optgroup.appendChild(option);
            });
        
        serviceSelect.appendChild(optgroup);
    }
}

// Navegación entre pasos
function nextStep() {
    if (!validateStep1()) {
        showAlert('Por favor, complete todos los campos requeridos correctamente', 'error');
        return;
    }
    
    // Guardar datos del cliente
    saveClientData();
    
    // Actualizar resumen del cliente
    updateClientSummary();
    
    // Cambiar a paso 2
    document.getElementById('step1-content').style.display = 'none';
    document.getElementById('step2-content').style.display = 'block';
    
    // Actualizar indicador de pasos
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step1').classList.add('completed');
    document.getElementById('step2').classList.add('active');
    
    currentStep = 2;
}

function prevStep() {
    // Volver a paso 1
    document.getElementById('step1-content').style.display = 'block';
    document.getElementById('step2-content').style.display = 'none';
    
    // Actualizar indicador de pasos
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step1').classList.remove('completed');
    document.getElementById('step1').classList.add('active');
    
    currentStep = 1;
}

// Validar paso 1
function validateStep1() {
    const form = document.getElementById('clientForm');
    let isValid = true;

    // Remover clases de error previas
    const errorFields = form.querySelectorAll('.is-invalid');
    errorFields.forEach(field => field.classList.remove('is-invalid'));

    // Validar campos requeridos
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('is-invalid');
            isValid = false;
        }
    });

    // Validar email
    const emailField = document.getElementById('clientEmail');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value && !emailRegex.test(emailField.value)) {
        emailField.classList.add('is-invalid');
        isValid = false;
    }

    // Validar documento según tipo
    const docType = document.getElementById('docType').value;
    const docNumber = document.getElementById('docNumber').value;
    const docField = document.getElementById('docNumber');

    if (docType === 'RUC' && !/^\d{11}$/.test(docNumber)) {
        docField.classList.add('is-invalid');
        isValid = false;
    } else if (docType === 'DNI' && !/^\d{8}$/.test(docNumber)) {
        docField.classList.add('is-invalid');
        isValid = false;
    }

    // Validar teléfono
    const phoneField = document.getElementById('clientPhone');
    const phoneRegex = /^[0-9]{9}$/;
    const phoneNumber = phoneField.value.replace(/\s/g, '');
    
    if (!phoneRegex.test(phoneNumber)) {
        phoneField.classList.add('is-invalid');
        isValid = false;
    }

    return isValid;
}

// Guardar datos del cliente
function saveClientData() {
    clientData = {
        clientType: document.getElementById('clientType').value,
        clientName: document.getElementById('clientName').value,
        docType: document.getElementById('docType').value,
        docNumber: document.getElementById('docNumber').value,
        clientPhone: document.getElementById('clientPhone').value,
        clientEmail: document.getElementById('clientEmail').value,
        projectType: document.getElementById('projectType').value,
        clientPosition: document.getElementById('clientPosition').value,
        projectDuration: document.getElementById('projectDuration').value,
        teamSize: document.getElementById('teamSize').value,
        projectDescription: document.getElementById('projectDescription').value
    };
}

// Actualizar resumen del cliente
function updateClientSummary() {
    const clientSummary = document.getElementById('clientSummary');
    const projectSummary = document.getElementById('projectSummary');
    
    clientSummary.innerHTML = `
        ${clientData.clientName} | ${clientData.docType}: ${clientData.docNumber} | 
        Tel: ${clientData.clientPhone} | Email: ${clientData.clientEmail}
    `;
    
    projectSummary.innerHTML = `
        ${getProjectTypeText(clientData.projectType)} | 
        ${clientData.projectDuration ? 'Duración: ' + clientData.projectDuration.replace('-', ' a ') + ' días | ' : ''}
        ${clientData.teamSize ? 'Personal: ' + clientData.teamSize.replace('-', ' a ').replace('_', ' ') + ' | ' : ''}
        Cargo: ${getClientPositionText(clientData.clientPosition)}
    `;
}

// Función para agregar servicio
function addService() {
    const serviceSelect = document.getElementById('serviceSelect');
    const quantityInput = document.getElementById('serviceQuantity');

    if (serviceSelect.value === "") {
        showAlert('Por favor, seleccione un servicio de la lista', 'warning');
        return;
    }

    const serviceId = parseInt(serviceSelect.value);
    const servicio = servicios.find(s => s.id === serviceId);
    const cantidad = parseInt(quantityInput.value) || 1;

    if (!servicio) {
        showAlert('Servicio no encontrado', 'error');
        return;
    }

    if (cantidad < 1) {
        showAlert('La cantidad debe ser al menos 1', 'error');
        quantityInput.value = 1;
        return;
    }

    // Verificar si el servicio ya existe en la cotización
    const existingIndex = quoteItems.findIndex(item => item.id === servicio.id);

    if (existingIndex !== -1) {
        // Si ya existe, actualizar cantidad
        quoteItems[existingIndex].cantidad += cantidad;
        quoteItems[existingIndex].total = quoteItems[existingIndex].cantidad * servicio.precioUnitario;
        
        showNotification(`Se actualizó "${servicio.descripcion}" a ${quoteItems[existingIndex].cantidad} ${servicio.unidad}`, 'info');
    } else {
        // Si no existe, agregar nuevo
        quoteItems.push({
            id: servicio.id,
            descripcion: servicio.descripcion,
            categoria: servicio.categoria,
            cantidad: cantidad,
            unidad: servicio.unidad,
            precioUnitario: servicio.precioUnitario,
            info: servicio.info,
            total: cantidad * servicio.precioUnitario
        });
        
        showNotification(`Se agregó "${servicio.descripcion}" a la cotización`, 'success');
    }

    updateQuoteTable();
    quantityInput.value = 1;
    serviceSelect.focus();
}

// Función para actualizar la tabla de cotización
function updateQuoteTable() {
    const tableBody = document.getElementById('quoteTableBody');
    const emptyMessage = document.getElementById('emptyMessage');

    if (quoteItems.length === 0) {
        tableBody.innerHTML = `
            <tr id="emptyMessage">
                <td colspan="6" class="text-center py-5">
                    <div class="empty-state">
                        <i class="fas fa-receipt fa-3x text-muted mb-3"></i>
                        <p class="text-muted mb-1">No hay servicios agregados</p>
                        <small class="text-muted">Seleccione un servicio y haga clic en "Agregar"</small>
                    </div>
                </td>
            </tr>
        `;
        document.getElementById('clearQuoteBtn').style.display = 'none';
        document.getElementById('finalizeQuoteBtn').disabled = true;
    } else {
        tableBody.innerHTML = '';
        subtotal = 0;

        quoteItems.forEach((item, index) => {
            subtotal += item.total;

            const row = document.createElement('tr');
            row.className = 'align-middle';
            row.innerHTML = `
                <td class="text-center">${index + 1}</td>
                <td>
                    <div class="fw-bold small">${item.descripcion}</div>
                    <small class="text-muted d-block mt-1">${item.info}</small>
                </td>
                <td class="text-center">
                    <div class="d-flex align-items-center justify-content-center">
                        <button class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="updateQuantity(${index}, -1)" title="Reducir">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="mx-2 fw-bold">${item.cantidad}</span>
                        <button class="btn btn-sm btn-outline-secondary py-0 px-2" onclick="updateQuantity(${index}, 1)" title="Aumentar">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <small class="text-muted d-block mt-1">${item.unidad}</small>
                </td>
                <td class="text-end fw-semibold">S/. ${item.precioUnitario.toFixed(2)}</td>
                <td class="text-end fw-bold text-primary">S/. ${item.total.toFixed(2)}</td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-danger remove-item-btn" 
                            onclick="removeItem(${index})" 
                            title="Eliminar este item">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        document.getElementById('clearQuoteBtn').style.display = 'block';
        document.getElementById('finalizeQuoteBtn').disabled = false;
    }

    // Calcular totales según el formato del CSV
    gastosGenerales = subtotal * 0.108; // 10.8%
    utilidad = subtotal * 0.15; // 15%
    valorVenta = subtotal + gastosGenerales + utilidad;
    igv = valorVenta * 0.18; // 18%
    totalGeneral = valorVenta + igv;

    // Actualizar interfaz
    document.getElementById('subtotalAmount').textContent = `S/. ${subtotal.toFixed(2)}`;
    document.getElementById('gastosGenerales').textContent = `S/. ${gastosGenerales.toFixed(2)}`;
    document.getElementById('utilidadAmount').textContent = `S/. ${utilidad.toFixed(2)}`;
    document.getElementById('valorVenta').textContent = `S/. ${valorVenta.toFixed(2)}`;
    document.getElementById('igvAmount').textContent = `S/. ${igv.toFixed(2)}`;
    document.getElementById('totalAmount').textContent = `S/. ${totalGeneral.toFixed(2)}`;
}

// Función para actualizar cantidad (disponible globalmente)
window.updateQuantity = function(index, change) {
    if (quoteItems[index]) {
        const newQuantity = quoteItems[index].cantidad + change;
        if (newQuantity >= 1) {
            quoteItems[index].cantidad = newQuantity;
            quoteItems[index].total = newQuantity * quoteItems[index].precioUnitario;
            updateQuoteTable();
            showNotification(`Cantidad actualizada: ${newQuantity}`, 'info');
        }
    }
};

// Función para eliminar un ítem (disponible globalmente)
window.removeItem = function(index) {
    Swal.fire({
        title: '¿Eliminar este item?',
        html: `¿Está seguro de eliminar <strong>${quoteItems[index].descripcion}</strong>?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            const removedItem = quoteItems[index];
            quoteItems.splice(index, 1);
            updateQuoteTable();
            showNotification(`Se eliminó "${removedItem.descripcion}"`, 'info');
        }
    });
};

// Función para limpiar la cotización
function clearQuote() {
    if (quoteItems.length === 0) return;

    Swal.fire({
        title: '¿Limpiar cotización?',
        text: 'Se eliminarán todos los items de la cotización',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, limpiar todo',
        cancelButtonText: 'Cancelar',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            quoteItems = [];
            updateQuoteTable();
            showNotification('Cotización limpiada correctamente', 'info');
        }
    });
}

// Finalizar cotización
function finalizeQuote() {
    if (quoteItems.length === 0) {
        showAlert('Agregue al menos un servicio para finalizar la cotización', 'warning');
        return;
    }

    quotationNumber = generateQuotationNumber();
    document.getElementById('finalRefNumber').textContent = quotationNumber;
    
    $('#confirmationModal').modal('show');
    
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step2').classList.add('completed');
    document.getElementById('step3').classList.add('active');
}

// Función para mostrar alertas
function showAlert(message, type = 'info') {
    const icon = type === 'success' ? 'check-circle' : 
                 type === 'error' ? 'exclamation-circle' : 
                 type === 'warning' ? 'exclamation-triangle' : 'info-circle';
    
    Swal.fire({
        icon: type,
        title: type === 'error' ? 'Error' : type === 'warning' ? 'Advertencia' : 'Información',
        text: message,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
    });
}

// Función para mostrar notificación
function showNotification(message, type = 'success') {
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });
    
    Toast.fire({
        icon: type,
        title: message
    });
}

// Funciones auxiliares para obtener texto
function getClientTypeText(type) {
    const types = {
        'empresa_grande': 'Empresa Grande (+100 trabajadores)',
        'empresa_mediana': 'Empresa Mediana',
        'empresa_pequena': 'Empresa Pequeña',
        'persona_natural': 'Persona Natural'
    };
    return types[type] || type;
}

function getClientPositionText(position) {
    const positions = {
        'gerente': 'Gerente / Director',
        'jefe_mantenimiento': 'Jefe de Mantenimiento',
        'ingeniero_proyectos': 'Ingeniero de Proyectos',
        'compras_logistica': 'Compras / Logística',
        'asistente':'Asistente',
        'otro': 'Otro'
    };
    return positions[position] || position;
}

function getProjectTypeText(type) {
    const types = {
        'mantenimiento': 'Mantenimiento Industrial',
        'reparacion': 'Reparación de Maquinaria',
        'construccion': 'Construcción / Montaje',
        'proyecto_especial': 'Proyecto Especial',
        'taller': 'Trabajo en Taller',
        'entidad_gobierno': 'Trabajo para Entidad',
        'limpieza_industrial': 'Limpieza Industrial',
        'instalacion': 'Instalación de Equipos',
        'otro': 'Otro'
    };
    return types[type] || type;
}

// Enviar por WhatsApp
function sendWhatsApp() {
    // Generar PDF primero
    generatePDF();
    
    // Construir mensaje para WhatsApp
    let whatsappMessage = `*🏭 COTIZACIÓN CREADA POR SOLUCIONES INDUSTRIALES WINSAN S.A.C.*\n\n`;
    whatsappMessage += `*N° Cotización:* ${quotationNumber}\n`;
    whatsappMessage += `*Fecha:* ${new Date().toLocaleDateString('es-PE')}\n`;
    whatsappMessage += `*Cliente:* ${clientData.clientName}\n`;
    whatsappMessage += `*Proyecto:* ${getProjectTypeText(clientData.projectType)}\n`;
    whatsappMessage += `*Total:* S/. ${totalGeneral.toFixed(2)}\n\n`;
    whatsappMessage += `*RESUMEN:*\n`;
    whatsappMessage += `• Subtotal: S/. ${subtotal.toFixed(2)}\n`;
    whatsappMessage += `• Gastos Generales: S/. ${gastosGenerales.toFixed(2)}\n`;
    whatsappMessage += `• Utilidad: S/. ${utilidad.toFixed(2)}\n`;
    whatsappMessage += `• IGV: S/. ${igv.toFixed(2)}\n`;
    whatsappMessage += `• *TOTAL:* S/. ${totalGeneral.toFixed(2)}\n\n`;
    whatsappMessage += `📋 *Detalles completos en el PDF adjunto*\n\n`;
    whatsappMessage += `¡Gracias por su preferencia!`;
    
    // Abrir WhatsApp con el mensaje
    const whatsappUrl = `https://wa.me/51940858489?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    
    showNotification('Redirigiendo a WhatsApp...', 'success');
}

// Enviar por Email (simulación)
function sendEmail() {
    // Generar PDF primero
    generatePDF();
    
    // Simular envío de email
    Swal.fire({
        title: 'Enviando Email...',
        text: 'Por favor espere mientras se envía la cotización por correo',
        icon: 'info',
        showConfirmButton: false,
        allowOutsideClick: false
    });
    
    setTimeout(() => {
        Swal.fire({
            title: '¡Email enviado!',
            text: `La cotización ${quotationNumber} ha sido enviada a ${clientData.clientEmail}`,
            icon: 'success',
            confirmButtonText: 'Aceptar'
        });
    }, 2000);
}

async function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');

    // --- 1. CONFIGURACIÓN DE ESTILOS (IGUAL A LAS FOTOS) ---
    const colors = {
        blueBorder: [0, 112, 192],   // Azul Winsan
        redFill: [255, 0, 0],        // Rojo Cabeceras
        yellowFill: [255, 192, 0],   // Amarillo Subcabeceras/Totales
        textBlack: [0, 0, 0],
        white: [255, 255, 255]
    };
    
    const margin = 12;
    const pageWidth = doc.internal.pageSize.width;
    const contentWidth = pageWidth - (margin * 2);

    // --- 2. LOGICA DE CLASIFICACIÓN DE ITEMS ---
    // Agrupamos los items de la cotización según su tipo para armar las secciones
    const groups = {
        epp: [],
        equipos: [], // Alquileres
        materiales: [],
        consumibles: [],
        manoObra: [], // Normal
        extras25: [],
        extras35: [],
        otros: []
    };

    // Calculadoras de totales por grupo
    let totalEpp = 0, totalEquipos = 0, totalMateriales = 0, totalConsumibles = 0, totalManoObraTotal = 0;

    quoteItems.forEach(item => {
        const desc = item.descripcion.toLowerCase();
        const total = item.total || 0;

        // Lógica de agrupación basada en tus descripciones
        if (desc.includes('epp')) {
            groups.epp.push(item);
            totalEpp += total;
        } else if (desc.includes('alquiler') || desc.includes('taladro') || desc.includes('amoladora') || desc.includes('soldar')) {
            groups.equipos.push(item);
            totalEquipos += total;
        } else if (item.categoria === 'insumo' && (desc.includes('material') || desc.includes('pintura'))) {
            groups.materiales.push(item);
            totalMateriales += total;
        } else if (item.categoria === 'insumo' || desc.includes('consumible') || desc.includes('gas') || desc.includes('disco')) {
            groups.consumibles.push(item);
            totalConsumibles += total;
        } else if (desc.includes('hora extra 25%')) {
            groups.extras25.push(item);
            totalManoObraTotal += total;
        } else if (desc.includes('hora extra 35%')) {
            groups.extras35.push(item);
            totalManoObraTotal += total;
        } else if (item.categoria === 'mano_obra' || desc.includes('mano de obra') || desc.includes('seguridad') || desc.includes('residente') || desc.includes('soldador') || desc.includes('mecánico')) {
            groups.manoObra.push(item);
            totalManoObraTotal += total;
        } else {
            groups.otros.push(item); // Servicios generales u otros
            totalManoObraTotal += total; // Asumimos que va al coste directo principal
        }
    });

    const costoDirecto = totalEpp + totalEquipos + totalMateriales + totalConsumibles + totalManoObraTotal;

    // --- 3. DIBUJAR ENCABEZADO (Igual al anterior) ---
    const headerHeight = 42;
    doc.setDrawColor(...colors.blueBorder);
    doc.setLineWidth(1.5);
    doc.roundedRect(margin, 10, contentWidth, headerHeight, 4, 4);

    try {
        const logoImg = await loadImage('assets/images/logo/logo.png'); 
        doc.addImage(logoImg, 'PNG', margin + 4, 14, 32, 28);
    } catch (e) { /* Fallback */ }

    const centerX = margin + (contentWidth / 2) + 15;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("SOLUCIONES INDUSTRIALES WINSAN S.A.C", centerX, 18, { align: "center" });
    doc.setLineWidth(0.5);
    doc.line(centerX - 45, 19, centerX + 45, 19);
    
    doc.setFontSize(8);
    doc.text("MANTENIMIENTO, INSTALACIÓN, MONTAJES, SERVICIOS GENERALES.", centerX, 24, { align: "center" });
    doc.text("RUC: 20602401406   C.P 484428", centerX, 29, { align: "center" });
    
    doc.setTextColor(0, 0, 255);
    doc.text("SOLIND.WINSAN@gmail.com", centerX - 30, 34, { align: "center" });
    doc.setTextColor(0, 0, 0);
    doc.text("Empresarial: 940858489 -  997409580 / 990332596", centerX + 30, 34, { align: "center" });
    
    doc.setFontSize(7);
    doc.text("Dirección: Nicolás Carnero N°139 PP.JJ San Juan - MOTUPE - LAMBAYEQUE", centerX, 39, { align: "center" });

    // --- 4. BARRAS DE DATOS ---
    let yPos = 55;
    
    // Barra Proyecto
    doc.setFillColor(...colors.yellowFill);
    doc.rect(margin, yPos, contentWidth, 6, 'F');
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    const projectTitle = clientData.projectType ? clientData.projectType.toUpperCase() : "SERVICIO TÉCNICO";
    doc.text(projectTitle, pageWidth / 2, yPos + 4, { align: "center" });

    // Datos Cliente
    yPos += 10;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(`CLIENTE: ${clientData.clientName.toUpperCase()}`, margin, yPos);
    yPos += 4;


    // Barra Cotización
    yPos += 6;
    doc.setFillColor(...colors.yellowFill);
    doc.rect(margin, yPos, contentWidth, 6, 'F');
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`COTIZACION  N° ${quotationNumber}`, pageWidth / 2, yPos + 4, { align: "center" });

    // --- 5. TABLA RESUMEN (Igual a la FOTO 1) ---
    yPos += 8;
    // Cabecera Roja RESUMEN
    doc.setFillColor(...colors.redFill);
    doc.rect(margin, yPos, contentWidth, 6, 'F');
    doc.setTextColor(0, 0, 0); // Texto Negro sobre Rojo (según foto)
    doc.text("RESUMEN", pageWidth / 2, yPos + 4, { align: "center" });

    const resumenBody = [
        ['1', 'EPP', `S/. ${totalEpp.toFixed(2)}`],
        ['2', 'ALQUILER DE EQUIPOS Y HERRAMIENTAS', `S/. ${totalEquipos.toFixed(2)}`],
        ['3', 'MATERIALES', `S/. ${totalMateriales.toFixed(2)}`],
        ['4', 'CONSUMIBLES', `S/. ${totalConsumibles.toFixed(2)}`],
        ['5', 'MANO DE OBRA', `S/. ${totalManoObraTotal.toFixed(2)}`]
    ];

    doc.autoTable({
        startY: yPos + 6,
        head: [['N°', 'Descripción', 'Costo total (S/.)']],
        body: resumenBody,
        theme: 'grid',
        margin: { left: margin, right: margin },
        headStyles: {
            fillColor: colors.yellowFill,
            textColor: [0, 0, 0],
            fontStyle: 'bold',
            lineWidth: 0.1,
            lineColor: [0, 0, 0],
            halign: 'center'
        },
        bodyStyles: {
            textColor: [0, 0, 0],
            lineWidth: 0.1,
            lineColor: [0, 0, 0],
            fontSize: 8
        },
        columnStyles: {
            0: { cellWidth: 10, halign: 'center' },
            1: { cellWidth: 'auto' },
            2: { cellWidth: 25, halign: 'right' }
        }
    });

    // Total del Resumen (Barra Amarilla a la derecha)
    let finalY = doc.lastAutoTable.finalY;
    doc.autoTable({
        startY: finalY,
        body: [['TOTAL', `S/. ${costoDirecto.toFixed(2)}`]],
        margin: { left: pageWidth - 60 - margin },
        showHead: false,
        bodyStyles: {
            fillColor: colors.yellowFill,
            textColor: [0, 0, 0],
            fontStyle: 'bold',
            halign: 'right',
            lineWidth: 0.1,
            lineColor: [0, 0, 0]
        },
        columnStyles: { 0: { cellWidth: 25 }, 1: { cellWidth: 35 } }
    });

    finalY = doc.lastAutoTable.finalY + 5;

    // --- 6. TABLAS DETALLADAS (Igual a la FOTO 2) ---
    
    // Función auxiliar para dibujar tablas de detalle
    const drawDetailTable = (title, items, isLabor = false) => {
        if (items.length === 0) return;

        // Cabecera Roja de Sección
        doc.setFillColor(...colors.redFill);
        doc.rect(margin, finalY, contentWidth, 6, 'F');
        doc.setFontSize(9);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0,0,0);
        doc.text(title, pageWidth / 2, finalY + 4, { align: "center" });
        finalY += 6;

        // Mapeo de datos para columnas específicas (Cant, Dias, Horas, etc.)
        const tableBody = items.map((item, idx) => {
             // Asumimos que el objeto item tiene estas props, sino usamos defaults
             const cant = item.cantidad || 1;
             const dias = item.dias || (isLabor ? 1 : ''); 
             const horas = item.horas || (isLabor ? 8 : ''); // Default 8h para mano obra
             const hTotal = (cant * (dias || 1) * (horas || 1));
             
             if (isLabor) {
                 // Estructura: N, Desc, Cant, Dias, H-h/dia, H-h total, Costo Unit, Total
                 return [
                     idx + 1,
                     item.descripcion,
                     cant,
                     dias,
                     horas, // H-h/día
                     hTotal, // H-h total
                     item.precioUnitario.toFixed(2),
                     item.total.toFixed(2)
                 ];
             } else {
                 // Estructura Equipos: N, Desc, Cantidad, Dias, Horas, Costo Unit, Total
                 return [
                     idx + 1,
                     item.descripcion,
                     cant,
                     dias || '-',
                     horas || '-',
                     item.precioUnitario.toFixed(2),
                     item.total.toFixed(2)
                 ];
             }
        });

        const headers = isLabor 
            ? [['N°', 'Descripción', 'Cantidad', 'Días', 'H-h / día', 'H-h total', 'Costo Unitario', 'Costo total (S/.)']]
            : [['N°', 'Descripción', 'Cantidad', 'Días', 'Horas', 'Costo Unitario', 'Costo total (S/.)']];

        doc.autoTable({
            startY: finalY,
            head: headers,
            body: tableBody,
            theme: 'grid',
            margin: { left: margin, right: margin },
            headStyles: {
                fillColor: colors.yellowFill,
                textColor: [0, 0, 0],
                fontStyle: 'bold',
                lineWidth: 0.1,
                lineColor: [0, 0, 0],
                fontSize: 8,
                halign: 'center'
            },
            bodyStyles: {
                textColor: [0, 0, 0],
                lineWidth: 0.1,
                lineColor: [0, 0, 0],
                fontSize: 7,
                halign: 'center'
            },
            columnStyles: {
                1: { halign: 'left' }, // Descripción a la izquierda
                7: { halign: 'right' }, // Total
                6: { halign: 'right' } // Unitario
            }
        });
        
        // Subtotal de sección
        const subTotalSeccion = items.reduce((sum, i) => sum + i.total, 0);
        finalY = doc.lastAutoTable.finalY;
        
        doc.autoTable({
            startY: finalY,
            body: [['Sub total', `S/. ${subTotalSeccion.toFixed(2)}`]],
            margin: { left: pageWidth - 60 - margin },
            showHead: false,
            bodyStyles: {
                fillColor: colors.yellowFill,
                textColor: [0, 0, 0],
                fontStyle: 'bold',
                halign: 'right',
                lineWidth: 0.1,
                lineColor: [0, 0, 0],
                fontSize: 8
            },
            columnStyles: { 0: { cellWidth: 25 }, 1: { cellWidth: 35 } }
        });
        finalY = doc.lastAutoTable.finalY + 5; // Espacio para siguiente tabla
    };

    // Dibujamos las tablas en orden
    if (groups.equipos.length > 0) drawDetailTable("ALQUILER DE EQUIPOS Y HERRAMIENTAS", groups.equipos);
    if (groups.manoObra.length > 0) drawDetailTable("MANO DE OBRA", groups.manoObra, true);
    if (groups.extras25.length > 0) drawDetailTable("HORAS EXTRAS AL 25%", groups.extras25, true);
    if (groups.extras35.length > 0) drawDetailTable("HORAS EXTRAS AL 35%", groups.extras35, true);
    // Agrega aquí llamadas para Materiales u otros si deseas detallarlos igual

    // --- 7. PIE DE PÁGINA: GASTOS GENERALES Y UTILIDADES (CON IGV) ---
    
    // Total Directo antes de porcentajes
    doc.autoTable({
        startY: finalY,
        body: [['TOTAL', `S/. ${costoDirecto.toFixed(2)}`]],
        margin: { left: pageWidth - 60 - margin },
        showHead: false,
        bodyStyles: {
            fillColor: colors.yellowFill,
            textColor: [0, 0, 0],
            fontStyle: 'bold',
            halign: 'right',
            lineWidth: 0.1,
            lineColor: [0, 0, 0]
        },
        columnStyles: { 0: { cellWidth: 25 }, 1: { cellWidth: 35 } }
    });
    finalY = doc.lastAutoTable.finalY;

    // Tabla Porcentajes CORREGIDA
    const gastosGeneralesPdf = costoDirecto * 0.1080; // 10.80%
    const utilidadesPdf = costoDirecto * 0.15; // 15%
    const valorVentaPdf = costoDirecto + gastosGeneralesPdf + utilidadesPdf;
    const igvPdf = valorVentaPdf * 0.18; // 18% de IGV
    const totalFinalPdf = valorVentaPdf + igvPdf; // TOTAL CON IGV

    // Cabecera PORCENTAJE
    doc.autoTable({
        startY: finalY + 2,
        head: [['PORCENTAJE']],
        body: [
            ['GASTOS GENERALES', '10.80%', '', `S/. ${gastosGeneralesPdf.toFixed(2)}`],
            ['UTILIDADES', '15%', '', `S/. ${utilidadesPdf.toFixed(2)}`],
            ['VALOR DE VENTA', '', '', `S/. ${valorVentaPdf.toFixed(2)}`],
            ['IGV (18%)', '18%', '', `S/. ${igvPdf.toFixed(2)}`]
        ],
        theme: 'grid',
        margin: { left: margin },
        headStyles: {
            fillColor: colors.redFill,
            textColor: [0, 0, 0],
            halign: 'center',
            fontStyle: 'bold',
            lineWidth: 0.1,
            lineColor: [0, 0, 0]
        },
        bodyStyles: {
            textColor: [0, 0, 0],
            lineWidth: 0.1,
            lineColor: [0, 0, 0],
            fontSize: 9
        },
        columnStyles: {
            0: { cellWidth: 60 },
            1: { cellWidth: 30, halign: 'center' },
            2: { cellWidth: 'auto' },
            3: { cellWidth: 35, halign: 'right', fillColor: colors.yellowFill }
        }
    });
    
    // Subtotal de porcentajes
    finalY = doc.lastAutoTable.finalY;
    const totalPorcentajes = gastosGeneralesPdf + utilidadesPdf + igvPdf;
    
    doc.autoTable({
        startY: finalY,
        body: [['TOTAL', `S/. ${totalPorcentajes.toFixed(2)}`]],
        margin: { left: pageWidth - 60 - margin },
        showHead: false,
        bodyStyles: {
            fillColor: colors.yellowFill,
            textColor: [0, 0, 0],
            fontStyle: 'bold',
            halign: 'right',
            lineWidth: 0.1,
            lineColor: [0, 0, 0]
        },
        columnStyles: { 0: { cellWidth: 25 }, 1: { cellWidth: 35 } }
    });

    // GRAN TOTAL FINAL CON IGV (Barra Roja grande abajo)
    finalY = doc.lastAutoTable.finalY;
    doc.autoTable({
        startY: finalY,
        body: [
            ['TOTAL GENERAL', `S/. ${totalFinalPdf.toFixed(2)}`]
        ],
        theme: 'plain',
        styles: {
            fillColor: colors.redFill,
            textColor: [255, 255, 255], // Texto blanco sobre fondo rojo
            fontSize: 12,
            fontStyle: 'bold',
            halign: 'right',
            cellPadding: 5
        },
        columnStyles: {
            0: { halign: 'left', cellWidth: 60 },
            1: { halign: 'right', cellWidth: 40 }
        }
    });

    // --- 8. INFORMACIÓN ADICIONAL ---
    finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    
    // Información del cliente
    doc.text(`Cliente: ${clientData.clientName}`, margin, finalY);
    doc.text(`Documento: ${clientData.docType} ${clientData.docNumber}`, margin, finalY + 5);
    doc.text(`Proyecto: ${getProjectTypeText(clientData.projectType)}`, margin, finalY + 10);
    
    if (clientData.projectDescription) {
        const descLines = doc.splitTextToSize(`Descripción: ${clientData.projectDescription}`, contentWidth);
        doc.text(descLines, margin, finalY + 15);
    }
    
    // Fecha
    const fecha = new Date().toLocaleDateString('es-PE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    doc.text(`Fecha de cotización: ${fecha}`, pageWidth - margin - 50, finalY, { align: 'right' });
    doc.text(`Válido por 30 días`, pageWidth - margin - 50, finalY + 5, { align: 'right' });

    // --- 9. FIRMAS ---
    finalY = doc.internal.pageSize.height - 30;
    doc.setDrawColor(...colors.blueBorder);
    doc.setLineWidth(0.5);
    doc.line(margin, finalY, margin + 80, finalY);
    doc.line(pageWidth - margin - 80, finalY, pageWidth - margin, finalY);
    
    doc.setFontSize(9);
    doc.text("Cliente", margin + 40, finalY + 5, { align: "center" });
    doc.text("WINSAN S.A.C.", pageWidth - margin - 40, finalY + 5, { align: "center" });
    
    doc.setFontSize(7);
    doc.text("Firma y sello", margin + 40, finalY + 10, { align: "center" });
    doc.text("Representante Legal", pageWidth - margin - 40, finalY + 10, { align: "center" });

    // --- 10. GUARDAR ARCHIVO ---
    const fileName = `Cotizacion_${quotationNumber}_WINSAN.pdf`;
    doc.save(fileName);
    
    showNotification('PDF generado exitosamente', 'success');
}

// Función auxiliar (asegurate que esté disponible)
function loadImage(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.src = url;
        img.onload = () => resolve(img);
        img.onerror = (err) => {
            console.error("No se pudo cargar la imagen en: " + url);
            reject(err);
        };
    });
}















async function generateExcel() {
    // Calcular totales por categoría (similar a lo que hace generatePDF)
    const groups = {
        epp: [],
        equipos: [],
        materiales: [],
        consumibles: [],
        manoObra: [],
        extras25: [],
        extras35: [],
        otros: []
    };

    let totalEpp = 0, totalEquipos = 0, totalMateriales = 0, totalConsumibles = 0, totalManoObraTotal = 0;

    quoteItems.forEach(item => {
        const desc = item.descripcion.toLowerCase();
        const total = item.total || 0;

        if (desc.includes('epp')) {
            groups.epp.push(item);
            totalEpp += total;
        } else if (desc.includes('alquiler') || desc.includes('taladro') || desc.includes('amoladora') || desc.includes('soldar')) {
            groups.equipos.push(item);
            totalEquipos += total;
        } else if (item.categoria === 'insumo' && (desc.includes('material') || desc.includes('pintura'))) {
            groups.materiales.push(item);
            totalMateriales += total;
        } else if (item.categoria === 'insumo' || desc.includes('consumible') || desc.includes('gas') || desc.includes('disco')) {
            groups.consumibles.push(item);
            totalConsumibles += total;
        } else if (desc.includes('hora extra 25%')) {
            groups.extras25.push(item);
            totalManoObraTotal += total;
        } else if (desc.includes('hora extra 35%')) {
            groups.extras35.push(item);
            totalManoObraTotal += total;
        } else if (item.categoria === 'mano_obra' || desc.includes('mano de obra') || desc.includes('seguridad') || desc.includes('residente') || desc.includes('soldador') || desc.includes('mecánico')) {
            groups.manoObra.push(item);
            totalManoObraTotal += total;
        } else {
            groups.otros.push(item);
            totalManoObraTotal += total;
        }
    });

    const costoDirecto = totalEpp + totalEquipos + totalMateriales + totalConsumibles + totalManoObraTotal;
    const gastosGenerales = costoDirecto * 0.108; // 10.8%
    const utilidad = costoDirecto * 0.15; // 15%
    const valorVenta = costoDirecto + gastosGenerales + utilidad;
    const igv = valorVenta * 0.18; // 18%
    const totalGeneral = valorVenta + igv;

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Cotización');

    // --- CONFIGURACIÓN DE COLORES ---
    const colors = {
        yellow: 'FFC000',
        red: 'FF0000',
        blueText: '0000FF',
        whiteText: 'FFFFFF'
    };

    // --- CONFIGURACIÓN DE COLUMNAS ---
    sheet.columns = [
        { header: 'N°', key: 'n', width: 5 },
        { header: 'Descripción', key: 'desc', width: 45 },
        { header: 'Cant.', key: 'cant', width: 10 },
        { header: 'Días', key: 'dias', width: 8 },
        { header: 'Horas', key: 'horas', width: 8 },
        { header: 'H-h Total', key: 'hhtotal', width: 10 },
        { header: 'P. Unitario', key: 'unit', width: 15 },
        { header: 'Total (S/.)', key: 'total', width: 15 }
    ];

    // --- 1. ENCABEZADO PERSONALIZADO ---
    sheet.mergeCells('B1:H1');
    const titleCell = sheet.getCell('B1');
    titleCell.value = "SOLUCIONES INDUSTRIALES WINSAN S.A.C.";
    titleCell.font = { bold: true, size: 14 };
    titleCell.alignment = { horizontal: 'center' };

    sheet.mergeCells('B2:H2');
    sheet.getCell('B2').value = "MANTENIMIENTO, INSTALACIÓN, MONTAJES, SERVICIOS GENERALES.";
    sheet.getCell('B2').alignment = { horizontal: 'center' };

    sheet.mergeCells('B3:H3');
    sheet.getCell('B3').value = `RUC: 20602401406 | Email: SOLIND.WINSAN@gmail.com`;
    sheet.getCell('B3').alignment = { horizontal: 'center' };

    // --- 2. BARRA DE PROYECTO ---
    const projectRow = sheet.addRow(['', (clientData.projectType || 'SERVICIO GENERAL').toUpperCase()]);
    sheet.mergeCells(`B${projectRow.number}:H${projectRow.number}`);
    const projectCell = sheet.getCell(`B${projectRow.number}`);
    projectCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: colors.yellow } };
    projectCell.font = { bold: true };
    projectCell.alignment = { horizontal: 'center' };

    // Datos del cliente
    sheet.addRow(['', `CLIENTE: ${clientData.clientName || 'No especificado'}`]);
    sheet.addRow(['', `DOCUMENTO: ${clientData.docType || ''} ${clientData.docNumber || ''}`]);
    
    // BARRA COTIZACIÓN
    sheet.addRow([]);
    const quoteRow = sheet.addRow(['', `COTIZACION N° ${quotationNumber}`]);
    sheet.mergeCells(`B${quoteRow.number}:H${quoteRow.number}`);
    sheet.getCell(`B${quoteRow.number}`).fill = { 
        type: 'pattern', 
        pattern: 'solid', 
        fgColor: { argb: colors.yellow } 
    };
    sheet.getCell(`B${quoteRow.number}`).font = { bold: true };
    sheet.getCell(`B${quoteRow.number}`).alignment = { horizontal: 'center' };

    // --- 3. SECCIÓN RESUMEN ---
    sheet.addRow([]);
    const resHeader = sheet.addRow(['', 'RESUMEN']);
    sheet.mergeCells(`B${resHeader.number}:H${resHeader.number}`);
    resHeader.getCell(2).fill = { 
        type: 'pattern', 
        pattern: 'solid', 
        fgColor: { argb: colors.red } 
    };
    resHeader.getCell(2).font = { bold: true, color: { argb: 'FFFFFF' } };
    resHeader.getCell(2).alignment = { horizontal: 'center' };

    const resSubHeader = sheet.addRow(['N°', 'Descripción', '', '', '', '', '', 'Costo Total (S/.)']);
    sheet.mergeCells(`B${resSubHeader.number}:G${resSubHeader.number}`);
    resSubHeader.eachCell((cell, colNumber) => {
        cell.fill = { 
            type: 'pattern', 
            pattern: 'solid', 
            fgColor: { argb: colors.yellow } 
        };
        cell.font = { bold: true };
        cell.border = {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' }
        };
        cell.alignment = { 
            horizontal: colNumber === 1 ? 'center' : 'center' 
        };
    });

    // Datos del resumen
    const summaryData = [
        ['1', 'EPP', totalEpp],
        ['2', 'ALQUILER DE EQUIPOS Y HERRAMIENTAS', totalEquipos],
        ['3', 'MATERIALES', totalMateriales],
        ['4', 'CONSUMIBLES', totalConsumibles],
        ['5', 'MANO DE OBRA', totalManoObraTotal]
    ];

    summaryData.forEach(row => {
        const r = sheet.addRow([row[0], row[1], '', '', '', '', '', row[2]]);
        sheet.mergeCells(`B${r.number}:G${r.number}`);
        r.getCell(1).alignment = { horizontal: 'center' }; // N° centrado
        r.getCell(2).alignment = { horizontal: 'left' }; // Descripción izquierda
        r.getCell(8).numFmt = '"S/." #,##0.00';
        r.getCell(8).alignment = { horizontal: 'right' };
    });

    // Total del resumen
    const totalResRow = sheet.addRow(['', 'TOTAL', '', '', '', '', '', costoDirecto]);
    sheet.mergeCells(`B${totalResRow.number}:G${totalResRow.number}`);
    totalResRow.getCell(8).fill = { 
        type: 'pattern', 
        pattern: 'solid', 
        fgColor: { argb: colors.yellow } 
    };
    totalResRow.getCell(8).font = { bold: true };
    totalResRow.getCell(8).numFmt = '"S/." #,##0.00';
    totalResRow.getCell(8).alignment = { horizontal: 'right' };

    // --- 4. SECCIONES DETALLADAS ---
    sheet.addRow([]);
    
    // Función auxiliar para agregar secciones
    const addSection = (title, items, isLabor = false) => {
        if (!items || items.length === 0) return;

        const sectionHeader = sheet.addRow(['', title.toUpperCase()]);
        sheet.mergeCells(`B${sectionHeader.number}:H${sectionHeader.number}`);
        sectionHeader.getCell(2).fill = { 
            type: 'pattern', 
            pattern: 'solid', 
            fgColor: { argb: colors.red } 
        };
        sectionHeader.getCell(2).font = { bold: true, color: { argb: 'FFFFFF' } };
        sectionHeader.getCell(2).alignment = { horizontal: 'center' };

        // Subencabezados
        const headers = isLabor 
            ? ['N°', 'Descripción', 'Cant.', 'Días', 'H-h/d', 'H-h Total', 'Costo Unitario', 'Costo Total (S/.)']
            : ['N°', 'Descripción', 'Cantidad', 'Días', 'Horas', '', 'Costo Unitario', 'Costo Total (S/.)'];

        const subHeaderRow = sheet.addRow(headers);
        subHeaderRow.eachCell((cell, colNumber) => {
            cell.fill = { 
                type: 'pattern', 
                pattern: 'solid', 
                fgColor: { argb: colors.yellow } 
            };
            cell.font = { bold: true, size: 9 };
            cell.border = {
                top: { style: 'thin' },
                left: { style: 'thin' },
                bottom: { style: 'thin' },
                right: { style: 'thin' }
            };
            cell.alignment = { horizontal: 'center' };
        });

        if (!isLabor) {
            sheet.mergeCells(`F${subHeaderRow.number}:F${subHeaderRow.number}`);
        }

        // Agregar items
        items.forEach((item, idx) => {
            const rowData = isLabor
                ? [
                    idx + 1,
                    item.descripcion,
                    item.cantidad,
                    1, // Días (por defecto)
                    8, // Horas por día (por defecto)
                    item.cantidad * 8, // H-h total
                    item.precioUnitario,
                    item.total
                ]
                : [
                    idx + 1,
                    item.descripcion,
                    item.cantidad,
                    1, // Días
                    8, // Horas
                    '', // Vacío
                    item.precioUnitario,
                    item.total
                ];

            const row = sheet.addRow(rowData);
            
            // Formatear números
            row.getCell(7).numFmt = '#,##0.00';
            row.getCell(8).numFmt = '#,##0.00';
            
            // Alineaciones
            row.getCell(1).alignment = { horizontal: 'center' };
            row.getCell(3).alignment = { horizontal: 'center' };
            row.getCell(4).alignment = { horizontal: 'center' };
            row.getCell(5).alignment = { horizontal: 'center' };
            if (isLabor) {
                row.getCell(6).alignment = { horizontal: 'center' };
            }
            row.getCell(7).alignment = { horizontal: 'right' };
            row.getCell(8).alignment = { horizontal: 'right' };
        });

        // Subtotal de la sección
        const sectionTotal = items.reduce((sum, item) => sum + (item.total || 0), 0);
        const subtotalRow = sheet.addRow(['', '', '', '', '', '', 'Sub Total', sectionTotal]);
        sheet.mergeCells(`B${subtotalRow.number}:G${subtotalRow.number}`);
        
        subtotalRow.getCell(7).fill = { 
            type: 'pattern', 
            pattern: 'solid', 
            fgColor: { argb: colors.yellow } 
        };
        subtotalRow.getCell(8).fill = { 
            type: 'pattern', 
            pattern: 'solid', 
            fgColor: { argb: colors.yellow } 
        };
        subtotalRow.getCell(7).font = { bold: true, italic: true };
        subtotalRow.getCell(8).font = { bold: true };
        subtotalRow.getCell(8).numFmt = '"S/." #,##0.00';
        subtotalRow.getCell(7).alignment = { horizontal: 'right' };
        subtotalRow.getCell(8).alignment = { horizontal: 'right' };

        sheet.addRow([]);
    };

    // Agregar las secciones en orden
    addSection("ALQUILER DE EQUIPOS Y HERRAMIENTAS", groups.equipos, false);
    addSection("MANO DE OBRA", groups.manoObra, true);
    addSection("HORAS EXTRAS AL 25%", groups.extras25, true);
    addSection("HORAS EXTRAS AL 35%", groups.extras35, true);
    addSection("MATERIALES", groups.materiales, false);
    addSection("CONSUMIBLES", groups.consumibles, false);
    addSection("EPP", groups.epp, false);
    
    if (groups.otros.length > 0) {
        addSection("OTROS SERVICIOS", groups.otros, false);
    }

    // --- 5. TOTAL DIRECTO ---
    const totalDirectoRow = sheet.addRow(['', 'TOTAL', '', '', '', '', '', costoDirecto]);
    sheet.mergeCells(`B${totalDirectoRow.number}:G${totalDirectoRow.number}`);
    totalDirectoRow.getCell(8).fill = { 
        type: 'pattern', 
        pattern: 'solid', 
        fgColor: { argb: colors.yellow } 
    };
    totalDirectoRow.getCell(8).font = { bold: true };
    totalDirectoRow.getCell(8).numFmt = '"S/." #,##0.00';
    totalDirectoRow.getCell(8).alignment = { horizontal: 'right' };

    // --- 6. PORCENTAJES ---
    sheet.addRow([]);
    const percentHeaderRow = sheet.addRow(['', 'PORCENTAJE']);
    sheet.mergeCells(`B${percentHeaderRow.number}:C${percentHeaderRow.number}`);
    percentHeaderRow.getCell(2).fill = { 
        type: 'pattern', 
        pattern: 'solid', 
        fgColor: { argb: colors.red } 
    };
    percentHeaderRow.getCell(2).font = { bold: true, color: { argb: 'FFFFFF' } };
    percentHeaderRow.getCell(2).alignment = { horizontal: 'center' };

    // Gastos generales
    const gastosRow = sheet.addRow(['1', 'GASTOS GENERALES', '10.80%', '', '', '', '', gastosGenerales]);
    sheet.mergeCells(`B${gastosRow.number}:C${gastosRow.number}`);
    gastosRow.getCell(8).fill = { 
        type: 'pattern', 
        pattern: 'solid', 
        fgColor: { argb: colors.yellow } 
    };
    gastosRow.getCell(8).numFmt = '"S/." #,##0.00';
    gastosRow.getCell(8).alignment = { horizontal: 'right' };

    // Utilidades
    const utilRow = sheet.addRow(['2', 'UTILIDADES', '15%', '', '', '', '', utilidad]);
    sheet.mergeCells(`B${utilRow.number}:C${utilRow.number}`);
    utilRow.getCell(8).fill = { 
        type: 'pattern', 
        pattern: 'solid', 
        fgColor: { argb: colors.yellow } 
    };
    utilRow.getCell(8).numFmt = '"S/." #,##0.00';
    utilRow.getCell(8).alignment = { horizontal: 'right' };

    // Total de porcentajes
    const totalPorcentajes = gastosGenerales + utilidad;
    const totalPorcRow = sheet.addRow(['', '', '', '', '', '', 'TOTAL', totalPorcentajes]);
    sheet.mergeCells(`B${totalPorcRow.number}:G${totalPorcRow.number}`);
    totalPorcRow.getCell(8).fill = { 
        type: 'pattern', 
        pattern: 'solid', 
        fgColor: { argb: colors.yellow } 
    };
    totalPorcRow.getCell(8).font = { bold: true };
    totalPorcRow.getCell(8).numFmt = '"S/." #,##0.00';
    totalPorcRow.getCell(8).alignment = { horizontal: 'right' };

    // --- 7. GRAN TOTAL ---
    sheet.addRow([]);
    const granTotalRow = sheet.addRow(['', 'TOTAL', '', '', '', '', '', totalGeneral]);
    sheet.mergeCells(`B${granTotalRow.number}:G${granTotalRow.number}`);
    
    const totalLabel = granTotalRow.getCell(2);
    const totalVal = granTotalRow.getCell(8);
    
    [totalLabel, totalVal].forEach(cell => {
        cell.fill = { 
            type: 'pattern', 
            pattern: 'solid', 
            fgColor: { argb: colors.red } 
        };
        cell.font = { bold: true, size: 12, color: { argb: 'FFFFFF' } };
        cell.alignment = { 
            horizontal: cell === totalLabel ? 'center' : 'right' 
        };
    });
    totalVal.numFmt = '"S/." #,##0.00';

    // --- 8. GUARDAR ARCHIVO ---
    try {
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { 
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
        });
        const url = window.URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `Cotizacion_${quotationNumber}_WINSAN.xlsx`;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        window.URL.revokeObjectURL(url);
        
        showNotification('Excel generado exitosamente', 'success');
    } catch (error) {
        console.error('Error al generar Excel:', error);
        showAlert('Error al generar el archivo Excel', 'error');
    }
}