import { render, screen } from "@testing-library/react";
import { ChromeButton } from "./ChromeButton";

test("renders an unwired button", () => {
  render(<ChromeButton>Continue with Google</ChromeButton>);
  const button = screen.getByRole("button", { name: "Continue with Google" });
  expect(button).toHaveAttribute("type", "button");
});
