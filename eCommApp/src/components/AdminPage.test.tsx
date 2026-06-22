import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import AdminPage from './AdminPage';

vi.mock('./Header', () => ({ default: () => <div data-testid="header">Header</div> }));
vi.mock('./Footer', () => ({ default: () => <div data-testid="footer">Footer</div> }));

const renderAdmin = () =>
    render(
        <BrowserRouter>
            <AdminPage />
        </BrowserRouter>
    );

describe('AdminPage', () => {
    it('renders the portal with no active sale by default', () => {
        renderAdmin();
        expect(screen.getByText('Welcome to the admin portal.')).toBeInTheDocument();
        expect(screen.getByText('No sale active.')).toBeInTheDocument();
    });

    it('activates a sale when a valid percent is submitted', () => {
        renderAdmin();
        fireEvent.change(screen.getByLabelText(/Set Sale Percent/), {
            target: { value: '25' },
        });
        fireEvent.click(screen.getByText('Submit'));
        expect(screen.getByText('All products are 25% off!')).toBeInTheDocument();
    });

    it('shows an error message for invalid input', () => {
        renderAdmin();
        fireEvent.change(screen.getByLabelText(/Set Sale Percent/), {
            target: { value: 'abc' },
        });
        fireEvent.click(screen.getByText('Submit'));
        expect(screen.getByText(/Please enter a valid number/)).toBeInTheDocument();
        expect(screen.getByText('No sale active.')).toBeInTheDocument();
    });

    it('ends an active sale when End Sale is clicked', () => {
        renderAdmin();
        fireEvent.change(screen.getByLabelText(/Set Sale Percent/), {
            target: { value: '30' },
        });
        fireEvent.click(screen.getByText('Submit'));
        expect(screen.getByText('All products are 30% off!')).toBeInTheDocument();

        fireEvent.click(screen.getByText('End Sale'));
        expect(screen.getByText('No sale active.')).toBeInTheDocument();
    });
});
