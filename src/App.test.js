import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./Components/App";
import api from "./api";

jest.mock("./api", () => ({
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn()
}));

jest.mock("react-router-dom", () => {
  const React = require("react");
  let currentPath = "/dashboard";

  return {
    Link: ({ to, children, ...props }) =>
      React.createElement("a", { href: to, ...props }, children),
    NavLink: ({ to, children, className, ...props }) =>
      React.createElement(
        "a",
        {
          href: to,
          className:
            (className || "") + (currentPath === to ? " active" : ""),
          ...props
        },
        children
      ),
    Navigate: ({ to }) =>
      React.createElement("div", { "data-testid": "navigate", "data-to": to }),
    Routes: ({ children }) => {
      const routes = React.Children.toArray(children);
      const match =
        routes.find((r) => r.props.path === currentPath) ||
        routes.find((r) => r.props.path === "*");
      return match ? match.props.element : null;
    },
    Route: () => null
  };
});

beforeEach(() => {
  jest.clearAllMocks();
});

test("redirects to /login when user is not logged in", async () => {
  api.get.mockRejectedValueOnce(new Error("Not logged in"));

  render(<App />);

  await waitFor(() => {
    const nav = screen.getByTestId("navigate");
    expect(nav).toHaveAttribute("data-to", "/login");
  });
});

test("shows dashboard and toggles mobile navigation drawer when logged in", async () => {
  api.get.mockImplementation((url) => {
    if (url === "/me") {
      return Promise.resolve({ data: { user: { id: 1, name: "Tariq" } } });
    }
    if (url === "/dashboard") {
      return Promise.resolve({
        data: {
          month: "December 2026",
          income: 50000,
          spent: 12000,
          recent: [],
          budgets: []
        }
      });
    }
    return Promise.resolve({ data: [] });
  });

  const { container } = render(<App />);

  await waitFor(() => {
    expect(screen.getByText("December 2026")).toBeInTheDocument();
  });

  const openMenuBtn = screen.getByRole("button", { name: "Open menu" });
  const drawer = container.querySelector(".nav-drawer");
  expect(drawer).not.toHaveClass("open");

  fireEvent.click(openMenuBtn);
  expect(drawer).toHaveClass("open");

  const closeMenuBtn = screen.getByRole("button", { name: "Close menu" });
  fireEvent.click(closeMenuBtn);
  expect(drawer).not.toHaveClass("open");
});
