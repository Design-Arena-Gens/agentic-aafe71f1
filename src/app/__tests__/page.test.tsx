import { render, screen } from "@testing-library/react";
import HomePage from "../page";

describe("HomePage", () => {
  it("renders hero headline in spanish", () => {
    render(<HomePage />);
    expect(screen.getByText(/Construimos futuros digitales en español/i)).toBeInTheDocument();
  });

  it("renders contact call to action", () => {
    render(<HomePage />);
    expect(screen.getAllByText("Hola")[0]).toBeInTheDocument();
  });
});
