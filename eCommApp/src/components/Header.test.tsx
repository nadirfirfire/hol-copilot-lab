import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Header from './Header';

const renderHeader = () =>
    render(
        <BrowserRouter>
            <Header />
        </BrowserRouter>
    );

describe('Header', () => {
    it('renders the site title', () => {
        renderHeader();
        expect(screen.getByText('The Daily Harvest')).toBeInTheDocument();
    });

    it('renders navigation links', () => {
        renderHeader();
        expect(screen.getByText('Home')).toBeInTheDocument();
        expect(screen.getByText('Products')).toBeInTheDocument();
        expect(screen.getByText('Cart')).toBeInTheDocument();
        expect(screen.getByText('Admin Login')).toBeInTheDocument();
    });

    it('points links to the correct routes', () => {
        renderHeader();
        expect(screen.getByText('Home').closest('a')).toHaveAttribute('href', '/');
        expect(screen.getByText('Products').closest('a')).toHaveAttribute('href', '/products');
        expect(screen.getByText('Cart').closest('a')).toHaveAttribute('href', '/cart');
    });
});
