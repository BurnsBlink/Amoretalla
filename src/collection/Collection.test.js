import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Collection from './Collection';

test('renders the Romance collection title', () => {
  render(
    <MemoryRouter initialEntries={['/collections/romance']}>
      <Collection />
    </MemoryRouter>
  );

  // There will be at least one “Romance” heading
  expect(screen.getAllByText(/romance/i).length).toBeGreaterThan(0);
});

test('shows product names from the data', () => {
  render(
    <MemoryRouter initialEntries={['/collections/romance']}>
      <Collection />
    </MemoryRouter>
  );

  // At least one known product should appear
  expect(screen.getByText(/dahlia/i)).toBeInTheDocument();
});