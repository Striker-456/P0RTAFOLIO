/* ═══════════════════════════════════════════
   PORTAFOLIO — script.js
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── BARRA DE NAVEGACIÓN AL HACER SCROLL ─── */
  const barraNav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    barraNav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  /* ─── MENÚ HAMBURGUESA (MÓVIL) ─── */
  const botonHamburguesa = document.getElementById('hamburger');
  const menuMovil = document.getElementById('mobile-menu');

  botonHamburguesa.addEventListener('click', () => {
    botonHamburguesa.classList.toggle('open');
    menuMovil.classList.toggle('open');
  });

  // Cerrar el menú al hacer clic en un enlace
  document.querySelectorAll('.mobile-link').forEach(enlace => {
    enlace.addEventListener('click', () => {
      botonHamburguesa.classList.remove('open');
      menuMovil.classList.remove('open');
    });
  });

  /* ─── ANIMACIÓN DE APARICIÓN AL HACER SCROLL ─── */
  const elementosReveal = document.querySelectorAll('.reveal');
  const observadorReveal = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        const retraso = entrada.target.dataset.delay || 0;
        setTimeout(() => {
          entrada.target.classList.add('visible');
        }, parseInt(retraso));
        observadorReveal.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  elementosReveal.forEach(el => observadorReveal.observe(el));

  /* ─── BARRAS DE NIVEL DE HABILIDADES ─── */
  // Se animan cuando el elemento entra en el área visible
  const barrasHabilidad = document.querySelectorAll('.skill-fill, .as-fill');
  const observadorBarras = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        const porcentaje = entrada.target.dataset.pct;
        entrada.target.style.width = porcentaje + '%';
        observadorBarras.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.4 });
  barrasHabilidad.forEach(el => observadorBarras.observe(el));

  /* ─── CLIC EN TARJETA DE HABILIDAD ─── */
  const tarjetasHabilidad = document.querySelectorAll('.skill-card');
  const panelDetalle = document.getElementById('skill-detail');

  tarjetasHabilidad.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
      // Desactivar tarjeta anterior
      tarjetasHabilidad.forEach(t => t.classList.remove('active'));
      tarjeta.classList.add('active');

      const nombre     = tarjeta.dataset.skill;
      const nivel      = tarjeta.dataset.level;
      const descripcion = tarjeta.dataset.desc;
      const porcentaje  = tarjeta.querySelector('.skill-fill').dataset.pct;

      // Mostrar detalle de la habilidad seleccionada
      panelDetalle.innerHTML = `
        <div style="display:flex; align-items:center; gap:20px; flex-wrap:wrap; width:100%;">
          <div style="flex:1; min-width:200px;">
            <p style="font-family:var(--font-mono); font-size:0.75rem; color:var(--accent); margin-bottom:6px; text-shadow:0 0 8px var(--accent);">
              HABILIDAD SELECCIONADA
            </p>
            <h4 style="font-size:1.2rem; font-weight:700; margin-bottom:6px;">${nombre}</h4>
            <p style="font-size:0.88rem; color:var(--text-muted);">${descripcion}</p>
          </div>
          <div style="text-align:right; flex-shrink:0;">
            <span style="font-family:var(--font-mono); font-size:2.5rem; font-weight:700; color:var(--accent); text-shadow:0 0 16px var(--accent);">${porcentaje}<span style="font-size:1rem;">%</span></span>
            <p style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">${nivel}</p>
          </div>
        </div>
      `;
    });
  });

  /* ─── ANIMACIÓN DE CONTADORES ─── */
  const numerosEstadistica = document.querySelectorAll('.stat-num');
  const observadorContador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        animarContador(entrada.target);
        observadorContador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.5 });
  numerosEstadistica.forEach(el => observadorContador.observe(el));

  function animarContador(elemento) {
    const objetivo  = parseInt(elemento.dataset.target);
    const duracion  = 1200; // milisegundos
    const inicio    = performance.now();

    function actualizar(ahora) {
      const transcurrido = ahora - inicio;
      const progreso     = Math.min(transcurrido / duracion, 1);
      const suavizado    = 1 - Math.pow(1 - progreso, 3); // ease-out cúbico
      elemento.textContent = Math.floor(suavizado * objetivo);
      if (progreso < 1) requestAnimationFrame(actualizar);
      else elemento.textContent = objetivo;
    }
    requestAnimationFrame(actualizar);
  }

  /* ─── FORMULARIO DE CONTACTO ─── */
  const formulario   = document.getElementById('contact-form');
  const mensajeExito = document.getElementById('form-success');

  formulario.addEventListener('submit', evento => {
    evento.preventDefault();

    const boton        = formulario.querySelector('button[type="submit"]');
    const textoBoton   = boton.querySelector('.btn-text');
    const textoOriginal = textoBoton.textContent;

    // Estado de carga
    textoBoton.textContent = 'Enviando...';
    boton.disabled = true;

    // Simular envío asíncrono
    setTimeout(() => {
      textoBoton.textContent = textoOriginal;
      boton.disabled = false;
      mensajeExito.style.display = 'block';
      formulario.reset();

      // Ocultar mensaje tras 4 segundos
      setTimeout(() => {
        mensajeExito.style.display = 'none';
      }, 4000);
    }, 1200);
  });

  /* ─── ENLACE ACTIVO EN LA NAVEGACIÓN SEGÚN SECCIÓN VISIBLE ─── */
  const secciones   = document.querySelectorAll('section[id]');
  const enlacesNav  = document.querySelectorAll('.nav-links a');

  const observadorSeccion = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        enlacesNav.forEach(enlace => {
          enlace.classList.remove('active-nav');
          if (enlace.getAttribute('href') === '#' + entrada.target.id) {
            enlace.classList.add('active-nav');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  secciones.forEach(s => observadorSeccion.observe(s));

  /* ─── EFECTO PARALLAX EN EL GLOW DEL HERO ─── */
  const brilloHero = document.querySelector('.hero-glow');
  if (brilloHero) {
    window.addEventListener('mousemove', evento => {
      const desplazX = (evento.clientX / window.innerWidth  - 0.5) * 30;
      const desplazY = (evento.clientY / window.innerHeight - 0.5) * 20;
      brilloHero.style.transform = `translate(calc(-50% + ${desplazX}px), ${desplazY}px)`;
    }, { passive: true });
  }

  /* ─── TICKER: PAUSAR AL PASAR EL RATÓN ─── */
  const bandaTicker = document.querySelector('.ticker-track');
  if (bandaTicker) {
    bandaTicker.addEventListener('mouseenter', () => {
      bandaTicker.style.animationPlayState = 'paused';
    });
    bandaTicker.addEventListener('mouseleave', () => {
      bandaTicker.style.animationPlayState = 'running';
    });
  }

  /* ─── INYECTAR ESTILOS DEL ENLACE ACTIVO ─── */
  const estiloNav = document.createElement('style');
  estiloNav.textContent = `
    .nav-links a.active-nav { color: var(--accent); text-shadow: 0 0 8px var(--accent); }
    .nav-links a.active-nav::after { left: 14px; right: 14px; }
  `;
  document.head.appendChild(estiloNav);

});
