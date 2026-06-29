// Smooth scroll para los links de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Botón "Ver mis proyectos" scroll a la sección
document.querySelector('.btn').addEventListener('click', function() {
    document.querySelector('#proyectos').scrollIntoView({
        behavior: 'smooth'
    });
});

console.log('¡Portafolio cargado!');