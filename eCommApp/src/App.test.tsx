import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

vi.mock('./components/HomePage', () => ({ default: () => <div>Home Page</div> }));
vi.mock('./components/ProductsPage', () => ({ default: () => <div>Products Page</div> }));
vi.mock('./components/LoginPage', () => ({ default: () => <div>Login Page</div> }));
vi.mock('./components/AdminPage', () => ({ default: () => <div>Admin Page</div> }));
vi.mock('./components/CartPage', () => ({ default: () => <div>Cart Page</div> }));

const renderAt = (path: string) =>
    render(
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    );

describe('App routing', () => {
    it('renders the home page at /', () => {
        renderAt('/');
        expect(screen.getByText('Home Page')).toBeInTheDocument();
    });

    it('renders the products page at /products', () => {
        renderAt('/products');
        expect(screen.getByText('Products Page')).toBeInTheDocument();
    });

    it('renders the login page at /login', () => {
        renderAt('/login');
        expect(screen.getByText('Login Page')).toBeInTheDocument();
    });

    it('renders the admin page at /admin', () => {
        renderAt('/admin');
        expect(screen.getByText('Admin Page')).toBeInTheDocument();
    });

    it('renders the cart page at /cart', () => {
        renderAt('/cart');
        expect(screen.getByText('Cart Page')).toBeInTheDocument();
    });
});
