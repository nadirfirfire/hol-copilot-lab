import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import ReviewModal from './ReviewModal';
import { Product } from '../types';

const baseProduct: Product = {
    id: 'apple',
    name: 'Apple',
    price: 1.5,
    image: 'apple.png',
    reviews: [],
    inStock: true,
};

describe('ReviewModal', () => {
    it('renders nothing when product is null', () => {
        const { container } = render(
            <ReviewModal product={null} onClose={vi.fn()} onSubmit={vi.fn()} />
        );
        expect(container).toBeEmptyDOMElement();
    });

    it('shows "No reviews yet." when there are no reviews', () => {
        render(<ReviewModal product={baseProduct} onClose={vi.fn()} onSubmit={vi.fn()} />);
        expect(screen.getByText('Reviews for Apple')).toBeInTheDocument();
        expect(screen.getByText('No reviews yet.')).toBeInTheDocument();
    });

    it('lists existing reviews', () => {
        const product: Product = {
            ...baseProduct,
            reviews: [
                { author: 'Bob', comment: 'Great', date: '2025-01-01T00:00:00.000Z' },
            ],
        };
        render(<ReviewModal product={product} onClose={vi.fn()} onSubmit={vi.fn()} />);
        expect(screen.getByText('Bob')).toBeInTheDocument();
        expect(screen.getByText('Great')).toBeInTheDocument();
    });

    it('submits a new review with author, comment, and date', () => {
        const onSubmit = vi.fn();
        render(<ReviewModal product={baseProduct} onClose={vi.fn()} onSubmit={onSubmit} />);

        fireEvent.change(screen.getByPlaceholderText('Your name'), {
            target: { value: 'Carol' },
        });
        fireEvent.change(screen.getByPlaceholderText('Your review'), {
            target: { value: 'Loved it' },
        });
        fireEvent.click(screen.getByText('Submit'));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith(
            expect.objectContaining({ author: 'Carol', comment: 'Loved it' })
        );
        expect(onSubmit.mock.calls[0][0].date).toEqual(expect.any(String));
    });

    it('calls onClose when the Close button is clicked', () => {
        const onClose = vi.fn();
        render(<ReviewModal product={baseProduct} onClose={onClose} onSubmit={vi.fn()} />);
        fireEvent.click(screen.getByText('Close'));
        expect(onClose).toHaveBeenCalled();
    });

    it('calls onClose when the backdrop is clicked', () => {
        const onClose = vi.fn();
        const { container } = render(
            <ReviewModal product={baseProduct} onClose={onClose} onSubmit={vi.fn()} />
        );
        fireEvent.click(container.querySelector('.modal-backdrop') as HTMLElement);
        expect(onClose).toHaveBeenCalled();
    });

    it('does not close when the modal content is clicked', () => {
        const onClose = vi.fn();
        const { container } = render(
            <ReviewModal product={baseProduct} onClose={onClose} onSubmit={vi.fn()} />
        );
        fireEvent.click(container.querySelector('.modal-content') as HTMLElement);
        expect(onClose).not.toHaveBeenCalled();
    });
});
