import { render, screen } from '@testing-library/react';
import Main from './Main';

// BeholdWidget is an external component – mock it so the test stays simple
jest.mock('@behold/react', () => {
  return function MockBehold() {
    return <div data-testid="behold-widget">Instagram Feed</div>;
  };
});

test('renders the hero section and main heading', () => {
  render(<Main />);

  expect(
    screen.getByText(/designs for the modern bride/i)
  ).toBeInTheDocument();

  expect(screen.getByAltText(/modern bridal wedding dress/i)).toBeInTheDocument();
  expect(screen.getByTestId('behold-widget')).toBeInTheDocument();
});