import { render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    text: async () => "Date,GHI\n2019-07-01,100\n2019-07-06,120"
  });
});

afterEach(() => {
  jest.resetAllMocks();
});

test("renders dashboard title", async () => {
  render(<App />);
  const titleElement = await screen.findByText(/ghi dashboard/i);
  expect(titleElement).toBeInTheDocument();
});
