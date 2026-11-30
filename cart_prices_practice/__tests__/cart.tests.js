const { createCart, addItem, removeItem, updateQuantity, countItems } = require('../src/cart');

describe('проверка работы корзины', () => {
  const shantaram = {id: '111', title: 'Шантарам', price: 400, quantity: 1, category: 'books'};
  const socks = {id: '123', title: 'socks', price: 453, quantity: 3, category: 'clothing'};

  test('возвращает пустой массив после инициализации', () => {
    const amptyCart = createCart();
    expect(Array.isArray(amptyCart)).toBe(true);
    expect(amptyCart).toEqual([]);
    expect(amptyCart).toHaveLength(0);
  });

  test('add new item to cart', () => {
    const cart = createCart();
    const cartUpd = addItem(cart, shantaram);
  
    expect(cartUpd).toHaveLength(1);
    expect(cartUpd[0]).toEqual(shantaram);
  });
  
  test('`addItem` увеличивает количество существующего товара', () => {
    let cart = createCart();
    cart = addItem(cart, shantaram);
    cart = addItem(cart, socks);
    cart = addItem(cart, socks);

    expect(cart).toHaveLength(2);
    expect(cart[1]).toEqual({...socks, quantity: 6});
  });

  test('`removeItem` удаляет товар по id', () => {
    let cart  = createCart();
    cart = addItem(cart, shantaram);
    cart = addItem(cart, socks);
    cart = removeItem(cart, '111');
    
    expect(cart).toHaveLength(1);
  });

  test('`countItems` считает общее количество единиц', () => {
    let cart = createCart();

    expect(countItems(cart)).toBe(0);
    cart = addItem(cart, {...shantaram, quantity:2});
    cart = addItem(cart, {...socks, quantity: 4});

    expect(countItems(cart)).toBe(6);
  })
});
