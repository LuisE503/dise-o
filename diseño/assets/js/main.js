document.addEventListener('DOMContentLoaded', () => {

    // --- Menú Hamburguesa para Móviles ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        // Bloquear scroll del body cuando el menú está abierto
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // --- Efecto de Sombra en Header al hacer Scroll ---
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Generación Dinámica de Tarjetas de Servicios ---
    const services = [
        { name: "Impresión Láser", icon: "1 - Impresión láser (IL).svg" },
        { name: "Gran Formato", icon: "2 - Gran formato (GF).svg" },
        { name: "Displays Publicitarios", icon: "3 - Displays publicitarios (DP).svg" },
        { name: "Sublimación", icon: "4 - Sublimación (S).svg" },
        { name: "DTF y Textiles", icon: "5 - DTF y textiles (DT).svg" },
        { name: "Sellos y Carnetización", icon: "6 - Sellos y carnetización (SC).svg" },
        { name: "Corte y Grabado CO2", icon: "7 - Corte y grabado C02 (C02).svg" },
        { name: "Grabado de Fibra", icon: "8 - Grabado de fibra (GF).svg" },
        { name: "Estructuras Metálicas", icon: "9.svg" },
        { name: "Promocionales y Servicios", icon: "10 - Promocionales y servicios (PS).svg" }
    ];

    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid) {
        services.forEach(service => {
            const card = document.createElement('div');
            card.className = 'service-card';
            card.innerHTML = `
                <img src="assets/images/icon_nav/${service.icon}" alt="Icono de ${service.name}" class="icon">
                <h3>${service.name}</h3>
            `;
            servicesGrid.appendChild(card);
        });
    }
    
    // --- Animación de entrada para elementos al hacer scroll ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeIn 1s ${entry.target.dataset.delay || '0s'} forwards ease-out`;
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.service-card, .catalog-section, .about-section, .footer-content').forEach((el, index) => {
        el.style.opacity = '0'; // Ocultar inicialmente
        el.dataset.delay = `${index * 0.1}s`;
        observer.observe(el);
    });

});