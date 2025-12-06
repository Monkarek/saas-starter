import { expect, test, mock } from "bun:test";
import { render, screen } from "@testing-library/react";

// Mock dependencies
mock.module("@/src/db", () => ({
  db: {},
}));

mock.module("@/src/lib/auth", () => ({
  auth: {
    api: {
      getSession: () => Promise.resolve({ user: { name: "Test User" } }),
    },
  },
}));

mock.module("next/headers", () => ({
  headers: () => Promise.resolve(new Headers()),
}));

mock.module("@/src/lib/i18n/navigation", () => ({
  redirect: () => {},
}));

mock.module("@/src/components/logout-button", () => ({
  LogoutButton: () => <button>Logout</button>,
}));

import DashboardPage from "./page";



test("Dashboard Page renders correctly", async () => {
  const jsx = await DashboardPage({ params: Promise.resolve({ locale: "en" }) });
  render(jsx);
  expect(screen.getByText("Hello, Test User!")).toBeTruthy();
  expect(screen.getByText("Logout")).toBeTruthy();
});
