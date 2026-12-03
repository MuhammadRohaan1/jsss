// --- 1. CATEGORIES DROPDOWN TOGGLE ---

// Grab the Categories button and the dropdown menu div by their HTML ids
const catBtn = document.getElementById("catBtn");
const catMenu = document.getElementById("catMenu");

// "if (catBtn && catMenu)" prevents errors on pages or setups where one element isn't there
if (catBtn && catMenu) {
  // Run this function whenever someone clicks the Categories button
  catBtn.addEventListener("click", function () {
    // If the menu is currently hidden ("none"), show it ("block"); otherwise hide it ("none")
    if (catMenu.style.display === "none") {
      catMenu.style.display = "block";
    } else {
      catMenu.style.display = "none";
    }
  });
}


// --- 2. SWAP CUSTOMER PICTURE ON CLICK ---

// Grab the customer image element by id="customerImg"
const customerImg = document.getElementById("customerImg");
// Track which image is currently shown (false = first image, true = second image)
let isSecondPic = false;

if (customerImg) {
  // Run this function whenever someone clicks the customer picture
  customerImg.addEventListener("click", function () {
    // Flip boolean true <-> false
    isSecondPic = !isSecondPic;

    // Replace src with the other image file
    if (isSecondPic) {
      customerImg.src = "customer2.jpg";
    } else {
      customerImg.src = "customer1.jpg";
    }
  });
}


// --- 3 & 4. ORDER VALIDATION AND BILL CALCULATION ---

// Grab the form element by id="orderForm"
const orderForm = document.getElementById("orderForm");

if (orderForm) {
  // Listen for form submission (clicking "Place Order")
  orderForm.addEventListener("submit", function (event) {
    // Stop the browser from refreshing the page so we can validate and show the bill
    event.preventDefault();

    // Read user inputs from the form fields
    const custName = document.getElementById("custName").value.trim(); // .trim() removes extra spaces
    const bookSelect = document.getElementById("bookSelect");
    const bookPrice = Number(bookSelect.value); // Convert selected price string (e.g. "2000") to a number
    const qty = Number(document.getElementById("qty").value); // Convert quantity input to a number

    // Validation check 1: customer name must not be empty
    if (custName === "") {
      alert("Please enter your name.");
      return; // Stop running the rest of the function
    }

    // Validation check 2: a book must be selected (empty option "" converts to 0)
    if (!bookSelect.value || bookPrice <= 0) {
      alert("Please select a book.");
      return;
    }

    // Validation check 3: quantity must be a valid number and at least 1
    if (isNaN(qty) || qty < 1) {
      alert("Quantity must be at least 1.");
      return;
    }

    // Find which delivery radio button is checked, and convert its value ("150" or "300") to Number
    const selectedDelivery = document.querySelector('input[name="delivery"]:checked');
    const deliveryCharges = Number(selectedDelivery.value);

    // Check if Gift Wrapping checkbox is ticked; if yes -> 100, else -> 0
    const giftWrapChecked = document.getElementById("giftWrap").checked;
    const wrappingCharges = giftWrapChecked ? 100 : 0;

    // Rule: Book cost = Book Price * Quantity
    const bookCost = bookPrice * qty;

    // Rule: 15% discount when book cost reaches (is >=) Rs. 5000
    const discount = bookCost >= 5000 ? bookCost * 0.15 : 0;

    // Final payable amount = book cost + delivery + gift wrap - discount
    const finalAmount = bookCost + deliveryCharges + wrappingCharges - discount;

    // Display every required line inside the bill box on the page
    document.getElementById("bookCostText").textContent = "Book Cost: Rs. " + bookCost;
    document.getElementById("deliveryText").textContent = "Delivery Charges: Rs. " + deliveryCharges;
    document.getElementById("wrappingText").textContent = "Wrapping Charges: Rs. " + wrappingCharges;
    document.getElementById("discountText").textContent = "Discount: Rs. " + discount;
    document.getElementById("totalText").textContent = "Final Payable Amount: Rs. " + finalAmount;
  });
}
