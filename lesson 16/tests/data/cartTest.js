import { cart, addToCart, removeFromCart, updateDeliveryOption, loadFromStorage } from '../../data/cart.js';

describe('test suite: addToCart', () => {

  const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  // 16e
  beforeEach(() => {
    spyOn(localStorage, 'setItem');
  });

  it('adds an existing product to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });

    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    
    // 16c
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }]));
    
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
  });

  it('adds a new product to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });

    loadFromStorage();
    
    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    // 16d
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionId: '1'
    }]));


    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
  });

  // 16i
  it('remove a product from the cart', () => {
    // set first the mock cart items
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

    // then load the mock items
    loadFromStorage();

    // remove an product with EXISTING ID
    removeFromCart(product1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    
    // remove a NON-EXISTENT PRODUCT
    removeFromCart('id1'); // items is not in the product list

    // the cart now should have 1 item ONLY
    expect(cart.length).toEqual(1);
    
    // only the product2 should only be in the cart
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: product2,
      quantity: 1,
      deliveryOptionId: '2'
    }]));

  });

  // 16k
  it('update deliveryOption function', () => {
    
    // set first the mock cart items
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

    // then load the mock items
    loadFromStorage();

    // use the upateDeliveryOption function to check
    updateDeliveryOption(product1, '3');

    // the first product should now have the deliveryOptionId 3
    expect(cart[0].deliveryOptionId).toEqual('3');

    // the localStorage should be called once
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
  });

  // 16l
  it('handles non-existing productId', () => {
    
    // set first the mock cart items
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

    // then load the mock items
    loadFromStorage();

    // update a non-existing product
    updateDeliveryOption('asdj-does-exist', '3');

    // the localStorage should be called once
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });

  it('can handle non-existent deliveryOptionId', () => {

    // set first the mock cart items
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

    // then load the mock items
    loadFromStorage();

    // update a non-existing product
    // this
    updateDeliveryOption(product1, '8');

    // the localStorage should be called once
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });
});