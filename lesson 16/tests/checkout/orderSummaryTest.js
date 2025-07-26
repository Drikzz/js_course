import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';
import { cart, loadFromStorage } from '../../data/cart.js';
import { getProduct } from '../../data/products.js';
import { formatCurrency } from '../../scripts/utils/money.js';
import { renderPaymentSummary } from '../../scripts/checkout/paymentSummary.js';

describe('test suite: renderOrderSummary', () => {

  const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  // 16g
  const productName1 = getProduct(product1);
  const productName2 = getProduct(product2);

  // 16h
  const prodPrice1 = formatCurrency(productName1.priceCents);
  const prodPrice2 = formatCurrency(productName2.priceCents);

  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    document.querySelector('.js-test-container').innerHTML = `
    <div class="js-order-summary"></div>
    <div class="js-payment-summary"></div>
    `;

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: product1,
        quantity: 2,
        deliveryOptionId: '1'
      },{
        productId: product2,
        quantity: 1,
        deliveryOptionId: '2'
      }]);
    });
    loadFromStorage();

    renderOrderSummary();
    renderPaymentSummary();
  });

  // 16f
  afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = '';
  });

  it('displays the cart', () => {
    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(2);
    expect(
      document.querySelector(`.js-product-quantity-${product1}`).innerText
    ).toContain('Quantity: 2');
    expect(
      document.querySelector(`.js-product-quantity-${product2}`).innerText
    ).toContain('Quantity: 1');

    // 16g
    expect(
      document.querySelector(`.js-product-name-${product1}`).innerText
    ).toEqual(productName1.name);
    expect(
      document.querySelector(`.js-product-name-${product2}`).innerText
    ).toEqual(productName2.name);

    // 16h
    expect(
      document.querySelector(`.js-product-price-${product1}`).innerText
    ).toEqual(`$${prodPrice1}`);
    expect(
      document.querySelector(`.js-product-price-${product2}`).innerText
    ).toEqual(`$${prodPrice2}`);
  });

  it('removes a product', () => {
    document.querySelector(`.js-delete-link-${product1}`).click();
    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(1);
    expect(
      document.querySelector(`.js-cart-item-container-${product1}`)
    ).toEqual(null);
    expect(
      document.querySelector(`.js-cart-item-container-${product2}`)
    ).not.toEqual(null);

    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(product2);

    // 16g
    // this is already removed from the .click() event above
    // expect(
    //   document.querySelector(`.js-product-name-${product1}`).innerText
    // ).toEqual(productName1.name);
    expect(
      document.querySelector(`.js-product-name-${product2}`).innerText
    ).toEqual(productName2.name);

    // 16h
    // this is already removed from the .click() event above
    // expect(
    //   document.querySelector(`.js-product-price-${product1}`).innerText
    // ).toEqual(`$${prodPrice1}`);
    expect(
      document.querySelector(`.js-product-price-${product2}`).innerText
    ).toEqual(`$${prodPrice2}`);

  });

  // 16j
  it('updating delivery options in the cart', () => {

    const inputOption = document.querySelector(`.js-delivery-option-${product1}-3`);
    expect(
      inputOption.click()
    ).toEqual(inputOption.isChecked);

    expect(
      cart.length
    ).toEqual(2);

    expect(
      cart[0] = {
        product1,
        deliveryOptionId: '3'
      }
    ).toEqual(cart[0]); 

    expect(
      document.querySelector('.js-shipping-price').innerText &&
      document.querySelector('.js-total-price').innerText 
    ).toEqual('$14.98' && '$63.50');
  });
});