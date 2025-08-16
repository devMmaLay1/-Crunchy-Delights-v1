// Recipe Page Interactive Functionality
(function() {
    'use strict';

    // Initialize when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        initServingAdjuster();
        initIngredientCheckboxes();
        initInstructionCheckboxes();
        initFollowButton();
    });

    // Serving Size Adjuster
    function initServingAdjuster() {
        const decreaseBtn = document.querySelector('.adjust-btn.decrease');
        const increaseBtn = document.querySelector('.adjust-btn.increase');
        const servingCount = document.querySelector('.serving-count');
        const ingredientAmounts = document.querySelectorAll('.ingredient-amount');

        if (!decreaseBtn || !increaseBtn || !servingCount) return;

        const originalServings = parseInt(servingCount.textContent);
        const originalAmounts = Array.from(ingredientAmounts).map(el => el.textContent);

        decreaseBtn.addEventListener('click', function() {
            const current = parseInt(servingCount.textContent);
            if (current > 1) {
                const newServings = current - 1;
                updateServings(newServings, originalServings, originalAmounts, ingredientAmounts, servingCount);
            }
        });

        increaseBtn.addEventListener('click', function() {
            const current = parseInt(servingCount.textContent);
            if (current < 12) { // Max 12 servings
                const newServings = current + 1;
                updateServings(newServings, originalServings, originalAmounts, ingredientAmounts, servingCount);
            }
        });
    }

    function updateServings(newServings, originalServings, originalAmounts, ingredientAmounts, servingCount) {
        const ratio = newServings / originalServings;
        
        servingCount.textContent = newServings;
        
        ingredientAmounts.forEach((element, index) => {
            const originalAmount = originalAmounts[index];
            const newAmount = scaleIngredient(originalAmount, ratio);
            element.textContent = newAmount;
        });

        // Add visual feedback
        servingCount.style.transform = 'scale(1.2)';
        servingCount.style.color = 'var(--primary)';
        setTimeout(() => {
            servingCount.style.transform = 'scale(1)';
            servingCount.style.color = '';
        }, 200);
    }

    function scaleIngredient(amount, ratio) {
        // Extract number and unit from ingredient amount
        const match = amount.match(/^(\d+(?:\.\d+)?(?:\/\d+)?)\s*(.*)$/);
        if (!match) return amount;

        const [, numberPart, unit] = match;
        let number = parseFloat(numberPart);
        
        // Handle fractions
        if (numberPart.includes('/')) {
            const [numerator, denominator] = numberPart.split('/');
            number = parseFloat(numerator) / parseFloat(denominator);
        }

        const scaledNumber = number * ratio;
        
        // Format the scaled number nicely
        let formattedNumber;
        if (scaledNumber < 1) {
            // Convert to fraction for small amounts
            const fraction = decimalToFraction(scaledNumber);
            formattedNumber = fraction;
        } else if (scaledNumber % 1 === 0) {
            formattedNumber = scaledNumber.toString();
        } else {
            formattedNumber = scaledNumber.toFixed(2).replace(/\.?0+$/, '');
        }

        return `${formattedNumber} ${unit}`.trim();
    }

    function decimalToFraction(decimal) {
        const tolerance = 1.0E-6;
        let h1 = 1, h2 = 0, k1 = 0, k2 = 1;
        let b = decimal;
        
        do {
            const a = Math.floor(b);
            let aux = h1; h1 = a * h1 + h2; h2 = aux;
            aux = k1; k1 = a * k1 + k2; k2 = aux;
            b = 1 / (b - a);
        } while (Math.abs(decimal - h1 / k1) > decimal * tolerance);

        return `${h1}/${k1}`;
    }

    // Ingredient Checkboxes
    function initIngredientCheckboxes() {
        const ingredientItems = document.querySelectorAll('.ingredient-item');
        
        ingredientItems.forEach(item => {
            const checkbox = item.querySelector('.ingredient-checkbox');
            if (!checkbox) return;

            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    item.classList.add('checked');
                    // Add completion animation
                    item.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        item.style.transform = 'scale(1)';
                    }, 150);
                } else {
                    item.classList.remove('checked');
                }
                
                updateIngredientProgress();
            });
        });
    }

    function updateIngredientProgress() {
        const totalIngredients = document.querySelectorAll('.ingredient-checkbox').length;
        const checkedIngredients = document.querySelectorAll('.ingredient-checkbox:checked').length;
        const progress = Math.round((checkedIngredients / totalIngredients) * 100);
        
        // You could add a progress bar here
        console.log(`Ingredients progress: ${progress}%`);
    }

    // Instruction Checkboxes
    function initInstructionCheckboxes() {
        const instructionSteps = document.querySelectorAll('.instruction-step');
        
        instructionSteps.forEach(step => {
            const checkbox = step.querySelector('.step-checkbox');
            if (!checkbox) return;

            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    step.classList.add('completed');
                    // Add completion animation
                    step.style.transform = 'translateX(10px)';
                    setTimeout(() => {
                        step.style.transform = 'translateX(0)';
                    }, 300);
                } else {
                    step.classList.remove('completed');
                }
                
                updateInstructionProgress();
            });
        });
    }

    function updateInstructionProgress() {
        const totalSteps = document.querySelectorAll('.step-checkbox').length;
        const completedSteps = document.querySelectorAll('.step-checkbox:checked').length;
        const progress = Math.round((completedSteps / totalSteps) * 100);
        
        // Show completion message when all steps are done
        if (progress === 100) {
            showCompletionMessage();
        }
        
        console.log(`Recipe progress: ${progress}%`);
    }

    function showCompletionMessage() {
        // Create completion notification
        const notification = document.createElement('div');
        notification.className = 'completion-notification';
        notification.innerHTML = `
            <div class="completion-content">
                <i class="fas fa-check-circle"></i>
                <span>Recipe completed! Enjoy your meal! 🎉</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }

    // Follow Button
    function initFollowButton() {
        const followBtn = document.querySelector('.follow-author');
        if (!followBtn) return;

        followBtn.addEventListener('click', function() {
            const authorSlug = this.getAttribute('data-author');
            const isFollowing = this.classList.contains('following');
            
            if (isFollowing) {
                // Unfollow
                this.classList.remove('following');
                this.innerHTML = 'Follow';
                showNotification(`Unfollowed author`);
            } else {
                // Follow
                this.classList.add('following');
                this.innerHTML = '<i class="fas fa-check"></i> Following';
                showNotification(`Now following this author!`);
            }
            
            // Save to localStorage
            const followedAuthors = JSON.parse(localStorage.getItem('followedAuthors') || '[]');
            if (isFollowing) {
                const index = followedAuthors.indexOf(authorSlug);
                if (index > -1) followedAuthors.splice(index, 1);
            } else {
                if (!followedAuthors.includes(authorSlug)) {
                    followedAuthors.push(authorSlug);
                }
            }
            localStorage.setItem('followedAuthors', JSON.stringify(followedAuthors));
        });

        // Check if already following
        const authorSlug = followBtn.getAttribute('data-author');
        const followedAuthors = JSON.parse(localStorage.getItem('followedAuthors') || '[]');
        if (followedAuthors.includes(authorSlug)) {
            followBtn.classList.add('following');
            followBtn.innerHTML = '<i class="fas fa-check"></i> Following';
        }
    }

    function showNotification(message) {
        // Remove existing notification
        const existing = document.querySelector('.follow-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'follow-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: var(--primary);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            opacity: 0;
            transition: all 0.3s ease;
            font-weight: 500;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(0)';
            notification.style.opacity = '1';
        }, 10);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(100px)';
            notification.style.opacity = '0';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

})();