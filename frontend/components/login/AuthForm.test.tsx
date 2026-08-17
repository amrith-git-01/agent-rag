import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthForm } from "./AuthForm";

test("empty submit shows field messages", async () => {
  const user = userEvent.setup();
  render(<AuthForm />);
  await user.click(document.querySelector('button[type="submit"]')!);
  expect(screen.getByText("Enter an email")).toBeInTheDocument();
  expect(screen.getByText("Enter a password")).toBeInTheDocument();
});

test("toggle swaps the submit label", async () => {
  const user = userEvent.setup();
  render(<AuthForm />);
  expect(document.querySelector('button[type="submit"]')).toHaveTextContent(
    "Log in",
  );
  await user.click(
    screen.getByRole("button", { name: "Create account", pressed: false }),
  );
  expect(document.querySelector('button[type="submit"]')).toHaveTextContent(
    "Create account",
  );
});
