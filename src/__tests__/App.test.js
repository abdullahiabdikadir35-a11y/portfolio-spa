import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App"; // <- correct relative path

describe("Personal Project Showcase App", () => {
  test("renders the main heading", () => {
    render(<App />);
    const heading = screen.getByText(/personal project showcase app/i);
    expect(heading).toBeInTheDocument();
  });

  test("adds a new project", () => {
    render(<App />);

    // Fill in form inputs
    fireEvent.change(screen.getByPlaceholderText(/project title/i), {
      target: { value: "Test Project" },
    });
    fireEvent.change(screen.getByPlaceholderText(/project description/i), {
      target: { value: "This is a test description." },
    });

    // Click the Add button
    fireEvent.click(screen.getByText(/^Add$/));

    // Check if new project appears
    expect(screen.getByText(/Test Project/i)).toBeInTheDocument();
    expect(
      screen.getByText(/This is a test description./i),
    ).toBeInTheDocument();
  });

  test("filters projects based on search", () => {
    render(<App />);

    // Add a project to test search
    fireEvent.change(screen.getByPlaceholderText(/project title/i), {
      target: { value: "Filter Project" },
    });
    fireEvent.change(screen.getByPlaceholderText(/project description/i), {
      target: { value: "Filter Description" },
    });
    fireEvent.click(screen.getByText(/^Add$/));

    // Filter projects
    fireEvent.change(screen.getByPlaceholderText(/search projects/i), {
      target: { value: "Filter" },
    });

    // Only the filtered project should appear
    expect(screen.getByText(/Filter Project/i)).toBeInTheDocument();
  });
});
