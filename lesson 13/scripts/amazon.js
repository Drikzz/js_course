let productsHTML = '';

products.forEach((product) => {
  productsHTML +=`
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image"
          src="${product.image}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars"
          src="images/ratings/rating-${product.rating.stars * 10}.png">
        <div class="product-rating-count link-primary">
          ${product.rating.count}
        </div>
      </div>

      <div class="product-price">
        $${(product.priceCents / 100).toFixed(2)}
      </div>

      <div class="product-quantity-container">
        <!-- 13a -->
        <!-- 13b -->
        <select class="js-quantity-selector-${product.id}">
          <option selected value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div class="product-spacer"></div>

      <!-- 13i -->
      <div class="added-to-cart js-added-to-cart-${product.id}">
        <img src="images/icons/checkmark.png">
        Added
      </div>

      <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
        Add to Cart
      </button>
    </div>
  `;
});


document.querySelector('.js-products-grid')
  .innerHTML = productsHTML;

const addedMessageTimeouts = {};

document.querySelectorAll('.js-add-to-cart')
  .forEach((button) => {
    button.addEventListener('click', () => {
      const { productId } = button.dataset;

      // 13c and 13d
      const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`); 
      // 13e
      const quantity = Number(quantitySelector.value);
      
      //13j
      const addedToCart = document.querySelector(`.js-added-to-cart-${productId}`);

      addedToCart.classList.add(`added-to-cart-active`);

      // Check if there's a previous timeout for this
      // product. If there is, we should stop it.
      const previousTimeoutId = addedMessageTimeouts[productId];
      if (previousTimeoutId) {
        clearTimeout(previousTimeoutId);
      }
      
      const timeoutId = setTimeout(() => {
        addedToCart.classList.remove('added-to-cart-active');
      }, 2000);

      addedMessageTimeouts[productId] = timeoutId;

      console.log(timeoutId);
      console.log(addedMessageTimeouts);
      //13m my solution
      // if (!flag) {

      //   //13l
      //   // remove the class after 2 seconds
      //   id = setTimeout(() => {
      //     addedToCart.classList.remove('added-to-cart-active');
      //   }, 2000);
        
      //   flag = true;

      // } else if (flag) {
      //   clearTimeout(id);

      //   setTimeout(() => {
      //     addedToCart.classList.remove('added-to-cart-active');
      //   }, 2000);
        
      //   flag = false;
      // }

      // to get matching item
      let matchingItem;
      
      //loop through cart array to see if the current product being added already exists in the cart array.
      cart.forEach((item) => {
        if (productId === item.productId) {
          matchingItem = item;
        }
      });
      
      // if there's a matching item, add its quantity
      // if not, add it to the cart array with the quantity from the select element in the page. 
      if (matchingItem) {
        matchingItem.quantity += quantity;
      } else {
        cart.push({
          // productId: productId,
          // quantity: quantity
          productId,
          quantity
        });
      }

      // set the cart quantity always to zero to let the user know the cart is empty
      let cartQuantity = 0;

      // loop through the cart array to check each items' quantity and add all into a variable called cartQuantity.
      cart.forEach((item) => {
        cartQuantity += item.quantity;
      });

      // display the sum cartQuantity into the page
      document.querySelector('.js-cart-quantity')
        .innerHTML = cartQuantity;
      
      // debugging purposes
      // console.log(cart);
    });
  });