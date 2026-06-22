import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import LoginPage from './LoginPage';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', () => ({
    useNavigate: () => mockNavigate,
}));

vi.mock('./Header', () => ({ default: () => <div data-testid="header">Header</div> }));
vi.mock('./Footer', () => ({ default: () => <div data-testid="footer">Footer</div> }));

describe('LoginPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders the login form', () => {
        render(<LoginPage />);
        expect(screen.getByText('Admin Login')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
        expect(screen.getByText('Login')).toBeInTheDocument();
    });

    it('navigates to /admin with valid credentials', () => {
        render(<LoginPage />);
        fireEvent.change(screen.getByPlaceholderText('Username'), {
            target: { value: 'admin' },
        });
        fireEvent.change(screen.getByPlaceholderText('Password'), {
            target: { value: 'admin' },
        });
        fireEvent.click(screen.getByText('Login'));

        expect(mockNavigate).toHaveBeenCalledWith('/admin');
        expect(screen.queryByText('Invalid credentials')).not.toBeInTheDocument();
    });

    it('shows an error message with invalid credentials', () => {
        render(<LoginPage />);
        fireEvent.change(screen.getByPlaceholderText('Username'), {
            target: { value: 'wrong' },
        });
        fireEvent.change(screen.getByPlaceholderText('Password'), {
            target: { value: 'nope' },
        });
        fireEvent.click(screen.getByText('Login'));

        expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
        expect(mockNavigate).not.toHaveBeenCalled();
    });
});
