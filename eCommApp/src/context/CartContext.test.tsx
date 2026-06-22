import { render, screen, act } from '@testing-library/react';
import { useContext } from 'react';
import { describe, it, expect } from 'vitest';
import { CartContext, CartProvider } from './CartContext';
import { Product } from '../types';

const productA: Product = {
    id: '1',
    name: 'Apple',
    price: 1.5,
    image: 'apple.png',
    reviews: [],
    inStock: true,
};

const productB: Product = {
    id: '2',
    name: 'Orange',
    price: 2,
    image: 'orange.png',
    reviews: [],
    inStock: true,
};

// Test harness that exposes the context value through the DOM and buttons.
const Consumer = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('CartContext missing');
    const { cartItems, addToCart, clearCart } = ctx;
    return (
        <div>
            <span data-testid="count">{cartItems.length}</span>
            <span data-testid="total-qty">
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
            <ul>
                {cartItems.map(item => (
                    <li key={item.id}>{`${item.name}:${item.quantity}`}</li>
                ))}
            </ul>
            <button onClick={() => addToCart(productA)}>add-a</button>
            <button onClick={() => addToCart(productB)}>add-b</button>
            <button onClick={clearCart}>clear</button>
        </div>
    );
};

const renderProvider = () =>
    render(
        <CartProvider>
            <Consumer />
        </CartProvider>
    );

describe('CartProvider', () => {
    it('starts with an empty cart', () => {
        renderProvider();
        expect(screen.getByTestId('count').textContent).toBe('0');
    });

    it('adds a new product with quantity 1', () => {
        renderProvider();
        act(() => {
            screen.getByText('add-a').click();
        });
        expect(screen.getByTestId('count').textContent).toBe('1');
        expect(screen.getByText('Apple:1')).toBeInTheDocument();
    });

    it('increments quantity when the same product is added again', () => {
        renderProvider();
        act(() => {
            screen.getByText('add-a').click();
            screen.getByText('add-a').click();
        });
        expect(screen.getByTestId('count').textContent).toBe('1');
        expect(screen.getByTestId('total-qty').textContent).toBe('2');
        expect(screen.getByText('Apple:2')).toBeInTheDocument();
    });

    it('keeps different products as separate line items', () => {
        renderProvider();
        act(() => {
            screen.getByText('add-a').click();
            screen.getByText('add-b').click();
        });
        expect(screen.getByTestId('count').textContent).toBe('2');
        expect(screen.getByText('Apple:1')).toBeInTheDocument();
        expect(screen.getByText('Orange:1')).toBeInTheDocument();
    });

    it('empties the cart when clearCart is called', () => {
        renderProvider();
        act(() => {
            screen.getByText('add-a').click();
            screen.getByText('add-b').click();
        });
        act(() => {
            screen.getByText('clear').click();
        });
        expect(screen.getByTestId('count').textContent).toBe('0');
    });
});
