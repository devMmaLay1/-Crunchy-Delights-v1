// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function () {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = this.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu when clicking on a nav link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Back to top button
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                // Here you would typically send the email to your server
                console.log('Subscribed with email:', emailInput.value);

                // Show success message
                const successMessage = document.createElement('p');
                successMessage.textContent = 'Thank you for subscribing!';
                successMessage.style.color = 'white';
                successMessage.style.marginTop = '1rem';
                successMessage.style.fontWeight = '500';

                // Remove any existing success message
                const existingMessage = this.nextElementSibling;
                if (existingMessage && existingMessage.classList.contains('success-message')) {
                    existingMessage.remove();
                }

                this.after(successMessage);
                successMessage.classList.add('success-message');

                // Clear the input
                emailInput.value = '';

                // Remove success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.opacity = '0';
                    setTimeout(() => {
                        successMessage.remove();
                    }, 300);
                }, 5000);
            }
        });
    }

    // Initialize AOS (Animate On Scroll) if included
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true
        });
    }

    // Recipe filtering functionality (for the blog page)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const recipeCards = document.querySelectorAll('.recipe-card');

    if (filterButtons.length > 0 && recipeCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked button
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                // Filter recipe cards
                recipeCards.forEach(card => {
                    if (filter === 'all') {
                        card.style.display = 'block';
                    } else {
                        if (card.classList.contains(filter)) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    }

                    // Re-trigger animation
                    card.style.animation = 'none';
                    card.offsetHeight; // Trigger reflow
                    card.style.animation = null;
                });
            });
        });
    }

    // Initialize AOS (Animate On Scroll)
    initAOS();

    // Handle form submission
    initNewsletterForm();

    // Initialize smooth scrolling
    initSmoothScrolling();

    // Add scroll event for header
    window.addEventListener('scroll', handleScroll);

    // Add animation to features on scroll
    initScrollAnimations();

    // Save Recipe Functionality
    // Initialize saved recipes from local storage
    let savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || [];

    // Update save buttons state based on saved recipes
    function updateSaveButtons() {
        document.querySelectorAll('.save-recipe').forEach(button => {
            const recipeId = button.getAttribute('data-recipe-id');
            if (savedRecipes.includes(recipeId)) {
                button.classList.add('saved');
                button.setAttribute('aria-label', 'Remove from saved recipes');
            } else {
                button.classList.remove('saved');
                button.setAttribute('aria-label', 'Save recipe');
            }
        });
    }

    // Save/Remove recipe
    function toggleSaveRecipe(button) {
        const recipeId = button.getAttribute('data-recipe-id');
        const isSaved = button.classList.contains('saved');

        if (isSaved) {
            // Remove from saved
            savedRecipes = savedRecipes.filter(id => id !== recipeId);
            button.classList.remove('saved');
            button.setAttribute('aria-label', 'Save recipe');
            showNotification('Recipe removed from saved items');
        } else {
            // Add to saved
            savedRecipes.push(recipeId);
            button.classList.add('saved');
            button.setAttribute('aria-label', 'Remove from saved recipes');
            showNotification('Recipe saved!');
        }

        // Update local storage
        localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    }

    // Show notification
    function showNotification(message) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.save-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'save-notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        // Trigger animation
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        // Remove notification after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Initialize save buttons
    updateSaveButtons();

    // Add click event listeners
    document.addEventListener('click', function (e) {
        const saveButton = e.target.closest('.save-recipe');
        if (saveButton) {
            e.preventDefault();
            toggleSaveRecipe(saveButton);
        }
    });

    // Toggle nutrition information
    document.addEventListener('click', function (e) {
        if (e.target.closest('.nutrition-header')) {
            const header = e.target.closest('.nutrition-header');
            const details = header.nextElementSibling;
            header.classList.toggle('collapsed');
            details.classList.toggle('show');
        }
    });

    // Print Recipe Functionality
    document.addEventListener('click', function (e) {
        if (e.target.closest('.print-recipe')) {
            const button = e.target.closest('.print-recipe');
            const recipeCard = button.closest('.recipe-card');
            const recipeTitle = recipeCard.querySelector('h3').textContent;
            const recipeCategory = recipeCard.querySelector('.recipe-category').textContent;
            const recipeDescription = recipeCard.querySelector('p').textContent;
            const recipeImage = recipeCard.querySelector('img').src;
            const recipeTime = recipeCard.querySelector('.recipe-time')?.textContent || 'N/A';

            // Get nutrition info
            const nutritionItems = Array.from(recipeCard.querySelectorAll('.nutrition-item')).map(item => ({
                name: item.querySelector('span:first-child').textContent,
                value: item.querySelector('.nutrition-value').textContent
            }));

            // Create print window
            const printWindow = window.open('', '', 'width=800,height=900');

            // Create print content
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>${recipeTitle} - Crunchy Delights</title>
                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
                    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
                    <style>
                        body { 
                            font-family: 'Inter', sans-serif; 
                            line-height: 1.6; 
                            color: #333; 
                            max-width: 800px; 
                            margin: 0 auto; 
                            padding: 20px;
                        }
                        .print-header { 
                            text-align: center; 
                            margin-bottom: 20px;
                            border-bottom: 2px solid #f5f5f5;
                            padding-bottom: 20px;
                        }
                        .print-header h1 { 
                            margin: 0; 
                            color: #2c3e50;
                        }
                        .print-meta { 
                            display: flex; 
                            justify-content: center; 
                            gap: 20px; 
                            margin: 10px 0; 
                            color: #7f8c8d;
                            font-size: 0.9em;
                        }
                        .print-image { 
                            width: 100%; 
                            max-height: 300px; 
                            object-fit: cover; 
                            border-radius: 8px;
                            margin: 15px 0;
                        }
                        .print-description { 
                            margin: 20px 0; 
                            font-size: 1.1em;
                            line-height: 1.7;
                        }
                        .nutrition-section { 
                            margin: 25px 0; 
                            border: 1px solid #eee;
                            border-radius: 8px;
                            padding: 15px;
                        }
                        .nutrition-section h3 { 
                            margin-top: 0; 
                            color: #2c3e50;
                            border-bottom: 1px solid #eee;
                            padding-bottom: 10px;
                        }
                        .nutrition-grid { 
                            display: grid; 
                            grid-template-columns: repeat(3, 1fr); 
                            gap: 15px;
                        }
                        .nutrition-item { 
                            text-align: center; 
                            padding: 10px;
                            background: #f9f9f9;
                            border-radius: 5px;
                        }
                        .nutrition-value { 
                            display: block; 
                            font-weight: bold; 
                            font-size: 1.2em; 
                            color: #2c3e50;
                            margin-top: 5px;
                        }
                        .print-footer { 
                            margin-top: 40px; 
                            text-align: center; 
                            font-size: 0.9em; 
                            color: #7f8c8d;
                            border-top: 1px solid #eee;
                            padding-top: 20px;
                        }
                        @media print {
                            body { padding: 0; }
                            .print-header { padding-top: 0; }
                            .no-print { display: none; }
                        }
                    </style>
                </head>
                <body>
                    <div class="print-header">
                        <h1>${recipeTitle}</h1>
                        <div class="print-meta">
                            <span><i class="fas fa-utensils"></i> ${recipeCategory}</span>
                            <span><i class="far fa-clock"></i> ${recipeTime}</span>
                        </div>
                    </div>
                    
                    <img src="${recipeImage}" alt="${recipeTitle}" class="print-image">
                    
                    <div class="print-description">
                        ${recipeDescription}
                    </div>
                    
                    <div class="nutrition-section">
                        <h3>Nutrition Information</h3>
                        <div class="nutrition-grid">
                            ${nutritionItems.map(item => `
                                <div class="nutrition-item">
                                    <span>${item.name}</span>
                                    <span class="nutrition-value">${item.value}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="print-footer">
                        <p>Printed from Crunchy Delights • ${new Date().toLocaleDateString()}</p>
                        <p class="no-print">This printout is for personal use only. All recipes are property of Crunchy Delights.</p>
                    </div>
                    
                    <script>
                        // Auto-print when the window loads
                        window.onload = function() {
                            setTimeout(function() {
                                window.print();
                                // Close the window after printing
                                window.onafterprint = function() {
                                    window.close();
                                };
                            }, 500);
                        };
                    </script>
                </body>
                </html>
            `);

            printWindow.document.close();
        }
    });

    // Toggle recipe instructions
    function initRecipeToggles() {
        document.addEventListener('click', function (e) {
            const toggleBtn = e.target.closest('.toggle-instructions');
            if (!toggleBtn) return;

            const recipeCard = toggleBtn.closest('.recipe-card');
            const instructionsSection = recipeCard.querySelector('.instructions');
            const icon = toggleBtn.querySelector('i');

            // Toggle the active class on the button
            toggleBtn.classList.toggle('active');

            // Toggle the instructions section
            if (instructionsSection.style.display === 'block') {
                instructionsSection.style.display = 'none';
                toggleBtn.innerHTML = '<i class="fas fa-book-open"></i> Show Instructions';
            } else {
                instructionsSection.style.display = 'block';
                toggleBtn.innerHTML = '<i class="fas fa-book-open"></i> Hide Instructions';

                // Smooth scroll to the instructions
                instructionsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }

    // Initialize recipe toggles
    initRecipeToggles();

    // Add styles to the document
    const saveNotificationCSS = `
    .save-notification {
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: var(--primary);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        pointer-events: none;
        font-weight: 500;
    }

    .save-notification.show {
        transform: translateX(-50%) translateY(0);
        opacity: 1;
    }

    @media (max-width: 768px) {
        .save-notification {
            width: 90%;
            text-align: center;
            padding: 0.8rem 1.5rem;
        }
    }
    `;

    const styleElement = document.createElement('style');
    styleElement.textContent = saveNotificationCSS;
    document.head.appendChild(styleElement);

    // Add a simple loading animation for images
    document.addEventListener('DOMContentLoaded', function () {
        const images = document.querySelectorAll('img');

        images.forEach(img => {
            // Add loading class
            img.classList.add('img-loading');

            // When image is loaded, remove loading class
            if (img.complete) {
                handleImageLoad(img);
            } else {
                img.addEventListener('load', function () {
                    handleImageLoad(img);
                });

                // In case the image fails to load
                img.addEventListener('error', function () {
                    handleImageLoad(img);
                });
            }
        });

        function handleImageLoad(img) {
            img.classList.remove('img-loading');
            img.classList.add('img-loaded');
        }
    });

    // View Recipe Modal Logic (event delegation)
    document.addEventListener('click', function (e) {
        const link = e.target.closest('.view-recipe-link');
        if (link) {
            e.preventDefault();
            document.getElementById('modalTitle').textContent = link.dataset.title;
            document.getElementById('modalDifficulty').textContent = link.dataset.difficulty;
            document.getElementById('modalServings').textContent = link.dataset.servings;
            // Ingredients
            var ingList = link.dataset.ingredients.split(';');
            document.getElementById('modalIngredients').innerHTML = '<ul>' + ingList.map(i => '<li>' + i + '</li>').join('') + '</ul>';
            // Instructions
            var instList = link.dataset.instructions.split(';');
            document.getElementById('modalInstructions').innerHTML = '<ol>' + instList.map(i => '<li>' + i + '</li>').join('') + '</ol>';
            const modal = document.getElementById('recipeModal');
            modal.style.display = 'flex';
            modal.classList.add('show');
        }
    });
    var closeModalBtn = document.querySelector('.close-modal');
    if (closeModalBtn) {
        closeModalBtn.onclick = function () {
            const modal = document.getElementById('recipeModal');
            modal.style.display = 'none';
            modal.classList.remove('show');
        };
    }
    window.onclick = function (event) {
        var modal = document.getElementById('recipeModal');
        if (event.target === modal) {
            modal.style.display = 'none';
            modal.classList.remove('show');
        }
    };
});

function initAOS() {
    // Simple AOS (Animate On Scroll) implementation
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .section-title, .newsletter');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial check
    animateOnScroll();

    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
}

function initNewsletterForm() {
    const emailForm = document.getElementById('emailForm');
    if (!emailForm) return;

    emailForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const emailInput = document.getElementById('email');
        const email = emailInput.value.trim();
        const successMessage = document.getElementById('successMessage');

        // Simple email validation
        if (!isValidEmail(email)) {
            showError(emailInput, 'Please enter a valid email address');
            return;
        }

        // Here you would typically send the email to your server
        console.log('Subscribed with email:', email);

        // Show success message
        if (successMessage) {
            successMessage.textContent = 'Thank you for subscribing!';
            successMessage.style.display = 'block';
            successMessage.style.opacity = '1';

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.opacity = '0';
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 300);
            }, 5000);
        }

        // Reset form
        this.reset();
    });

    // Real-time validation
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('input', function () {
            clearError(this);
        });
    }
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(input, message) {
    clearError(input);

    const formGroup = input.closest('.form-group');
    if (!formGroup) return;

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;

    // Add some basic styling
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '0.5rem';

    formGroup.appendChild(errorDiv);
    input.style.borderColor = '#e74c3c';

    // Remove error after 3 seconds
    setTimeout(() => {
        clearError(input);
    }, 3000);
}

function clearError(input) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;

    const error = formGroup.querySelector('.error-message');
    if (error) {
        error.remove();
    }

    input.style.borderColor = '';
}

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            // Don't prevent default behavior for # links
            if (targetId === '#') return;

            e.preventDefault();

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate the position to scroll to, accounting for the fixed header
                const headerOffset = 80; // Adjust this value based on your header height
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update URL without jumping
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                } else {
                    location.hash = targetId;
                }
            }
        });
    });
}

function handleScroll() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

function initScrollAnimations() {
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.feature-card, .section-title');

    animateElements.forEach((element, index) => {
        // Add initial styles
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        element.style.transitionDelay = `${index * 0.1}s`;
    });

    // Check if elements are in viewport on load
    checkIfInView();

    // Check on scroll
    window.addEventListener('scroll', checkIfInView);
}

function checkIfInView() {
    const elements = document.querySelectorAll('.feature-card, .section-title');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const isVisible = (elementTop >= 0) && (elementBottom <= window.innerHeight);

        if (isVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}
