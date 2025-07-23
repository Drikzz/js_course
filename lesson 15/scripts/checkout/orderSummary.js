import { cart, removeFromCart, updateDeliveryOption, updateQuantity } from '../../data/cart.js';
import { getProduct } from '../../data/products.js';
import { formatCurrency } from '.././utils/money.js';
import { deliveryOptions, getDeliveryOption, calculateDeliveryDate } from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';
import { renderCheckoutHeader } from '../checkout/checkoutHeader.js'
import { renderAll } from '../checkout.js';

export function renderOrderSummary() {
  
  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {

    const { productId } = cartItem;

    let matchingProduct = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);

    // convert this into a function
    // const today = dayjs();

    // const deliveryDate = today.add(
    //   deliveryOption.deliveryDays,
    //   'days'
    // );

    // const dateString = deliveryDate.format('dddd, MMMM D');
    // 

    const dateString = calculateDeliveryDate(deliveryOption);
    
    cartSummaryHTML += `
    <div class="cart-item-container 
    js-cart-item-container-${matchingProduct.id}">
      <div class="delivery-date">
        Delivery date: ${dateString}
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingProduct.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-price">
            $${formatCurrency(matchingProduct.priceCents)}
          </div>
          <div class="product-quantity">
            <span>
              Quantity: <span class="quantity-label js-quantity-${matchingProduct.id}">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary js-update-link" data-product-id=${matchingProduct.id}>
              Update
            </span>

            <!-- 14g -->
            <input class="quantity-input js-quantity-input js-quantity-input-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
            <span class="save-quantity-link link-primary js-save-quantity" data-product-id="${matchingProduct.id}">Save</span>

            <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          ${deliveryOptionsHTML(matchingProduct, cartItem)}
        </div>
      </div>
    </div>
    `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = '';

    deliveryOptions.forEach((deliveryOption) => {
      
      // 15l turn this in to a reusable function
      // const today = dayjs();

      // const deliveryDate = today.add(
      //   deliveryOption.deliveryDays,
      //   'days'
      // );

      // const dateString = deliveryDate.format('dddd, MMMM D');

      // 15l
      const dateString = calculateDeliveryDate(deliveryOption);

      const priceString = deliveryOption.priceCents === 0 
      ? 'Free' : `$${formatCurrency(deliveryOption.priceCents)} -` ;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
      
      html += `
        <div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${deliveryOption.id}">
          <input type="radio"
            ${isChecked ? 'checked' : ''}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `
    });

    return html;
  }

  document.querySelector('.js-order-summary')
    .innerHTML = cartSummaryHTML;

  // 14b and 14c
  // 14m
  function updateCartQuantity(productId = '') {
  
    // instead of this
    renderCheckoutHeader();
    
    //14m
    // 14l
    const quantityLabel = document.querySelector(`.js-quantity-${productId}`);
    
    let matchingItem;
  
    cart.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    });
  
    // console.log(matchingItem);
    if (matchingItem) {
      quantityLabel.innerHTML = matchingItem.quantity;
    }
  }

  // displayed the cartQuantity in the checkoutpage
  // 14c
  updateCartQuantity();

  document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        
        const productId = link.dataset.productId;
        
        removeFromCart(productId);

        // const container = document.querySelector(`.js-cart-item-container-${productId}`);

        // container.remove();

        // instead of individual calls
        // 15h
        // renderOrderSummary();
        // renderPaymentSummary();
        // 15k
        // renderCheckoutHeader();
        
        // just call one function to render all
        renderAll();
      });
    });

  document.querySelectorAll('.js-delivery-option')
    .forEach((element) => {
      element.addEventListener('click', () => {
        const {productId, deliveryOptionId} = element.dataset;
        updateDeliveryOption(productId, deliveryOptionId);
        
        renderOrderSummary();
        renderPaymentSummary();
      });
    });

  document.querySelectorAll('.js-update-link')
    .forEach((update) => {
      update.addEventListener('click',() => {
        const {productId} = update.dataset;

        const container = document.querySelector(`.js-cart-item-container-${productId}`);
        container.classList.add('is-editing-quantity');
      });
    });

  document.querySelectorAll('.js-save-quantity')
    .forEach((save) => {
      save.addEventListener('click', () => {
        const {productId} = save.dataset;

        const container = document.querySelector(`.js-cart-item-container-${productId}`);
        container.classList.remove('is-editing-quantity');

        const newQuantity = document.querySelector(`.js-quantity-input-${productId}`);

        updateQuantity(productId, Number(newQuantity.value));

        updateCartQuantity(productId);

        // instead of individual calls
        // renderPaymentSummary();
        // renderOrderSummary();
        // renderCheckoutHeader();

        // just use one call 
        renderAll(); 
      });
    });

  document.querySelectorAll('.js-quantity-input')
    .forEach((input) => {
      input.addEventListener('keydown', (event) => {

        if (event.key === 'Enter') {

          const {productId} = input.dataset;
          
          const container = document.querySelector(`.js-cart-item-container-${productId}`);
          container.classList.remove('is-editing-quantity');
          
          const newQuantity = document.querySelector(`.js-quantity-input-${productId}`);
          
          updateQuantity(productId, Number(newQuantity.value));
          
          updateCartQuantity(productId);
          
          // again, instead of individual calls
          // renderPaymentSummary();
          // renderOrderSummary();
          // renderCheckoutHeader();

          // use one renderAll function
          renderAll();
        }
      });
    });
}