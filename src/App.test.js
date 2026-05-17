import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the WI Thinkers homepage', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /publish magazines.*build presence/i })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /home/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /services/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /team/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /blog/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /contact/i }).length).toBeGreaterThan(0);
  expect(screen.getByText(/company type:/i)).toBeInTheDocument();
});
