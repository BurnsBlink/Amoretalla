import { render, screen } from '@testing-library/react';
import ContactForm from './ContactForm';

test('renders the contact form fields', () => {
  render(<ContactForm />);

  expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
});