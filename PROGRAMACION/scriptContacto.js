/* ======================================================
   SCRIPT PÁGINA DE CONTACTO - RADIO ATLÁNTICA
   ====================================================== */

// Se ejecuta cuando el HTML está listo
document.addEventListener("DOMContentLoaded", () => {

  // --- 1. Lógica del Acordeón (FAQ) ---
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  if (faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
      question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Cerrar todos los demás items
        document.querySelectorAll('.faq-item').forEach(i => {
          if (i !== item) {
            i.classList.remove('active');
          }
        });
        
        // Abrir o cerrar el item clickeado
        item.classList.toggle('active');
      });
    });
  }

  // --- 2. Lógica del Formulario de Contacto ---
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Previene el envío real
      
      const successMsg = document.getElementById('success-message');
      if (!successMsg) return;

      successMsg.style.display = 'block';
      
      // Limpiar formulario
      e.target.reset();
      
      // Ocultar mensaje después de 5 segundos
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 5000);
      
      // Hacer scroll para que el usuario vea el mensaje
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // --- 3. Lógica de Animación de Entrada al hacer Scroll ---
  const fadeInElements = document.querySelectorAll('.fade-in');

  if (fadeInElements.length > 0) {
    const observerOptions = {
      threshold: 0.1, // Se activa cuando el 10% es visible
      rootMargin: '0px 0px -50px 0px' // Se activa 50px antes de entrar
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Añade la animación y quita el observador
          entry.target.style.animation = 'fadeIn 0.6s ease forwards';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observar cada elemento
    fadeInElements.forEach(el => observer.observe(el));
  }

});