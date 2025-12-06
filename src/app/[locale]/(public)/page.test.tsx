import { expect, test, mock } from "bun:test";
import { render, screen } from "@testing-library/react";
import Page from "./page";

mock.module("@/src/lib/i18n/navigation", () => ({
  Link: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a>,
}));

test("Home Page renders correctly", () => {
  render(<Page />);
  expect(screen.getByText("Hello!")).toBeTruthy();
  expect(screen.getByText("Login")).toBeTruthy();
  expect(screen.getByText("Signup")).toBeTruthy();
});
