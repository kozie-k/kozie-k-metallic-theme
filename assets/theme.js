// Kozie K Metallic Theme - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
  console.log('Kozie K Metallic Theme Loaded');
  
  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      nav.classList.toggle('active');
    });
  }
  
  // Product image zoom
  const productImages = document.querySelectorAll('.product-image img');
  productImages.forEach(img => {
    img.addEventListener('click', function() {
      this.style.transform = this.style.transform === 'scale(1.5)' ? 'scale(1)' : 'scale(1.5)';
    });
  });
  
  // Cart functionality
  const addToCartButtons = document.querySelectorAll('.product-button, .add-to-cart');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      if (this.classList.contains('add-to-cart')) {
        showNotification('Added to cart!');
      }
    });
  });
});

// Show notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #A9A9A9 0%, #808080 100%);
    color: #000000;
    padding: 15px 30px;
    border-radius: 5px;
    font-weight: 900;
    z-index: 9999;
    animation: slideIn 0.3s ease;
    box-shadow: 0 4px 15px rgba(169, 169, 169, 0.3);
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
