import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Product from './Product';

// jsdom does not implement scrollTo
beforeAll(() => {
  window.scrollTo = jest.fn();
});

const renderWithName = (name) => {
  return render(
    <MemoryRouter initialEntries={[`/product/${name}`]}>
      <Routes>
        <Route path="/product/:name" element={<Product />} />
      </Routes>
    </MemoryRouter>
  );
};

test('renders a known product', () => {
  renderWithName('Dahlia');

  expect(screen.getByText(/dahlia/i)).toBeInTheDocument();
  expect(screen.getByText(/request appointment/i)).toBeInTheDocument();
});

test('shows not found for an unknown product', () => {
  renderWithName('DoesNotExist');

  expect(screen.getByText(/product not found/i)).toBeInTheDocument();
});