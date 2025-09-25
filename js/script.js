// ===== CONFIGURACIÓN INICIAL =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas las funcionalidades
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initSmoothScrolling();
    initImagePlaceholder();
    initCarousel();
});

// ===== NAVEGACIÓN RESPONSIVE =====
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle del menú hamburguesa
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Cerrar menú al hacer clic fuera de él
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target) || hamburger.contains(event.target);
        
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Efecto de scroll en la navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(249, 249, 249, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(66, 28, 102, 0.1)';
        } else {
            navbar.style.background = 'rgba(249, 249, 249, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ===== SCROLL SUAVE =====
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Ajuste para navbar fija
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ANIMACIONES AL HACER SCROLL =====
function initScrollAnimations() {
    // Crear observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Aplicar animaciones a elementos específicos
    const animatedElements = document.querySelectorAll('.experience-card, .contact-form-container, .contact-info');
    
    animatedElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });

    // Animación especial para la imagen de perfil
    const profileImage = document.querySelector('.image-container');
    if (profileImage) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'slideInRight 1s ease-out';
                }
            });
        }, { threshold: 0.3 });
        
        imageObserver.observe(profileImage);
    }
}

// ===== FORMULARIO DE CONTACTO =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const formData = new FormData(contactForm);
            const nombre = formData.get('nombre');
            const correo = formData.get('correo');
            const mensaje = formData.get('mensaje');
            
            // Validar campos
            if (!validateForm(nombre, correo, mensaje)) {
                return;
            }
            
            // Mostrar estado de carga
            showLoadingState();
            
            // Simular envío del formulario
            setTimeout(() => {
                // Mensaje de éxito en consola
                console.log('Formulario enviado correctamente');
                console.log('Datos enviados:', {
                    nombre: nombre,
                    correo: correo,
                    mensaje: mensaje,
                    timestamp: new Date().toISOString()
                });
                
                // Mostrar mensaje de éxito
                showSuccessMessage();
                
                // Limpiar formulario
                contactForm.reset();
                
                // Ocultar estado de carga
                hideLoadingState();
                
            }, 2000); // Simular delay de 2 segundos
        });
    }
}

// ===== VALIDACIÓN DEL FORMULARIO =====
function validateForm(nombre, correo, mensaje) {
    let isValid = true;
    const errors = [];
    
    // Validar nombre
    if (!nombre || nombre.trim().length < 2) {
        errors.push('El nombre debe tener al menos 2 caracteres');
        isValid = false;
    }
    
    // Validar correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correo || !emailRegex.test(correo)) {
        errors.push('Por favor ingresa un correo electrónico válido');
        isValid = false;
    }
    
    // Validar mensaje
    if (!mensaje || mensaje.trim().length < 10) {
        errors.push('El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    }
    
    // Mostrar errores si los hay
    if (!isValid) {
        showValidationErrors(errors);
    }
    
    return isValid;
}

// ===== ESTADOS DEL FORMULARIO =====
function showLoadingState() {
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const form = document.getElementById('contactForm');
    
    if (submitBtn) {
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        form.classList.add('form-loading');
    }
}

function hideLoadingState() {
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const form = document.getElementById('contactForm');
    
    if (submitBtn) {
        submitBtn.textContent = 'Enviar Mensaje';
        submitBtn.disabled = false;
        form.classList.remove('form-loading');
    }
}

function showSuccessMessage() {
    // Crear elemento de mensaje de éxito
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div class="success-content">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            </svg>
            <span>¡Mensaje enviado correctamente! Te contactaremos pronto.</span>
        </div>
    `;
    
    // Estilos para el mensaje de éxito
    successMessage.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    const successContent = successMessage.querySelector('.success-content');
    successContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
    `;
    
    // Agregar al DOM
    document.body.appendChild(successMessage);
    
    // Animar entrada
    setTimeout(() => {
        successMessage.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de 5 segundos
    setTimeout(() => {
        successMessage.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (successMessage.parentNode) {
                successMessage.parentNode.removeChild(successMessage);
            }
        }, 300);
    }, 5000);
}

function showValidationErrors(errors) {
    // Remover mensajes de error anteriores
    const existingErrors = document.querySelectorAll('.error-message');
    existingErrors.forEach(error => error.remove());
    
    // Crear contenedor de errores
    const errorContainer = document.createElement('div');
    errorContainer.className = 'error-message';
    errorContainer.innerHTML = `
        <div class="error-content">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
                <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
            </svg>
            <div class="error-list">
                ${errors.map(error => `<div>• ${error}</div>`).join('')}
            </div>
        </div>
    `;
    
    // Estilos para el mensaje de error
    errorContainer.style.cssText = `
        background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
        color: white;
        padding: 1rem;
        border-radius: 10px;
        margin-bottom: 1rem;
        box-shadow: 0 5px 15px rgba(239, 68, 68, 0.3);
    `;
    
    const errorContent = errorContainer.querySelector('.error-content');
    errorContent.style.cssText = `
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;
    `;
    
    const errorList = errorContainer.querySelector('.error-list');
    errorList.style.cssText = `
        font-size: 0.9rem;
        line-height: 1.4;
    `;
    
    // Insertar antes del formulario
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(errorContainer, form);
    
    // Scroll hacia el error
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===== PLACEHOLDER PARA IMAGEN =====
function initImagePlaceholder() {
    const profileImg = document.querySelector('.profile-img');
    
    if (profileImg) {
        // Verificar si la imagen existe
        profileImg.addEventListener('error', function() {
            // Crear placeholder con iniciales
            const placeholder = document.createElement('div');
            placeholder.className = 'image-placeholder';
            placeholder.innerHTML = `
                <div class="placeholder-content">
                    <span class="initials">JC</span>
                    <span class="placeholder-text">Jessica Carrillo</span>
                </div>
            `;
            
            // Estilos para el placeholder
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: white;
                font-family: var(--font-display);
            `;
            
            const placeholderContent = placeholder.querySelector('.placeholder-content');
            placeholderContent.style.cssText = `
                text-align: center;
            `;
            
            const initials = placeholder.querySelector('.initials');
            initials.style.cssText = `
                font-size: 4rem;
                font-weight: 700;
                margin-bottom: 0.5rem;
                display: block;
            `;
            
            const placeholderText = placeholder.querySelector('.placeholder-text');
            placeholderText.style.cssText = `
                font-size: 1rem;
                font-weight: 500;
                opacity: 0.9;
            `;
            
            // Reemplazar imagen con placeholder
            profileImg.style.display = 'none';
            profileImg.parentNode.appendChild(placeholder);
        });
    }
}

// ===== EFECTOS ADICIONALES =====

// Efecto parallax sutil para la sección hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Efecto de typing para el título (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Inicializar efecto de typing si se desea
// const titleElement = document.querySelector('.title-main');
// if (titleElement) {
//     const originalText = titleElement.textContent;
//     typeWriter(titleElement, originalText, 150);
// }

// ===== UTILIDADES =====

// Función para debounce (optimizar eventos de scroll)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplicar debounce a eventos de scroll
const debouncedScrollHandler = debounce(function() {
    // Aquí se pueden agregar más efectos de scroll optimizados
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ===== MANEJO DE ERRORES =====
window.addEventListener('error', function(e) {
    console.error('Error en la aplicación:', e.error);
});

// ===== INFORMACIÓN DE DEBUGGING =====
// ===== CARRUSEL DE FOTOS =====
function initCarousel() {
    const carouselSlides = document.getElementById('carouselSlides');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.querySelectorAll('.indicator');
    
    if (!carouselSlides || !prevBtn || !nextBtn) {
        return;
    }
    
    let currentSlide = 0;
    const totalSlides = carouselSlides.children.length;
    let isTransitioning = false;
    let autoplayInterval;
    
    // Función para actualizar el carrusel
    function updateCarousel() {
        if (isTransitioning) return;
        
        isTransitioning = true;
        carouselSlides.classList.add('transitioning');
        
        const translateX = -currentSlide * 100;
        carouselSlides.style.transform = `translateX(${translateX}%)`;
        
        // Actualizar indicadores
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlide);
        });
        
        // Actualizar slides activos
        const slides = carouselSlides.children;
        Array.from(slides).forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
        
        // Remover clase de transición después de la animación
        setTimeout(() => {
            carouselSlides.classList.remove('transitioning');
            isTransitioning = false;
        }, 500);
    }
    
    // Función para ir al slide siguiente
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    // Función para ir al slide anterior
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    // Función para ir a un slide específico
    function goToSlide(slideIndex) {
        if (slideIndex >= 0 && slideIndex < totalSlides) {
            currentSlide = slideIndex;
            updateCarousel();
        }
    }
    
    // Event listeners para botones de navegación
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoplay();
    });
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoplay();
    });
    
    // Event listeners para indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            goToSlide(index);
            resetAutoplay();
        });
    });
    
    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoplay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoplay();
        }
    });
    
    // Autoplay del carrusel
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000); // Cambiar cada 5 segundos
    }
    
    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
    }
    
    function resetAutoplay() {
        stopAutoplay();
        startAutoplay();
    }
    
    // Pausar autoplay al hacer hover
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopAutoplay);
        carouselContainer.addEventListener('mouseleave', startAutoplay);
    }
    
    // Navegación por swipe en móviles
    let startX = 0;
    let endX = 0;
    let isDragging = false;
    
    carouselSlides.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        stopAutoplay();
    });
    
    carouselSlides.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
    });
    
    carouselSlides.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        endX = e.changedTouches[0].clientX;
        
        const diffX = startX - endX;
        const threshold = 50; // Mínimo de píxeles para activar el swipe
        
        if (Math.abs(diffX) > threshold) {
            if (diffX > 0) {
                nextSlide(); // Swipe izquierda - siguiente
            } else {
                prevSlide(); // Swipe derecha - anterior
            }
        }
        
        startAutoplay();
    });
    
    // Navegación por mouse drag en desktop
    let mouseStartX = 0;
    let mouseEndX = 0;
    let isMouseDragging = false;
    
    carouselSlides.addEventListener('mousedown', (e) => {
        mouseStartX = e.clientX;
        isMouseDragging = true;
        stopAutoplay();
        carouselSlides.style.cursor = 'grabbing';
    });
    
    carouselSlides.addEventListener('mousemove', (e) => {
        if (!isMouseDragging) return;
        e.preventDefault();
    });
    
    carouselSlides.addEventListener('mouseup', (e) => {
        if (!isMouseDragging) return;
        isMouseDragging = false;
        mouseEndX = e.clientX;
        carouselSlides.style.cursor = 'grab';
        
        const diffX = mouseStartX - mouseEndX;
        const threshold = 50;
        
        if (Math.abs(diffX) > threshold) {
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        
        startAutoplay();
    });
    
    // Prevenir selección de texto durante el drag
    carouselSlides.addEventListener('selectstart', (e) => {
        e.preventDefault();
    });
    
    // Inicializar carrusel
    updateCarousel();
    startAutoplay();
    
    // Pausar autoplay cuando la pestaña no está visible
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });
    
    // Precargar imágenes para mejor rendimiento
    const images = carouselSlides.querySelectorAll('.carousel-img');
    images.forEach((img, index) => {
        img.addEventListener('load', () => {
            console.log(`Imagen ${index + 1} cargada correctamente`);
        });
        
        img.addEventListener('error', () => {
            console.warn(`Error al cargar imagen ${index + 1}`);
            // Crear placeholder para imagen que no carga
            createImagePlaceholder(img, index + 1);
        });
    });
}

// Función para crear placeholder cuando una imagen no carga
function createImagePlaceholder(imgElement, imageNumber) {
    const placeholder = document.createElement('div');
    placeholder.className = 'image-placeholder';
    placeholder.innerHTML = `
        <div class="placeholder-content">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
                <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" stroke-width="2"/>
                <polyline points="21,15 16,10 5,21" stroke="currentColor" stroke-width="2"/>
            </svg>
            <span>Proyecto ${imageNumber}</span>
        </div>
    `;
    
    // Estilos para el placeholder
    placeholder.style.cssText = `
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: white;
        font-family: var(--font-display);
    `;
    
    const placeholderContent = placeholder.querySelector('.placeholder-content');
    placeholderContent.style.cssText = `
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
    `;
    
    const placeholderText = placeholder.querySelector('span');
    placeholderText.style.cssText = `
        font-size: 1rem;
        font-weight: 500;
        opacity: 0.9;
    `;
    
    // Reemplazar imagen con placeholder
    imgElement.style.display = 'none';
    imgElement.parentNode.appendChild(placeholder);
}

console.log('🚀 Portafolio de Jessica Carrillo cargado correctamente');
console.log('📧 Formulario de contacto inicializado');
console.log('🎨 Animaciones y efectos activos');
console.log('📱 Diseño responsive habilitado');
console.log('🖼️ Carrusel de fotos inicializado');
