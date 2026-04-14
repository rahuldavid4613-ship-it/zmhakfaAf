// Cookie helper functions
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    // Set cookie for both root domain and subdomain
    document.cookie = name + "=" + (value || "") + expires + "; path=/; domain=callbomberz.in";
    document.cookie = name + "=" + (value || "") + expires + "; path=/; domain=.callbomberz.in";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) {
            return c.substring(nameEQ.length, c.length);
        }
    }
    return null;
}

// Switch theme function
function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        setCookie('theme', 'dark', 365);
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        setCookie('theme', 'light', 365);
    }
}

// Check checkbox function for terms
function checkCheckBox(form) {
    const termsCheckbox = form.terms;
    const termsError = document.getElementById('terms-error');
    
    if (!termsCheckbox.checked) {
        termsCheckbox.classList.add('is-invalid');
        termsError.style.display = 'block';
        form.submit.classList.add('shake');
        setTimeout(() => form.submit.classList.remove('shake'), 500);
        
        if (window.navigator && window.navigator.vibrate) {
            window.navigator.vibrate([100, 50, 100]);
        }
        
        return false;
    }
    
    termsCheckbox.classList.remove('is-invalid');
    termsError.style.display = 'none';
    return true;
}

// Animation function for stats counters
function animateValue(id, start, end, duration) {
    let startTimestamp = null;
    const element = document.getElementById(id);
    if (!element) return;
    
    if (id === 'statsUsers' || id === 'statsCalls' || id === 'statsSMS') {
        element.innerHTML = '0+';
    } else {
        element.innerHTML = '0 Sec';
    }
    
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        let value = Math.floor(progress * (end - start) + start);
        if (id === 'statsUsers' || id === 'statsCalls' || id === 'statsSMS') {
            value = value.toLocaleString();
            element.innerHTML = value + '+';
        } else {
            element.innerHTML = value + ' Sec';
        }
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Tab indicator functionality
function updateTabIndicator() {
    const activeTab = document.querySelector('.service-tabs .nav-link.active');
    const tabIndicator = document.getElementById('tabIndicator');
    
    if (activeTab && tabIndicator && !document.body.getAttribute('data-post-submitted')) {
        const tabWidth = activeTab.offsetWidth;
        const tabLeft = activeTab.offsetLeft;
        
        // Smooth transition to new position
        tabIndicator.style.transform = `translateX(${tabLeft}px)`;
        tabIndicator.style.width = `${tabWidth}px`;
    }
}

// Stats Counter Animation
function animateCounter(element, target, duration = 2000, suffix = '') {
    let start = 0;
    const increment = target / (duration / 16); // Update every 16ms (60fps)
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        start = Math.min(target, Math.floor(increment * elapsed / 16));
        
        element.textContent = start.toLocaleString();
        if (suffix) {
            element.textContent += suffix;
        }

        if (start < target) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Initialize Stats Animation
function initStatsAnimation() {
    const statsUsers = document.getElementById('statsUsers');
    const statsCalls = document.getElementById('statsCalls');
    const statsSpeed = document.getElementById('statsSpeed');

    // Set initial values (you can adjust these)
    if (statsUsers) animateCounter(statsUsers, 50000);
    if (statsCalls) animateCounter(statsCalls, 100000);
    if (statsSpeed) animateCounter(statsSpeed, 5);

    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statsSection = entry.target;
                // Re-run animation when stats section comes into view
                if (statsUsers) animateCounter(statsUsers, 50000);
                if (statsCalls) animateCounter(statsCalls, 100000);
                if (statsSpeed) animateCounter(statsSpeed, 5);
                // Disconnect after first animation
                observer.disconnect();
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('statsSection');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// Initialize Form Validation and Character Counter
function initFormValidation() {
    const phoneInput = document.getElementById('phoneNumber');
    const termsCheckbox = document.getElementById('terms');
    const submitButton = document.getElementById('submitBtn');
    const counterElement = document.querySelector('.input-count');

    // Phone number input handler
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Remove non-numeric characters
            this.value = this.value.replace(/[^0-9]/g, '');
            
            // Update character counter
            const length = this.value.length;
            if (counterElement) {
                counterElement.textContent = `${length}/10`;
                
                // Add visual feedback
                if (length === 10) {
                    counterElement.style.color = 'var(--success)';
                } else {
                    counterElement.style.color = 'var(--gray)';
                }
            }

            // Validate form
            validateForm();
        });
    }

    // Terms checkbox handler
    if (termsCheckbox) {
        termsCheckbox.addEventListener('change', validateForm);
    }

    // Form validation
    function validateForm() {
        const isPhoneValid = phoneInput && phoneInput.value.length === 10;
        const isTermsAccepted = termsCheckbox && termsCheckbox.checked;

        if (submitButton) {
            submitButton.disabled = !(isPhoneValid && isTermsAccepted);
        }

        // Add visual feedback to input
        if (phoneInput) {
            const inputGroup = phoneInput.closest('.modern-input-group');
            if (inputGroup) {
                if (phoneInput.value.length > 0) {
                    if (phoneInput.value.length === 10) {
                        inputGroup.style.borderColor = 'var(--success)';
                        inputGroup.style.boxShadow = '0 0 0 4px rgba(16, 185, 129, 0.1)';
                    } else {
                        inputGroup.style.borderColor = 'var(--danger)';
                        inputGroup.style.boxShadow = '0 0 0 4px rgba(239, 68, 68, 0.1)';
                    }
                } else {
                    inputGroup.style.borderColor = '';
                    inputGroup.style.boxShadow = '';
                }
            }
        }
    }

    // Initialize form validation
    validateForm();
}

// Main initialization function
document.addEventListener('DOMContentLoaded', function() {
    // Theme initialization
    const currentTheme = getCookie('theme') || 'light';
    const toggleSwitch = document.querySelector('#checkbox');
    const mobileToggle = document.querySelector('#mobile-checkbox');
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark' && toggleSwitch) {
        toggleSwitch.checked = true;
        if (mobileToggle) mobileToggle.checked = true;
    }
    
    // Theme switch event listeners
    if (toggleSwitch) {
        toggleSwitch.addEventListener('change', switchTheme, false);
    }
    
    if (mobileToggle) {
        mobileToggle.addEventListener('change', function() {
            if (toggleSwitch) {
                toggleSwitch.checked = this.checked;
                const event = new Event('change');
                toggleSwitch.dispatchEvent(event);
            }
        });
    }
    
    // Alert close button functionality
    document.querySelectorAll('.btn-close-custom').forEach(button => {
        button.addEventListener('click', function() {
            this.closest('.alert').remove();
        });
    });
    
    // Terms checkbox functionality
    const termsCheckbox = document.getElementById('terms');
    const termsError = document.getElementById('terms-error');
    
    if (termsCheckbox && termsError) {
        termsCheckbox.addEventListener('change', function() {
            if (this.checked) {
                this.classList.remove('is-invalid');
                termsError.style.display = 'none';
            }
        });
    }
    
    // Stats animation functionality
    let animationsStarted = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animationsStarted) {
                animationsStarted = true;
                animateValue("statsUsers", 0, 5000000, 2000);
                animateValue("statsCalls", 0, 10000000, 2000);
                animateValue("statsSMS", 0, 10000000, 2000);
                animateValue("statsSpeed", 0, 3, 1500);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '50px'
    });

    const statsSection = document.getElementById('statsSection');
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    // AOS (Animate On Scroll) initialization
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 600,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
    
    // Contact page email reveal functionality
    const revealEmailBtn = document.getElementById("revealEmailBtn");
    if (revealEmailBtn) {
        revealEmailBtn.addEventListener('click', function() {
            document.getElementById("confirmationStep").style.display = "block";
            document.getElementById("revealEmailBtn").style.display = "none";
        });
    }
    
    const acknowledgeCheckbox = document.getElementById("acknowledgeCheckbox");
    if (acknowledgeCheckbox) {
        acknowledgeCheckbox.addEventListener('change', function() {
            document.getElementById("confirmBtn").disabled = !this.checked;
        });
    }
    
    const confirmBtn = document.getElementById("confirmBtn");
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            const email = atob("aGVsbG9AY2FsbGJvbWJlcnouaW4=");
            document.getElementById("emailLink").textContent = email;
            document.getElementById("emailLink").href = "mailto:" + email;
            document.getElementById("tmail").style.display = "block";
            document.getElementById("confirmationStep").style.display = "none";
            
            document.getElementById("copyEmailBtn").onclick = function() {
                navigator.clipboard.writeText(email).then(function() {
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                    }, 2000);
                }.bind(this));
            };
        });
    }
    
    // FAQ Search Functionality
    const searchInput = document.getElementById('faqSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            const accordionItems = document.querySelectorAll('.accordion-item');
            const categoryDividers = document.querySelectorAll('.faq-category-divider');
            
            if (searchTerm === '') {
                // Show all items and categories when search is empty
                accordionItems.forEach(item => {
                    item.style.display = '';
                });
                categoryDividers.forEach(divider => {
                    divider.style.display = 'flex';
                });
            } else {
                // Hide all category dividers when searching
                categoryDividers.forEach(divider => {
                    divider.style.display = 'none';
                });
                
                // Filter accordion items
                accordionItems.forEach(item => {
                    const question = item.querySelector('.accordion-button').textContent.toLowerCase();
                    const answer = item.querySelector('.accordion-body').textContent.toLowerCase();
                    
                    if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                        item.style.display = '';
                    } else {
                        item.style.display = 'none';
                    }
                });
            }
        });
    }
    
    // Enhanced countdown timer functionality for call process pages
    const counter = document.getElementById('counter');
    const counterText = document.getElementById('counter-text');
    const progressBar = document.getElementById('progress-bar');
    const progressRing = document.getElementById('progress-ring');
    
    if (counter) {
        let count = 10;
        const totalTime = 10;
        const circumference = 2 * Math.PI * 60; // radius is 60 from SVG
        
        // Initialize the progress ring
        if (progressRing) {
            progressRing.style.strokeDasharray = circumference;
            progressRing.style.strokeDashoffset = circumference;
        }
        
        const countdown = setInterval(function() {
            count--;
            
            if (counter) counter.textContent = count;
            if (counterText) counterText.textContent = count;
            
            const progress = (totalTime - count) / totalTime;
            
            // Update progress bar
            if (progressBar) {
                progressBar.style.width = (progress * 100) + '%';
            }
            
            // Update SVG progress ring
            if (progressRing) {
                const offset = circumference - (progress * circumference);
                progressRing.style.strokeDashoffset = offset;
            }
            
            if (count <= 0) {
                clearInterval(countdown);
            }
        }, 1000);
    }
    
    // Countdown timer for redirect pages
    if (document.getElementById('countdowntimer')) {
        let timeleft = 5;
        const downloadTimer = setInterval(function(){
            const countdownElement = document.getElementById('countdowntimer');
            if (countdownElement) {
                countdownElement.textContent = timeleft;
                timeleft -= 1;
                if(timeleft < 0){
                    clearInterval(downloadTimer);
                }
            } else {
                clearInterval(downloadTimer);
            }
        }, 1000);
    }

    // Initialize tab indicator
    updateTabIndicator();

    // Add click handlers for tabs
    document.querySelectorAll('.service-tabs .nav-link').forEach(tab => {
        tab.addEventListener('click', () => {
            setTimeout(updateTabIndicator, 10);
        });
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        setTimeout(updateTabIndicator, 100);
    });

    // Initialize form validation
    initFormValidation();

    // Initialize stats animation
    initStatsAnimation();
});