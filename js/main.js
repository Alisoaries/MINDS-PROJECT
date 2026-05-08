// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', function() {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SCROLL SUAVE + ACTIVE NAV =====
const navLinks = document.querySelectorAll('.nav-menu a');

// Função para atualizar link ativo
function updateActiveLink() {
    let currentSection = '';
    
    // Verifica qual seção está visível
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // Remove classe active de todos os links
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Adiciona classe active ao link correspondente
    if (currentSection) {
        document.querySelector(`.nav-menu a[href="#${currentSection}"]`)?.classList.add('active');
    }
}

// Atualizar ao scrollar
window.addEventListener('scroll', updateActiveLink);

// Scroll suave ao clicar (já funciona com href="#")
document.documentElement.style.scrollBehavior = 'smooth';

// ===== BOTÃO CTA =====
document.querySelector('.cta-button').addEventListener('click', function() {
    alert('Vamos começar seu projeto? Entre em contato!');
});

console.log('Fróes Minds - Scroll suave e active nav ativados!');

// ===== FORMULÁRIO DE CONTATO =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const message = document.getElementById('message');

    let valid = true;

    // Validar Nome
    if (name.value.trim().length < 3) {
        showError(name, 'nameError');
        valid = false;
    } else {
        clearError(name, 'nameError');
    }

    // Validar Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        showError(email, 'emailError');
        valid = false;
    } else {
        clearError(email, 'emailError');
    }

    // Validar Telefone (mínimo 10 dígitos)
    const phoneClean = phone.value.replace(/\D/g, '');
    if (phoneClean.length < 10) {
        showError(phone, 'phoneError');
        valid = false;
    } else {
        clearError(phone, 'phoneError');
    }

    // Validar Mensagem
    if (message.value.trim().length < 10) {
        showError(message, 'messageError');
        valid = false;
    } else {
        clearError(message, 'messageError');
    }

    // Se tudo válido, mostrar sucesso
    if (valid) {
        contactForm.style.display = 'none';
        document.getElementById('successMsg').classList.add('visible');
    }
});

function showError(input, errorId) {
    input.classList.add('invalid');
    document.getElementById(errorId).classList.add('visible');
}

function clearError(input, errorId) {
    input.classList.remove('invalid');
    document.getElementById(errorId).classList.remove('visible');
}