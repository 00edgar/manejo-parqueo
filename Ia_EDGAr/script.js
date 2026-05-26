document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = document.getElementById('closeMenu');

    // Función para abrir/cerrar sidebar
    const toggleSidebar = () => {
        sidebar.classList.toggle('active');
    };

    menuToggle.addEventListener('click', toggleSidebar);
    closeMenu.addEventListener('click', toggleSidebar);

    // Cerrar sidebar al hacer clic fuera (en móviles)
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target) && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Efecto de scroll suave en la tabla para móviles
    const tableContainer = document.querySelector('.responsive-table');
    let isDown = false;
    let scrollLeft;
    let startX;

    tableContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - tableContainer.offsetLeft;
        scrollLeft = tableContainer.scrollLeft;
    });

    tableContainer.addEventListener('mouseleave', () => isDown = false);
    tableContainer.addEventListener('mouseup', () => isDown = false);
    
    tableContainer.addEventListener('mousemove', (e) => {
        if(!isDown) return;
        e.preventDefault();
        const x = e.pageX - tableContainer.offsetLeft;
        const walk = (x - startX) * 2;
        tableContainer.scrollLeft = scrollLeft - walk;
    });
});
// Función para desplegar el menú de notificaciones
const notificationBtn = document.querySelector('.notification-badge');

notificationBtn.addEventListener('click', (e) => {
    // Creamos o mostramos el contenedor de avisos
    const menu = document.createElement('div');
    menu.className = 'notifications-dropdown glass-morphism';
    menu.innerHTML = `
        <p><strong>Reciente:</strong> Pago de Bancolombia aprobado.</p>
        <hr>
        <p><strong>Alerta:</strong> Tarea "API Integration" vence hoy.</p>
    `;
    notificationBtn.appendChild(menu);
});