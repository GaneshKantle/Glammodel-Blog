import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the simplified Glam Model homepage", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      level: 1,
      name: /a quieter magazine space for faces, fashion, and image-makers/i,
    })
  ).toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: /home/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("link", { name: /editorial/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("link", { name: /collective/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("link", { name: /journal/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("link", { name: /contact/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/glam model/i).length).toBeGreaterThan(0);
});
