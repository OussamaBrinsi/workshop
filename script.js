/**
 * Shopping Cart JavaScript Implementation
 * 
 * Current Date and Time (UTC - YYYY-MM-DD HH:MM:SS formatted): 2025-10-18 01:31:45
 * Current User's Login: OussamaBrinsi
 * 
 * External Frameworks Used:
 * - Bootstrap 5.1.3: For responsive layout, cards, and navigation
 * - Font Awesome 6.0.0-beta2: For interactive shopping cart icons
 */

document.addEventListener("DOMContentLoaded", function () {
  // Select all interactive elements
  const plusButtons = document.querySelectorAll(".fa-plus-circle");
  const minusButtons = document.querySelectorAll(".fa-minus-circle");
  const trashButtons = document.querySelectorAll(".fa-trash-alt");
  const heartButtons = document.querySelectorAll(".fa-heart");
  const quantityElements = document.querySelectorAll(".quantity");
  const unitPriceElements = document.querySelectorAll(".unit-price");
  const totalPriceElement = document.querySelector(".total");

  /**
   * Updates the total price based on quantities and unit prices
   */
  function updateTotalPrice() {
    let total = 0;
    for (let i = 0; i < quantityElements.length; i++) {
      const unitPrice = parseFloat(unitPriceElements[i].textContent);
      const quantity = parseInt(quantityElements[i].textContent);
      total += unitPrice * quantity;
    }
    
    // Update with color based on amount
    totalPriceElement.textContent = `${total} $`;
    if (total > 200) {
      totalPriceElement.style.color = "#28a745"; // Green for high value
    } else if (total > 100) {
      totalPriceElement.style.color = "#007bff"; // Blue for medium value
    } else {
      totalPriceElement.style.color = "black"; // Default for low value
    }
  }

  // Add event listeners to plus buttons
  plusButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      // Get the product card
      const card = this.closest('.card');
      
      // Increment quantity
      let quantity = parseInt(quantityElements[index].textContent);
      quantity++;
      quantityElements[index].textContent = quantity;
      
      // Flash green background
      card.style.backgroundColor = "#e6ffe6";
      setTimeout(() => {
        card.style.backgroundColor = "";
      }, 300);
      
      // Update total price
      updateTotalPrice();
    });
  });

  // Add event listeners to minus buttons
  minusButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      // Get the product card
      const card = this.closest('.card');
      
      // Decrement quantity (if > 0)
      let quantity = parseInt(quantityElements[index].textContent);
      if (quantity > 0) {
        quantity--;
        quantityElements[index].textContent = quantity;
        
        // Flash yellow background
        card.style.backgroundColor = "#ffffcc";
        setTimeout(() => {
          card.style.backgroundColor = "";
        }, 300);
        
        // Update total price
        updateTotalPrice();
      }
    });
  });

  // Add event listeners to trash buttons
  trashButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      // Get the product card
      const card = this.closest('.card');
      
      // Reset quantity to 0
      quantityElements[index].textContent = "0";
      
      // Flash red background
      card.style.backgroundColor = "#ffdddd";
      setTimeout(() => {
        card.style.backgroundColor = "";
      }, 300);
      
      // Update total price
      updateTotalPrice();
    });
  });

  // Add event listeners to heart buttons
  heartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Toggle heart color with animation
      if (this.style.color === "red") {
        this.style.transition = "color 0.3s, transform 0.3s";
        this.style.color = "black";
        this.style.transform = "scale(1)";
      } else {
        this.style.transition = "color 0.3s, transform 0.3s";
        this.style.color = "red";
        this.style.transform = "scale(1.2)";
        setTimeout(() => {
          this.style.transform = "scale(1)";
        }, 300);
      }
    });
  });

  // Add colors to the buttons
  plusButtons.forEach(btn => btn.style.color = "#28a745"); // Green
  minusButtons.forEach(btn => btn.style.color = "#ffc107"); // Yellow/amber
  trashButtons.forEach(btn => btn.style.color = "#dc3545"); // Already red in CSS

  // Initialize styling for quantities
  quantityElements.forEach(el => {
    el.style.fontWeight = "bold";
    el.style.fontSize = "1.2em";
  });

  // Initialize unit prices with color
  unitPriceElements.forEach(el => {
    el.style.color = "#007bff"; // Blue
    el.style.fontWeight = "bold";
  });

  // Add custom CSS for hover effects
  const style = document.createElement('style');
  style.textContent = `
    .fa-plus-circle:hover, .fa-minus-circle:hover, .fa-trash-alt:hover, .fa-heart:hover {
      transform: scale(1.2);
      transition: transform 0.2s ease;
    }
    
    .card {
      transition: all 0.3s ease;
    }
    
    .card:hover {
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transform: translateY(-5px);
    }
    
    .total-price {
      transition: all 0.3s ease;
    }
    
    .total {
      font-weight: bold;
      transition: color 0.3s ease;
    }
  `;
  document.head.appendChild(style);

  // Initialize total price
  updateTotalPrice();
  
  // Colorful console output
  console.log(
    "%c Shopping Cart %c OussamaBrinsi %c 2025-10-18 01:31:45",
    "background: linear-gradient(to right, #ff416c, #ff4b2b); color: white; padding: 5px; border-radius: 3px 0 0 3px;",
    "background: linear-gradient(to right, #4b6cb7, #182848); color: white; padding: 5px;",
    "background: linear-gradient(to right, #2c3e50, #4ca1af); color: white; padding: 5px; border-radius: 0 3px 3px 0;"
  );
});