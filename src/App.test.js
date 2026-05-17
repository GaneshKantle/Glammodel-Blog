import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the Glam Model blog shell", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      level: 1,
      name: /hair care that actually works/i,
    })
  ).toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: /blog/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByRole("link", { name: /contact/i }).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/glam model/i).length).toBeGreaterThan(0);
  expect(screen.queryByRole("link", { name: /services/i })).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /team/i })).not.toBeInTheDocument();
});
