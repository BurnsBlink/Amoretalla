import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

// Mock the Instagram widget so Jest doesn’t try to parse the real package
jest.mock('@behold/react', () => {
  return function MockBehold() {
    return <div data-testid="behold-widget">Instagram Feed</div>;
  };
});

test('renders the main app shell without crashing', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByAltText(/amorétalla logo/i)).toBeInTheDocument();
});

test('shows home content on the root route', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByText(/designs for the modern bride/i)
  ).toBeInTheDocument();
});