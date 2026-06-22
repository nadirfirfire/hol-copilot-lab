import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
    it('renders the copyright notice', () => {
        render(<Footer />);
        expect(
            screen.getByText(/The Daily Harvest. All rights reserved./)
        ).toBeInTheDocument();
    });
});
