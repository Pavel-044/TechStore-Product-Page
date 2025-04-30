document.addEventListener('DOMContentLoaded', function() {
  // Initialize cart from localStorage
  let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
  
  // Image Gallery Thumbnail Click
  const thumbnails = document.querySelectorAll('.thumbnail');
  const mainImage = document.getElementById('main-image');
  
  thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener('click', function() {
          thumbnails.forEach(t => t.classList.remove('active'));
          this.classList.add('active');
          const newImageSrc = this.getAttribute('data-image');
          mainImage.src = newImageSrc;
          mainImage.alt = this.querySelector('img').alt;
      });
  });
  
  // Color Selection
  const colorOptions = document.querySelectorAll('.color-option');
  
  colorOptions.forEach(option => {
      option.addEventListener('click', function() {
          colorOptions.forEach(o => o.classList.remove('active'));
          this.classList.add('active');
          const selectedColor = this.getAttribute('data-color');
          const productTitle = document.querySelector('.product-details h1');
          const titleParts = productTitle.textContent.split('-');
          productTitle.textContent = `${titleParts[0].trim()} - ${selectedColor}, ${titleParts[1].split(',')[1].trim()}`;
      });
  });
  
  // Quantity Selector
  const decrementBtn = document.querySelector('.decrement');
  const incrementBtn = document.querySelector('.increment');
  const quantityInput = document.querySelector('.quantity-control input');
  
  decrementBtn.addEventListener('click', function() {
      let currentValue = parseInt(quantityInput.value);
      if (currentValue > 1) {
          quantityInput.value = currentValue - 1;
      }
  });
  
  incrementBtn.addEventListener('click', function() {
      let currentValue = parseInt(quantityInput.value);
      if (currentValue < 10) {
          quantityInput.value = currentValue + 1;
      }
  });
  
  quantityInput.addEventListener('change', function() {
      let value = parseInt(this.value);
      if (isNaN(value) || value < 1) {
          this.value = 1;
      } else if (value > 10) {
          this.value = 10;
      }
  });
  
  // Tab Navigation
  const tabNavItems = document.querySelectorAll('.tab-nav li');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabNavItems.forEach(item => {
      item.addEventListener('click', function() {
          tabNavItems.forEach(i => i.classList.remove('active'));
          tabContents.forEach(c => c.classList.remove('active'));
          this.classList.add('active');
          const tabId = this.getAttribute('data-tab');
          document.getElementById(tabId).classList.add('active');
          
          // Scroll to the tab content
          document.querySelector('.product-tabs').scrollIntoView({
              behavior: 'smooth'
          });
      });
  });
  
  // Review Rating Stars
  const ratingStars = document.querySelectorAll('.rating-input i');
  const ratingValue = document.getElementById('rating-value');
  
  ratingStars.forEach(star => {
      star.addEventListener('click', function() {
          const rating = this.getAttribute('data-rating');
          ratingValue.value = rating;
          
          ratingStars.forEach((s, index) => {
              if (index < rating) {
                  s.classList.add('active');
                  s.classList.remove('far');
                  s.classList.add('fas');
              } else {
                  s.classList.remove('active');
                  s.classList.remove('fas');
                  s.classList.add('far');
              }
          });
      });
  });
  
  // Review Image Upload Preview
  const reviewImagesInput = document.getElementById('review-images');
  const uploadPreview = document.querySelector('.upload-preview');
  
  reviewImagesInput.addEventListener('change', function() {
      uploadPreview.innerHTML = '';
      
      if (this.files) {
          Array.from(this.files).forEach(file => {
              if (!file.type.startsWith('image/')) return;
              
              const reader = new FileReader();
              
              reader.onload = function(e) {
                  const imgContainer = document.createElement('div');
                  imgContainer.style.position = 'relative';
                  imgContainer.style.display = 'inline-block';
                  
                  const img = document.createElement('img');
                  img.src = e.target.result;
                  img.style.width = '80px';
                  img.style.height = '80px';
                  img.style.objectFit = 'cover';
                  img.style.borderRadius = '4px';
                  
                  const removeBtn = document.createElement('button');
                  removeBtn.innerHTML = '&times;';
                  removeBtn.style.position = 'absolute';
                  removeBtn.style.top = '-5px';
                  removeBtn.style.right = '-5px';
                  removeBtn.style.width = '20px';
                  removeBtn.style.height = '20px';
                  removeBtn.style.backgroundColor = 'var(--danger-color)';
                  removeBtn.style.color = 'var(--white)';
                  removeBtn.style.borderRadius = '50%';
                  removeBtn.style.display = 'flex';
                  removeBtn.style.alignItems = 'center';
                  removeBtn.style.justifyContent = 'center';
                  removeBtn.style.fontSize = '12px';
                  removeBtn.style.cursor = 'pointer';
                  removeBtn.style.border = 'none';
                  
                  removeBtn.addEventListener('click', function() {
                      imgContainer.remove();
                  });
                  
                  imgContainer.appendChild(img);
                  imgContainer.appendChild(removeBtn);
                  uploadPreview.appendChild(imgContainer);
              }
              
              reader.readAsDataURL(file);
          });
      }
  });
  
  // Toggle Write Review Form
  const writeReviewBtn = document.querySelector('.write-review-btn');
  const writeReviewSection = document.querySelector('.write-review');
  
  writeReviewBtn.addEventListener('click', function(e) {
      e.preventDefault();
      writeReviewSection.classList.toggle('active');
      
      if (writeReviewSection.classList.contains('active')) {
          writeReviewSection.scrollIntoView({ behavior: 'smooth' });
      }
  });
  
  // Submit Review Form
  const reviewForm = document.getElementById('review-form');
  
  reviewForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validate form
      if (!ratingValue.value) {
          showToast('Please select a rating', 'error');
          return;
      }
      
      if (!this.elements['review-title'].value || !this.elements['review-text'].value || !this.elements['reviewer-name'].value) {
          showToast('Please fill all required fields', 'error');
          return;
      }
      
      // In a real app, you would send this data to the server
      showToast('Thank you for your review!', 'success');
      this.reset();
      uploadPreview.innerHTML = '';
      ratingValue.value = '';
      ratingStars.forEach(star => {
          star.classList.remove('fas', 'active');
          star.classList.add('far');
      });
      writeReviewSection.classList.remove('active');
  });
  
  // Toggle Questions Answers
  const questions = document.querySelectorAll('.question');
  
  questions.forEach(question => {
      const questionText = question.querySelector('.question-text');
      
      questionText.addEventListener('click', function() {
          question.classList.toggle('active');
      });
  });
  
  // Toggle Ask Question Form
  const askQuestionBtn = document.querySelector('.ask-question-btn');
  const askQuestionSection = document.querySelector('.ask-question');
  
  askQuestionBtn.addEventListener('click', function(e) {
      e.preventDefault();
      askQuestionSection.classList.toggle('active');
      
      if (askQuestionSection.classList.contains('active')) {
          askQuestionSection.scrollIntoView({ behavior: 'smooth' });
      }
  });
  
  // Submit Question Form
  const questionForm = document.getElementById('question-form');
  
  questionForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Validate form
      if (!this.elements['question-text'].value || !this.elements['questioner-name'].value || !this.elements['questioner-email'].value) {
          showToast('Please fill all required fields', 'error');
          return;
      }
      
      // In a real app, you would send this data to the server
      showToast('Your question has been submitted!', 'success');
      this.reset();
      askQuestionSection.classList.remove('active');
  });
  
  // Cart Functionality
  const addToCartBtn = document.querySelector('.add-to-cart');
  const buyNowBtn = document.querySelector('.buy-now');
  const cartCount = document.querySelector('.cart-count');
  const cartIcon = document.querySelector('.cart a');
  const miniCart = document.querySelector('.mini-cart');
  const overlay = document.querySelector('.overlay');
  const closeCartBtn = document.querySelector('.close-cart');
  
  // Initialize cart from localStorage
  updateCart();
  
  // Add to cart - Main Product
  addToCartBtn.addEventListener('click', function() {
      addToCart();
  });
  
  // Buy Now - Main Product
  buyNowBtn.addEventListener('click', function() {
      addToCart();
      miniCart.classList.add('active');
      overlay.classList.add('active');
  });
  
  function addToCart() {
      const productTitle = document.querySelector('.product-details h1').textContent;
      const selectedColor = document.querySelector('.color-option.active').getAttribute('data-color');
      const quantity = parseInt(quantityInput.value);
      const price = parseFloat(document.querySelector('.current-price').textContent.replace(/[^0-9.]/g, ''));
      const imageSrc = mainImage.src;
      
      // Check if item already exists in cart
      const existingItemIndex = cartItems.findIndex(
          item => item.title === productTitle && item.color === selectedColor
      );
      
      if (existingItemIndex >= 0) {
          // Update quantity if item exists
          const newQuantity = cartItems[existingItemIndex].quantity + quantity;
          if (newQuantity <= 10) {
              cartItems[existingItemIndex].quantity = newQuantity;
              showToast('Quantity updated in cart', 'success');
          } else {
              cartItems[existingItemIndex].quantity = 10;
              showToast('Maximum quantity reached for this item (10 units)', 'warning');
          }
      } else {
          // Add new item if it doesn't exist
          const item = {
              title: productTitle,
              color: selectedColor,
              quantity: quantity,
              price: price,
              image: imageSrc
          };
          cartItems.push(item);
          showToast('Product added to cart!', 'success');
      }
      
      saveCartToStorage();
      updateCart();
  }
  
  // Add to cart - Related Products
  const relatedAddToCartBtns = document.querySelectorAll('.product-card .add-to-cart');
  
  relatedAddToCartBtns.forEach(btn => {
      btn.addEventListener('click', function() {
          const productCard = this.closest('.product-card');
          const productTitle = productCard.querySelector('.product-title').textContent;
          const price = parseFloat(productCard.querySelector('.current').textContent.replace(/[^0-9.]/g, ''));
          const imageSrc = productCard.querySelector('img').src;
          
          // Check if item already exists in cart
          const existingItemIndex = cartItems.findIndex(
              item => item.title === productTitle && item.color === 'Default'
          );
          
          if (existingItemIndex >= 0) {
              // Update quantity if item exists
              if (cartItems[existingItemIndex].quantity < 10) {
                  cartItems[existingItemIndex].quantity++;
                  showToast('Quantity updated in cart', 'success');
              } else {
                  showToast('Maximum quantity reached for this item (10 units)', 'warning');
              }
          } else {
              // Add new item if it doesn't exist
              const item = {
                  title: productTitle,
                  color: 'Default',
                  quantity: 1,
                  price: price,
                  image: imageSrc
              };
              cartItems.push(item);
              showToast('Product added to cart!', 'success');
          }
          
          saveCartToStorage();
          updateCart();
      });
  });
  
  // Add bundle to cart
  const addBundleBtn = document.querySelector('.add-bundle-to-cart');
  
  if (addBundleBtn) {
      addBundleBtn.addEventListener('click', function() {
          // Add main product
          const mainProduct = {
              title: 'Premium Smartphone X',
              color: 'Default',
              quantity: 1,
              price: 89999,
              image: 'https://via.placeholder.com/200x200?text=Smartphone+X'
          };
          
          // Add wireless earbuds
          const earbuds = {
              title: 'Wireless Earbuds Pro',
              color: 'Default',
              quantity: 1,
              price: 12999,
              image: 'https://via.placeholder.com/200x200?text=Wireless+Earbuds'
          };
          
          // Add fast charger
          const charger = {
              title: '65W Fast Charger',
              color: 'Default',
              quantity: 1,
              price: 4999,
              image: 'https://via.placeholder.com/200x200?text=Fast+Charger'
          };
          
          // Check if items already exist in cart
          const existingItems = cartItems.filter(item => 
              item.title === mainProduct.title || 
              item.title === earbuds.title || 
              item.title === charger.title
          );
          
          if (existingItems.length === 0) {
              cartItems.push(mainProduct, earbuds, charger);
              showToast('Bundle added to cart!', 'success');
          } else {
              showToast('Some items from the bundle are already in your cart', 'warning');
          }
          
          saveCartToStorage();
          updateCart();
      });
  }
  
  // Save cart to localStorage
  function saveCartToStorage() {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }
  
  // Update cart display
  function updateCart() {
      // Update cart count
      const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
      cartCount.textContent = totalItems;
      
      // Update mini cart
      const miniCartItems = document.querySelector('.mini-cart-items');
      
      if (cartItems.length === 0) {
          miniCartItems.innerHTML = `
              <div class="empty-cart">
                  <i class="fas fa-shopping-cart"></i>
                  <p>Your cart is empty</p>
                  <button class="continue-shopping">Continue Shopping</button>
              </div>
          `;
          
          document.querySelector('.continue-shopping').addEventListener('click', function() {
              miniCart.classList.remove('active');
              overlay.classList.remove('active');
          });
      } else {
          miniCartItems.innerHTML = '';
          
          cartItems.forEach((item, index) => {
              const cartItem = document.createElement('div');
              cartItem.className = 'cart-item';
              cartItem.innerHTML = `
                  <div class="item-image">
                      <img src="${item.image}" alt="${item.title}">
                  </div>
                  <div class="item-details">
                      <h4>${item.title}</h4>
                      ${item.color !== 'Default' ? `<p>Color: ${item.color}</p>` : ''}
                      <div class="item-price">KSh ${(item.price * item.quantity).toLocaleString('en-KE')}</div>
                      <div class="item-quantity">
                          <button class="decrement-item" data-index="${index}">-</button>
                          <span>${item.quantity}</span>
                          <button class="increment-item" data-index="${index}">+</button>
                          <button class="remove-item" data-index="${index}"><i class="fas fa-trash"></i></button>
                      </div>
                  </div>
              `;
              miniCartItems.appendChild(cartItem);
          });
          
          // Add event listeners to quantity controls in mini cart
          document.querySelectorAll('.decrement-item').forEach(btn => {
              btn.addEventListener('click', function() {
                  const index = this.getAttribute('data-index');
                  if (cartItems[index].quantity > 1) {
                      cartItems[index].quantity--;
                      saveCartToStorage();
                      updateCart();
                  }
              });
          });
          
          document.querySelectorAll('.increment-item').forEach(btn => {
              btn.addEventListener('click', function() {
                  const index = this.getAttribute('data-index');
                  if (cartItems[index].quantity < 10) {
                      cartItems[index].quantity++;
                      saveCartToStorage();
                      updateCart();
                  } else {
                      showToast('Maximum quantity reached for this item (10 units)', 'warning');
                  }
              });
          });
          
          document.querySelectorAll('.remove-item').forEach(btn => {
              btn.addEventListener('click', function() {
                  const index = this.getAttribute('data-index');
                  cartItems.splice(index, 1);
                  saveCartToStorage();
                  updateCart();
                  showToast('Item removed from cart', 'info');
              });
          });
      }
      
      // Update cart total
      const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
      document.querySelector('.total-amount').textContent = `KSh ${totalAmount.toLocaleString('en-KE')}`;
  }
  
  // Toggle Mini Cart
  cartIcon.addEventListener('click', function(e) {
      e.preventDefault();
      miniCart.classList.add('active');
      overlay.classList.add('active');
  });
  
  closeCartBtn.addEventListener('click', function() {
      miniCart.classList.remove('active');
      overlay.classList.remove('active');
  });
  
  overlay.addEventListener('click', function() {
      miniCart.classList.remove('active');
      overlay.classList.remove('active');
  });
  
  // Quick View for Related Products
  const quickViewBtns = document.querySelectorAll('.quick-view');
  
  quickViewBtns.forEach(btn => {
      btn.addEventListener('click', function() {
          showToast('Quick view feature would show product details here', 'info');
      });
  });
  
  // Newsletter Subscription
  const newsletterForm = document.getElementById('newsletter-form');
  
  if (newsletterForm) {
      newsletterForm.addEventListener('submit', function(e) {
          e.preventDefault();
          showToast('Thank you for subscribing to our newsletter!', 'success');
          this.reset();
      });
  }
  
  // Toast Notification
  function showToast(message, type = 'info') {
      const notificationCenter = document.querySelector('.notification-center');
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.textContent = message;
      notificationCenter.appendChild(toast);
      
      setTimeout(() => {
          toast.classList.add('show');
      }, 10);
      
      setTimeout(() => {
          toast.classList.remove('show');
          setTimeout(() => {
              notificationCenter.removeChild(toast);
          }, 300);
      }, 3000);
  }
  
  // Add toast styles dynamically
  const toastStyles = document.createElement('style');
  toastStyles.textContent = `
      .toast {
          padding: 12px 24px;
          border-radius: 4px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.3s ease;
          max-width: 300px;
          margin-bottom: 10px;
      }
      
      .toast.show {
          opacity: 1;
          transform: translateY(0);
      }
      
      .toast.info {
          background-color: var(--dark-color);
          color: var(--white);
      }
      
      .toast.success {
          background-color: var(--success-color);
          color: var(--white);
      }
      
      .toast.warning {
          background-color: var(--warning-color);
          color: var(--white);
      }
      
      .toast.error {
          background-color: var(--danger-color);
          color: var(--white);
      }
  `;
  document.head.appendChild(toastStyles);
});