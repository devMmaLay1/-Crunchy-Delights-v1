// Social Sharing Functionality
(function() {
    'use strict';

    // Initialize when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        initSocialSharing();
        initShareButton();
    });

    // Social sharing buttons
    function initSocialSharing() {
        const shareButtons = document.querySelectorAll('.share-btn');
        
        shareButtons.forEach(button => {
            button.addEventListener('click', function() {
                const platform = this.getAttribute('data-platform');
                const recipeTitle = document.querySelector('.recipe-title')?.textContent || 'Delicious Recipe';
                const recipeUrl = window.location.href;
                const recipeImage = document.querySelector('.hero-image')?.src || '';
                const recipeDescription = document.querySelector('.recipe-info-card p')?.textContent || 'Check out this amazing recipe!';
                
                shareRecipe(platform, {
                    title: recipeTitle,
                    url: recipeUrl,
                    image: recipeImage,
                    description: recipeDescription
                });
            });
        });
    }

    function shareRecipe(platform, data) {
        const { title, url, image, description } = data;
        let shareUrl = '';

        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title + ' - ' + description)}`;
                break;
                
            case 'twitter':
                const twitterText = `${title} - ${description}`;
                shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(twitterText)}&url=${encodeURIComponent(url)}&hashtags=recipe,healthy,cooking`;
                break;
                
            case 'pinterest':
                shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(title + ' - ' + description)}`;
                break;
                
            case 'email':
                const emailSubject = `Check out this recipe: ${title}`;
                const emailBody = `Hi!\n\nI found this amazing recipe and thought you'd love it:\n\n${title}\n${description}\n\nCheck it out here: ${url}\n\nEnjoy cooking!\n`;
                shareUrl = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
                break;
                
            default:
                console.log('Unknown sharing platform:', platform);
                return;
        }

        if (platform === 'email') {
            // Open email client
            window.location.href = shareUrl;
        } else {
            // Open in new window
            const popup = window.open(
                shareUrl,
                'share-popup',
                'width=600,height=400,scrollbars=yes,resizable=yes'
            );
            
            // Focus the popup window
            if (popup) {
                popup.focus();
            }
        }

        // Track sharing event
        trackSocialShare(platform, title);
        
        // Show success message
        showShareSuccess(platform);
    }

    // Main share button functionality
    function initShareButton() {
        const shareButton = document.querySelector('.share-recipe');
        if (!shareButton) return;

        shareButton.addEventListener('click', function() {
            // Check if Web Share API is supported
            if (navigator.share) {
                const recipeTitle = document.querySelector('.recipe-title')?.textContent || 'Delicious Recipe';
                const recipeUrl = window.location.href;
                const recipeDescription = document.querySelector('.recipe-info-card p')?.textContent || 'Check out this amazing recipe!';
                
                navigator.share({
                    title: recipeTitle,
                    text: recipeDescription,
                    url: recipeUrl
                }).then(() => {
                    showShareSuccess('native');
                }).catch((error) => {
                    console.log('Error sharing:', error);
                    // Fallback to custom share modal
                    showShareModal();
                });
            } else {
                // Fallback to custom share modal
                showShareModal();
            }
        });
    }

    function showShareModal() {
        // Create modal if it doesn't exist
        let modal = document.querySelector('.share-modal');
        if (!modal) {
            modal = createShareModal();
            document.body.appendChild(modal);
        }

        // Show modal
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        // Close modal functionality
        const closeBtn = modal.querySelector('.close-share-modal');
        const modalOverlay = modal.querySelector('.share-modal-overlay');
        
        function closeModal() {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }

        closeBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', closeModal);
        
        // ESC key to close
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'flex') {
                closeModal();
            }
        });
    }

    function createShareModal() {
        const modal = document.createElement('div');
        modal.className = 'share-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        `;

        const recipeTitle = document.querySelector('.recipe-title')?.textContent || 'Delicious Recipe';
        
        modal.innerHTML = `
            <div class="share-modal-overlay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></div>
            <div class="share-modal-content" style="
                background: white;
                padding: 2rem;
                border-radius: 16px;
                max-width: 400px;
                width: 90%;
                position: relative;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            ">
                <button class="close-share-modal" style="
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #999;
                ">&times;</button>
                
                <h3 style="margin-bottom: 1.5rem; text-align: center; color: var(--dark);">Share "${recipeTitle}"</h3>
                
                <div class="modal-share-buttons" style="display: grid; gap: 1rem;">
                    <button class="modal-share-btn facebook" data-platform="facebook" style="
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        padding: 1rem;
                        border: none;
                        border-radius: 8px;
                        background: #1877F2;
                        color: white;
                        cursor: pointer;
                        font-size: 1rem;
                        transition: transform 0.2s ease;
                    ">
                        <i class="fab fa-facebook-f"></i>
                        <span>Share on Facebook</span>
                    </button>
                    
                    <button class="modal-share-btn twitter" data-platform="twitter" style="
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        padding: 1rem;
                        border: none;
                        border-radius: 8px;
                        background: #1DA1F2;
                        color: white;
                        cursor: pointer;
                        font-size: 1rem;
                        transition: transform 0.2s ease;
                    ">
                        <i class="fab fa-twitter"></i>
                        <span>Share on Twitter</span>
                    </button>
                    
                    <button class="modal-share-btn pinterest" data-platform="pinterest" style="
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        padding: 1rem;
                        border: none;
                        border-radius: 8px;
                        background: #E60023;
                        color: white;
                        cursor: pointer;
                        font-size: 1rem;
                        transition: transform 0.2s ease;
                    ">
                        <i class="fab fa-pinterest"></i>
                        <span>Save to Pinterest</span>
                    </button>
                    
                    <button class="modal-share-btn email" data-platform="email" style="
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        padding: 1rem;
                        border: none;
                        border-radius: 8px;
                        background: #34495e;
                        color: white;
                        cursor: pointer;
                        font-size: 1rem;
                        transition: transform 0.2s ease;
                    ">
                        <i class="fas fa-envelope"></i>
                        <span>Send via Email</span>
                    </button>
                    
                    <button class="modal-share-btn copy-link" style="
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        padding: 1rem;
                        border: 2px solid var(--primary);
                        border-radius: 8px;
                        background: white;
                        color: var(--primary);
                        cursor: pointer;
                        font-size: 1rem;
                        transition: all 0.2s ease;
                    ">
                        <i class="fas fa-link"></i>
                        <span>Copy Link</span>
                    </button>
                </div>
            </div>
        `;

        // Add event listeners to modal share buttons
        const modalShareButtons = modal.querySelectorAll('.modal-share-btn[data-platform]');
        modalShareButtons.forEach(button => {
            button.addEventListener('click', function() {
                const platform = this.getAttribute('data-platform');
                const recipeTitle = document.querySelector('.recipe-title')?.textContent || 'Delicious Recipe';
                const recipeUrl = window.location.href;
                const recipeImage = document.querySelector('.hero-image')?.src || '';
                const recipeDescription = document.querySelector('.recipe-info-card p')?.textContent || 'Check out this amazing recipe!';
                
                shareRecipe(platform, {
                    title: recipeTitle,
                    url: recipeUrl,
                    image: recipeImage,
                    description: recipeDescription
                });
                
                // Close modal after sharing
                modal.style.display = 'none';
                document.body.style.overflow = '';
            });

            // Hover effect
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });

        // Copy link functionality
        const copyLinkBtn = modal.querySelector('.copy-link');
        copyLinkBtn.addEventListener('click', function() {
            navigator.clipboard.writeText(window.location.href).then(() => {
                this.innerHTML = '<i class="fas fa-check"></i><span>Link Copied!</span>';
                this.style.background = 'var(--primary)';
                this.style.color = 'white';
                
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-link"></i><span>Copy Link</span>';
                    this.style.background = 'white';
                    this.style.color = 'var(--primary)';
                }, 2000);
                
                // Close modal after copying
                setTimeout(() => {
                    modal.style.display = 'none';
                    document.body.style.overflow = '';
                }, 1500);
            }).catch(() => {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = window.location.href;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                
                showShareSuccess('copy');
                modal.style.display = 'none';
                document.body.style.overflow = '';
            });
        });

        return modal;
    }

    function trackSocialShare(platform, recipeTitle) {
        // Track sharing events (you can integrate with Google Analytics here)
        console.log(`Recipe "${recipeTitle}" shared on ${platform}`);
        
        // Example Google Analytics event tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', 'share', {
                method: platform,
                content_type: 'recipe',
                item_id: recipeTitle
            });
        }
    }

    function showShareSuccess(platform) {
        const messages = {
            facebook: 'Shared on Facebook!',
            twitter: 'Shared on Twitter!',
            pinterest: 'Saved to Pinterest!',
            email: 'Email opened!',
            copy: 'Link copied to clipboard!',
            native: 'Recipe shared successfully!'
        };

        const message = messages[platform] || 'Shared successfully!';
        
        // Remove existing notification
        const existing = document.querySelector('.share-success-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'share-success-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
            z-index: 1001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-weight: 500;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 4000);
    }

})();