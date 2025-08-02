// ========================================
// TrashSmart - Main JavaScript File
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // Global Variables
    // ========================================
    
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    // ========================================
    // Mobile Menu Functionality
    // ========================================
    
    function initMobileMenu() {
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
                
                // Change icon based on menu state
                const icon = mobileMenuBtn.querySelector('i');
                if (mobileMenu.classList.contains('hidden')) {
                    icon.className = 'fas fa-bars text-xl';
                } else {
                    icon.className = 'fas fa-times text-xl';
                }
            });
            
            // Close mobile menu when clicking on a link
            const mobileLinks = mobileMenu.querySelectorAll('a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', function() {
                    mobileMenu.classList.add('hidden');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.className = 'fas fa-bars text-xl';
                });
            });
        }
    }
    
    // ========================================
    // Modal Management
    // ========================================
    
    function initModals() {
        // Login Modal Triggers
        const loginTriggers = [
            document.getElementById('loginBtn'),
            document.getElementById('mobileLoginBtn'),
            document.getElementById('heroLoginBtn'),
            document.getElementById('switchToLogin')
        ];
        
        // Signup Modal Triggers
        const signupTriggers = [
            document.getElementById('signupBtn'),
            document.getElementById('mobileSignupBtn'),
            document.getElementById('heroSignupBtn'),
            document.getElementById('switchToSignup')
        ];
        
        // Add event listeners to login triggers
        loginTriggers.forEach(trigger => {
            if (trigger) {
                trigger.addEventListener('click', function(e) {
                    e.preventDefault();
                    openModal(loginModal);
                    closeModal(signupModal);
                });
            }
        });
        
        // Add event listeners to signup triggers
        signupTriggers.forEach(trigger => {
            if (trigger) {
                trigger.addEventListener('click', function(e) {
                    e.preventDefault();
                    openModal(signupModal);
                    closeModal(loginModal);
                });
            }
        });
        
        // Close modal buttons
        const closeLoginBtn = document.getElementById('closeLoginModal');
        const closeSignupBtn = document.getElementById('closeSignupModal');
        
        if (closeLoginBtn) {
            closeLoginBtn.addEventListener('click', function() {
                closeModal(loginModal);
            });
        }
        
        if (closeSignupBtn) {
            closeSignupBtn.addEventListener('click', function() {
                closeModal(signupModal);
            });
        }
        
        // Close modals when clicking outside
        [loginModal, signupModal].forEach(modal => {
            if (modal) {
                modal.addEventListener('click', function(e) {
                    if (e.target === modal) {
                        closeModal(modal);
                    }
                });
            }
        });
        
        // Close modals with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal(loginModal);
                closeModal(signupModal);
            }
        });
    }
    
    // ========================================
    // Modal Helper Functions
    // ========================================
    
    function openModal(modal) {
        if (modal) {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            modal.classList.add('fade-in');
        }
    }
    
    function closeModal(modal) {
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = ''; // Restore scrolling
            modal.classList.remove('fade-in');
        }
    }
    
    // ========================================
    // Signup Form Step Management
    // ========================================
    
    function initSignupSteps() {
        const roleSelection = document.getElementById('roleSelection');
        const citizenForm = document.getElementById('citizenForm');
        const workerForm = document.getElementById('workerForm');
        const nextToFormBtn = document.getElementById('nextToForm');
        const backToRoleBtn = document.getElementById('backToRole');
        const backToRoleWorkerBtn = document.getElementById('backToRoleWorker');
        
        // Role selection radio buttons
        const roleRadios = document.querySelectorAll('input[name="role"]');
        
        // Enable/disable Next button based on role selection
        roleRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                nextToFormBtn.disabled = false;
                nextToFormBtn.classList.remove('bg-gray-400', 'cursor-not-allowed');
                nextToFormBtn.classList.add('bg-green-600', 'hover:bg-green-700');
            });
        });
        
        // Next button functionality
        if (nextToFormBtn) {
            nextToFormBtn.addEventListener('click', function() {
                const selectedRole = document.querySelector('input[name="role"]:checked');
                
                if (selectedRole) {
                    if (selectedRole.value === 'citizen') {
                        showCitizenForm();
                    } else if (selectedRole.value === 'worker') {
                        showWorkerForm();
                    }
                }
            });
        }
        
        // Back button functionality
        if (backToRoleBtn) {
            backToRoleBtn.addEventListener('click', function() {
                showRoleSelection();
            });
        }
        
        if (backToRoleWorkerBtn) {
            backToRoleWorkerBtn.addEventListener('click', function() {
                showRoleSelection();
            });
        }
    }
    
    function showRoleSelection() {
        const roleSelection = document.getElementById('roleSelection');
        const citizenForm = document.getElementById('citizenForm');
        const workerForm = document.getElementById('workerForm');
        
        roleSelection.classList.remove('hidden');
        citizenForm.classList.add('hidden');
        workerForm.classList.add('hidden');
        
        // Reset form
        resetSignupForms();
    }
    
    function showCitizenForm() {
        const roleSelection = document.getElementById('roleSelection');
        const citizenForm = document.getElementById('citizenForm');
        const workerForm = document.getElementById('workerForm');
        
        roleSelection.classList.add('hidden');
        citizenForm.classList.remove('hidden');
        workerForm.classList.add('hidden');
        
        citizenForm.classList.add('slide-in-right');
    }
    
    function showWorkerForm() {
        const roleSelection = document.getElementById('roleSelection');
        const citizenForm = document.getElementById('citizenForm');
        const workerForm = document.getElementById('workerForm');
        
        roleSelection.classList.add('hidden');
        citizenForm.classList.add('hidden');
        workerForm.classList.remove('hidden');
        
        workerForm.classList.add('slide-in-right');
    }
    
    function resetSignupForms() {
        // Reset role selection
        const roleRadios = document.querySelectorAll('input[name="role"]');
        roleRadios.forEach(radio => {
            radio.checked = false;
        });
        
        // Reset Next button
        const nextToFormBtn = document.getElementById('nextToForm');
        if (nextToFormBtn) {
            nextToFormBtn.disabled = true;
            nextToFormBtn.classList.add('bg-gray-400', 'cursor-not-allowed');
            nextToFormBtn.classList.remove('bg-green-600', 'hover:bg-green-700');
        }
        
        // Reset all form inputs
        const forms = [document.getElementById('citizenRegistrationForm'), document.getElementById('workerRegistrationForm')];
        forms.forEach(form => {
            if (form) {
                form.reset();
            }
        });
    }
    
    // ========================================
    // Form Validation and Submission
    // ========================================
    
    function initFormHandling() {
        // Login Form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', handleLoginSubmit);
        }
        
        // Citizen Registration Form
        const citizenForm = document.getElementById('citizenRegistrationForm');
        if (citizenForm) {
            citizenForm.addEventListener('submit', handleCitizenRegistration);
        }
        
        // Worker Registration Form
        const workerForm = document.getElementById('workerRegistrationForm');
        if (workerForm) {
            workerForm.addEventListener('submit', handleWorkerRegistration);
        }
        
        // Contact Form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', handleContactSubmit);
        }
    }
    
    function handleLoginSubmit(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Basic validation
        if (!email || !password) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Logging in...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showMessage('Login successful! Redirecting to your profile...', 'success');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Close modal and redirect to citizen profile
            setTimeout(() => {
                closeModal(loginModal);
                loginForm.reset();
                window.location.href = 'citizen-profile.html';
            }, 2000);
        }, 1500);
    }
    
    function handleCitizenRegistration(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Validation
        if (!validateCitizenForm(data)) {
            return;
        }
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Registering...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showMessage('Citizen registration successful! Welcome to TrashSmart!', 'success');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Close modal and redirect to citizen profile
            setTimeout(() => {
                closeModal(signupModal);
                resetSignupForms();
                showRoleSelection();
                window.location.href = 'citizen-profile.html';
            }, 2000);
        }, 1500);
    }
    
    function handleWorkerRegistration(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Validation
        if (!validateWorkerForm(data)) {
            return;
        }
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Registering...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showMessage('Worker registration successful! Welcome to TrashSmart!', 'success');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Close modal and redirect to worker complaint page
            setTimeout(() => {
                closeModal(signupModal);
                resetSignupForms();
                showRoleSelection();
                window.location.href = 'worker-complaint.html';
            }, 2000);
        }, 1500);
    }
    
    function handleContactSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Validation
        if (!validateContactForm(data)) {
            return;
        }
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showMessage('Message sent successfully! We\'ll get back to you soon.', 'success');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Reset form
            e.target.reset();
        }, 1500);
    }
    
    // ========================================
    // Form Validation Functions
    // ========================================
    
    function validateCitizenForm(data) {
        // Check required fields
        const requiredFields = ['firstName', 'lastName', 'dateOfBirth', 'district', 'address', 'nearestTown', 'phone', 'email', 'password', 'confirmPassword'];
        
        for (let field of requiredFields) {
            if (!data[field] || data[field].trim() === '') {
                showMessage(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field`, 'error');
                return false;
            }
        }
        
        // Email validation
        if (!isValidEmail(data.email)) {
            showMessage('Please enter a valid email address', 'error');
            return false;
        }
        
        // Phone validation
        if (!isValidPhone(data.phone)) {
            showMessage('Please enter a valid phone number', 'error');
            return false;
        }
        
        // Password validation
        if (data.password.length < 8) {
            showMessage('Password must be at least 8 characters long', 'error');
            return false;
        }
        
        // Password confirmation
        if (data.password !== data.confirmPassword) {
            showMessage('Passwords do not match', 'error');
            return false;
        }
        
        return true;
    }
    
    function validateWorkerForm(data) {
        // Check required fields
        const requiredFields = ['firstName', 'lastName', 'nic', 'jobRole', 'phone', 'email', 'password', 'confirmPassword'];
        
        for (let field of requiredFields) {
            if (!data[field] || data[field].trim() === '') {
                showMessage(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field`, 'error');
                return false;
            }
        }
        
        // Email validation
        if (!isValidEmail(data.email)) {
            showMessage('Please enter a valid email address', 'error');
            return false;
        }
        
        // Phone validation
        if (!isValidPhone(data.phone)) {
            showMessage('Please enter a valid phone number', 'error');
            return false;
        }
        
        // Password validation
        if (data.password.length < 8) {
            showMessage('Password must be at least 8 characters long', 'error');
            return false;
        }
        
        // Password confirmation
        if (data.password !== data.confirmPassword) {
            showMessage('Passwords do not match', 'error');
            return false;
        }
        
        return true;
    }
    
    function validateContactForm(data) {
        // Check required fields
        const requiredFields = ['fullName', 'email', 'comment'];
        
        for (let field of requiredFields) {
            if (!data[field] || data[field].trim() === '') {
                showMessage(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field`, 'error');
                return false;
            }
        }
        
        // Email validation
        if (!isValidEmail(data.email)) {
            showMessage('Please enter a valid email address', 'error');
            return false;
        }
        
        return true;
    }
    
    // ========================================
    // Utility Functions
    // ========================================
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }
    
    function showMessage(message, type = 'info') {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.message-toast');
        existingMessages.forEach(msg => msg.remove());
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-toast fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${getMessageClasses(type)}`;
        messageDiv.innerHTML = `
            <div class="flex items-center">
                <i class="${getMessageIcon(type)} mr-3"></i>
                <span>${message}</span>
                <button class="ml-4 text-lg hover:opacity-70" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(messageDiv);
        
        // Animate in
        setTimeout(() => {
            messageDiv.classList.remove('translate-x-full');
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentElement) {
                messageDiv.classList.add('translate-x-full');
                setTimeout(() => {
                    if (messageDiv.parentElement) {
                        messageDiv.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
    function getMessageClasses(type) {
        switch (type) {
            case 'success':
                return 'bg-green-100 border border-green-400 text-green-700';
            case 'error':
                return 'bg-red-100 border border-red-400 text-red-700';
            case 'warning':
                return 'bg-yellow-100 border border-yellow-400 text-yellow-700';
            default:
                return 'bg-blue-100 border border-blue-400 text-blue-700';
        }
    }
    
    function getMessageIcon(type) {
        switch (type) {
            case 'success':
                return 'fas fa-check-circle';
            case 'error':
                return 'fas fa-exclamation-circle';
            case 'warning':
                return 'fas fa-exclamation-triangle';
            default:
                return 'fas fa-info-circle';
        }
    }
    
    // ========================================
    // Smooth Scrolling
    // ========================================
    
    function initSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // ========================================
    // Scroll Effects
    // ========================================
    
    function initScrollEffects() {
        // Header background on scroll
        const header = document.querySelector('header');
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('bg-white/95', 'backdrop-blur');
                header.classList.remove('bg-white');
            } else {
                header.classList.remove('bg-white/95', 'backdrop-blur');
                header.classList.add('bg-white');
            }
        });
        
        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll('.card, .section-title, .section-subtitle');
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    // ========================================
    // Password Strength Indicator
    // ========================================
    
    function initPasswordStrength() {
        const passwordInputs = document.querySelectorAll('input[type="password"]');
        
        passwordInputs.forEach(input => {
            input.addEventListener('input', function() {
                const strength = calculatePasswordStrength(this.value);
                updatePasswordStrengthIndicator(this, strength);
            });
        });
    }
    
    function calculatePasswordStrength(password) {
        let score = 0;
        
        if (password.length >= 8) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        return score;
    }
    
    function updatePasswordStrengthIndicator(input, strength) {
        // Remove existing indicator
        const existingIndicator = input.parentElement.querySelector('.password-strength');
        if (existingIndicator) {
            existingIndicator.remove();
        }
        
        if (input.value.length === 0) return;
        
        const strengthText = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
        const strengthColors = ['text-red-500', 'text-orange-500', 'text-yellow-500', 'text-blue-500', 'text-green-500'];
        
        const indicator = document.createElement('div');
        indicator.className = `password-strength text-xs mt-1 ${strengthColors[strength - 1] || 'text-gray-500'}`;
        indicator.textContent = strengthText[strength - 1] || 'Very Weak';
        
        input.parentElement.appendChild(indicator);
    }
    
    // ========================================
    // Initialize All Functions
    // ========================================
    
    function init() {
        console.log('TrashSmart - Initializing...');
        
        // Initialize all components
        initMobileMenu();
        initModals();
        initSignupSteps();
        initFormHandling();
        initSmoothScrolling();
        initScrollEffects();
        initPasswordStrength();
        
        console.log('TrashSmart - Initialization complete!');
    }
    
    // Start the application
    init();
    
});

// ========================================
// Global Functions (accessible from HTML)
// ========================================

// Function to show messages globally
window.showMessage = function(message, type) {
    // This will be handled by the main script
    console.log(`${type.toUpperCase()}: ${message}`);
};

// Function to close modals globally
window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    }
};

// ========================================
// End of Main JavaScript File
// ========================================
