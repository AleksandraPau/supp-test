const {createCart, addItem, removeItem, updateQuantity } = require('../src/cart');
const {formatPrice} = require('../src/formatter')
const {getQuantityDiscount, getCategoryDiscount, getTotal} = require('../src/pricing');

describe('', () => {
    const shantaram = {id: '111', title: 'Шантарам', price: 400, quantity: 1, category: 'books'};
    const socks = {id: '123', title: 'socks', price: 453, quantity: 3, category: 'clothing'};
    const phone = {id: '122'}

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

    test('`getCategoryDiscount` даёт 5% на книги и 7% на электронику при subtotal ≥ 10000.** Соберите корзину так, чтобы оба условия сработали', () => {
        let cart  = createCart();
    });

    test(' проверьте сумму скидки. **subtotal** считается по **всей** корзине, но 7% — только на электронику', () => {
        let cart = createCart();
    });

    test('**`getTotal` не уходит в минус и учитывает все скидки.** Сконструируйте корзину, где сумма всех скидок превышает подытог (например, очень большие количества), и проверьте `getTotal(...) === 0`. Плюс отдельный кейс: обычная корзина — итог равен `subtotal − сумма скидок`', () => {
        let cart = createCart();
    });
});
