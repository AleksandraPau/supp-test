const {createCart, addItem, removeItem, updateQuantity } = require('../src/cart');
const {formatPrice} = require('../src/formatter')
const {getQuantityDiscount, getCategoryDiscount, getTotal, getSubtotal} = require('../src/pricing');

describe('', () => {
    const shantaram = {id: '111', title: 'Шантарам', price: 400, quantity: 1, category: 'books'};
    const socks = {id: '123', title: 'socks', price: 453, quantity: 3, category: 'clothing'};
    const phone = {id: '2', title: 'phone', price: 29000, quantity: 1, category: 'electronics'};
    const pods = {id: '1', title: 'pods', price: 2900, quantity: 1, category: 'electronics'};


    test('getQuantityDiscount возвращает скидку в зависимости от количества товаров', () => {
        let cart = createCart();
        expect(getQuantityDiscount(cart)).toBe(0);

        cart = addItem(cart, socks);
        expect(getQuantityDiscount(cart[0])).toBe(67.95);

        cart = addItem(cart, {...socks, quantity: 8});
        expect(formatPrice(getQuantityDiscount(cart[0]))).toBe('747,45 ₽');

        cart = updateQuantity(cart, '123', 9);
        expect(formatPrice(getQuantityDiscount(cart[0]))).toBe('407,70 ₽');
    });

    test('getCategoryDiscount даёт 5% на книги и 7% на электронику при subtotal ≥ 10000', () => {
        let cart  = createCart();
        cart = addItem(cart, phone);
        cart = addItem(cart, shantaram);

        expect(getCategoryDiscount(cart)).toBe(2050);
        expect(getSubtotal(cart)).toBe(29400);
    });
});

describe('getTotal корректно вычисляет итоговую стоимость', () => {
    test('обычная корзина: итог равен subtotal минус сумма всех скидок', () => {
      const cart = [
        { ...bookItem, price: 1000, quantity: 2 },
        { ...phoneItem, price: 9000, quantity: 1 },
      ];
      const expectedTotal =
        getSubtotal(cart) - getQuantityDiscount(cart) - getCategoryDiscount(cart);

      expect(getTotal(cart)).toBe(expectedTotal);
      expect(getTotal(cart)).toBe(10270);
    });

    test('не уходит в минус, если сумма скидок превышает subtotal', () => {
      const hugeCart = [
        { ...phoneItem, price: 100, quantity: 100000 },
      ];

      expect(getTotal(hugeCart)).toBe(0);
    });
});

