/**
 * main.js — Validación del formulario de contacto
 * Portfolio - Tarea Entregable 4
 */

(function () {
  'use strict';

  const form = document.getElementById('contact-form');
  if (!form) return;

  // ─── Helpers ──────────────────────────────────────────────────────────────

  /**
   * Muestra el estado de error en un campo
   * @param {HTMLElement} group  - .form-group contenedor
   * @param {string}      msg    - Mensaje de error a mostrar
   */
  function showError(group, msg) {
    group.classList.add('has-error');
    const errorMsg = group.querySelector('.form-error-msg');
    if (errorMsg && msg) errorMsg.textContent = msg;
  }

  /**
   * Limpia el estado de error en un campo
   * @param {HTMLElement} group - .form-group contenedor
   */
  function clearError(group) {
    group.classList.remove('has-error');
  }

  /**
   * Valida si un string de email tiene formato correcto (básico)
   * @param {string} email
   * @returns {boolean}
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  // ─── Validación campo a campo en tiempo real (blur) ────────────────────────

  const nameInput    = form.querySelector('#name');
  const emailInput   = form.querySelector('#email');
  const messageInput = form.querySelector('#message');

  const groupName    = form.querySelector('#group-name');
  const groupEmail   = form.querySelector('#group-email');
  const groupMessage = form.querySelector('#group-message');

  nameInput.addEventListener('blur', function () {
    if (this.value.trim() === '') {
      showError(groupName, 'Perdón, campo obligatorio');
    } else {
      clearError(groupName);
    }
  });

  emailInput.addEventListener('blur', function () {
    if (!isValidEmail(this.value)) {
      showError(groupEmail, 'Perdón, formato inválido');
    } else {
      clearError(groupEmail);
    }
  });

  messageInput.addEventListener('blur', function () {
    if (this.value.trim() === '') {
      showError(groupMessage, 'Perdón, campo obligatorio');
    } else {
      clearError(groupMessage);
    }
  });

  // Limpiar error al empezar a escribir
  [nameInput, emailInput, messageInput].forEach(function (input) {
    input.addEventListener('input', function () {
      const group = this.closest('.form-group');
      if (group && group.classList.contains('has-error')) {
        clearError(group);
      }
    });
  });

  // ─── Validación al enviar ──────────────────────────────────────────────────

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let isValid = true;

    // Nombre
    if (nameInput.value.trim() === '') {
      showError(groupName, 'Perdón, campo obligatorio');
      isValid = false;
    } else {
      clearError(groupName);
    }

    // Email
    if (!isValidEmail(emailInput.value)) {
      showError(groupEmail, 'Perdón, formato inválido');
      isValid = false;
    } else {
      clearError(groupEmail);
    }

    // Mensaje
    if (messageInput.value.trim() === '') {
      showError(groupMessage, 'Perdón, campo obligatorio');
      isValid = false;
    } else {
      clearError(groupMessage);
    }

    // Si todo es válido, aquí iría el envío real (fetch / EmailJS / etc.)
    if (isValid) {
      console.log('Formulario válido — aquí se enviaría el mensaje.');
      // Ejemplo: form.submit() o llamada a API
      // Por ahora mostramos un mensaje de éxito sencillo
      alert('¡Mensaje enviado! Nos pondremos en contacto pronto.');
      form.reset();
    }
  });

})();
