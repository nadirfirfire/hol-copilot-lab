import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import ProductsPage from './ProductsPage';
import { CartContext } from '../context/CartContext';
import { Product } from '../types';

vi.mock('./Header', () => ({ default: () => <div data-testid="header">Header</div> }));
vi.mock('./Footer', () => ({ default: () => <div data-testid="footer">Footer</div> }));

const productData: Record<string, Product> = {
    'apple.json': {
        id: 'apple', name: 'Apple', price: 1.5, image: 'apple.png',
        description: 'Crisp and fresh', reviews: [], inStock: true,
    },
    'grapes.json': {
        id: 'grapes', name: 'Grapes', price: 3, image: 'grapes.png',
        description: 'Sweet bunches', reviews: [], inStock: false,
    },
    'orange.json': {
        id: 'orange', name: 'Orange', price: 2, image: 'orange.png',
        description: 'Juicy', reviews: [], inStock: true,
    },
    'pear.json': {
        id: 'pear', name: 'Pear', price: 2.5, image: 'pear.png',
        description: 'Ripe', reviews: [], inStock: true,
    },
};

const mockAddToCart = vi.fn();
const mockContext = { cartItems: [], addToCart: mockAddToCart, clearCart: vi.fn() };

const renderPage = (ctx = mockContext) =>
    render(
        <CartContext.Provider value={ctx}>
            <ProductsPage />
        </CartContext.Provider>
    );

describe('ProductsPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        global.fetch = vi.fn((url: string) => {
            const file = url.split('/').pop() as string;
            return Promise.resolve({
                ok: true,
                json: () => Promise.resolve(productData[file]),
            });
        }) as unknown as typeof fetch;
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('shows a loading indicator before products are fetched', () => {
        renderPage();
        expect(screen.getByText('Loading products...')).toBeInTheDocument();
    });

    it('renders all fetched products with prices', async () => {
        renderPage();
        expect(await screen.findByText('Apple')).toBeInTheDocument();
        expect(screen.getByText('Grapes')).toBeInTheDocument();
        expect(screen.getByText('Orange')).toBeInTheDocument();
        expect(screen.getByText('Pear')).toBeInTheDocument();
        expect(screen.getByText('$1.50')).toBeInTheDocument();
        expect(screen.getByText('Crisp and fresh')).toBeInTheDocument();
    });

    it('calls addToCart when an in-stock product is added', async () => {
        renderPage();
        await screen.findByText('Apple');
        const addButtons = screen.getAllByText('Add to Cart');
        fireEvent.click(addButtons[0]);
        expect(mockAddToCart).toHaveBeenCalledTimes(1);
        expect(mockAddToCart).toHaveBeenCalledWith(
            expect.objectContaining({ name: 'Apple' })
        );
    });

    it('disables the button for out-of-stock products', async () => {
        renderPage();
        await screen.findByText('Apple');
        const outOfStock = screen.getByText('Out of Stock');
        expect(outOfStock).toBeDisabled();
    });

    it('opens the review modal when a product image is clicked', async () => {
        renderPage();
        const image = await screen.findByAltText('Apple');
        fireEvent.click(image);
        expect(screen.getByText('Reviews for Apple')).toBeInTheDocument();
        expect(screen.getByText('No reviews yet.')).toBeInTheDocument();
    });

    it('adds a submitted review to the selected product', async () => {
        renderPage();
        const image = await screen.findByAltText('Apple');
        fireEvent.click(image);

        fireEvent.change(screen.getByPlaceholderText('Your name'), {
            target: { value: 'Alice' },
        });
        fireEvent.change(screen.getByPlaceholderText('Your review'), {
            target: { value: 'Delicious!' },
        });
        fireEvent.click(screen.getByText('Submit'));

        expect(await screen.findByText('Delicious!')).toBeInTheDocument();
        expect(screen.getByText('Alice')).toBeInTheDocument();
    });

    it('handles a fetch failure without crashing', async () => {
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
        global.fetch = vi.fn(() =>
            Promise.resolve({ ok: false, json: () => Promise.resolve({}) })
        ) as unknown as typeof fetch;

        renderPage();
        expect(await screen.findByText('Our Products')).toBeInTheDocument();
        expect(screen.queryByText('Apple')).not.toBeInTheDocument();
        expect(consoleError).toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it('throws when rendered without a CartContext provider', () => {
        const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
        expect(() => render(<ProductsPage />)).toThrow(
            'CartContext must be used within a CartProvider'
        );
        consoleError.mockRestore();
    });
});
