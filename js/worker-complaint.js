// Worker Complaint Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initMobileMenu();
    initComplaintForm();
    initLogout();
    initImageUpload();
    
    // Show welcome message
    setTimeout(() => {
        showMessage('Welcome back, Kamal!', 'success');
    }, 1000);
});

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenuBtn.contains(event.target) && !mobileMenu.contains(event.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
        
        // Close mobile menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                mobileMenu.classList.add('hidden');
            }
        });
    }
}

// Complaint Form Functionality
function initComplaintForm() {
    const complaintForm = document.getElementById('complaintForm');
    const submitBtn = document.getElementById('submitBtn');
    
    if (complaintForm && submitBtn) {
        complaintForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get form data
            const formData = new FormData(complaintForm);
            const data = Object.fromEntries(formData);
            
            // Validate required fields
            if (!data.fullName || !data.email || !data.phone || !data.complaint) {
                showMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // Validate phone number (basic validation)
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(data.phone)) {
                showMessage('Please enter a valid phone number.', 'error');
                return;
            }
            
            // Show loading state
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Submitting...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                showMessage('Complaint submitted successfully. Thank you!', 'success');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Clear form
                complaintForm.reset();
                
                // Reset image upload display
                resetImageUpload();
                
            }, 2000);
        });
    }
}

// Image Upload Functionality
function initImageUpload() {
    const imageInput = document.getElementById('image');
    const uploadLabel = document.querySelector('label[for="image"]');
    
    if (imageInput && uploadLabel) {
        imageInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            
            if (file) {
                // Validate file type
                if (!file.type.startsWith('image/')) {
                    showMessage('Please select an image file.', 'error');
                    this.value = '';
                    return;
                }
                
                // Validate file size (10MB limit)
                const maxSize = 10 * 1024 * 1024; // 10MB
                if (file.size > maxSize) {
                    showMessage('Image size should be less than 10MB.', 'error');
                    this.value = '';
                    return;
                }
                
                // Display selected file name
                const fileName = file.name;
                uploadLabel.innerHTML = `
                    <div class="flex flex-col items-center justify-center pt-5 pb-6">
                        <i class="fas fa-check-circle text-3xl text-green-500 mb-2"></i>
                        <p class="mb-2 text-sm text-gray-600">
                            <span class="font-semibold">File selected:</span>
                        </p>
                        <p class="text-xs text-gray-500">${fileName}</p>
                    </div>
                `;
                
                showMessage('Image uploaded successfully!', 'success');
            }
        });
    }
}

// Reset Image Upload Display
function resetImageUpload() {
    const uploadLabel = document.querySelector('label[for="image"]');
    if (uploadLabel) {
        uploadLabel.innerHTML = `
            <div class="flex flex-col items-center justify-center pt-5 pb-6">
                <i class="fas fa-cloud-upload-alt text-3xl text-gray-400 mb-2"></i>
                <p class="mb-2 text-sm text-gray-500">
                    <span class="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p class="text-xs text-gray-500">PNG, JPG, JPEG up to 10MB</p>
            </div>
        `;
    }
}

// Logout Functionality
function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
    
    function handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            showMessage('Logging out...', 'info');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    if (mobileLogoutBtn) {
        mobileLogoutBtn.addEventListener('click', handleLogout);
    }
}

// Toast Message Functionality
function showMessage(message, type = 'info') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast-message');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast-message fixed top-24 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    // Set background color based on type
    let bgColor, textColor, icon;
    switch (type) {
        case 'success':
            bgColor = 'bg-green-500';
            textColor = 'text-white';
            icon = 'fas fa-check-circle';
            break;
        case 'error':
            bgColor = 'bg-red-500';
            textColor = 'text-white';
            icon = 'fas fa-exclamation-circle';
            break;
        case 'warning':
            bgColor = 'bg-yellow-500';
            textColor = 'text-white';
            icon = 'fas fa-exclamation-triangle';
            break;
        default:
            bgColor = 'bg-blue-500';
            textColor = 'text-white';
            icon = 'fas fa-info-circle';
    }
    
    toast.className += ` ${bgColor} ${textColor}`;
    toast.innerHTML = `
        <div class="flex items-center">
            <i class="${icon} mr-3"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.classList.add('translate-x-full');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, 5000);
    
    // Allow manual close
    toast.addEventListener('click', function() {
        toast.classList.add('translate-x-full');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add hover effects for form inputs
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('ring-2', 'ring-green-200');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('ring-2', 'ring-green-200');
    });
});

// Keyboard navigation support
document.addEventListener('keydown', function(event) {
    // Escape key to close mobile menu
    if (event.key === 'Escape') {
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    }
    
    // Enter key to submit form when focused on submit button
    if (event.key === 'Enter' && event.target.id === 'submitBtn') {
        event.preventDefault();
        document.getElementById('complaintForm').dispatchEvent(new Event('submit'));
    }
}); 