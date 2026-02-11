import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AdForm from "../components/AdForm";
import { Area } from "../types";
import { MemoryRouter } from "react-router-dom";

jest.mock("../components/Autocomplete", () => {
  return ({
    value,
    onChange,
  }: {
    value: Area | null;
    onChange: (area: Area) => void;
  }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange({ id: "area-1", name: e.target.value, secondary: "Greece" });
    };

    return (
      <input aria-label="area" value={value ? value.name : ""} onChange={handleChange} />
    );
  };
});

describe("AdForm Component", () => {
  it("renders all required input fields", () => {
    const mockSubmit = jest.fn();

    render(
      <MemoryRouter>
        <AdForm onSubmit={mockSubmit} initialData={undefined} submitLabel="Submit" />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/bathrooms/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/levels/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/area/i)).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
  });

  it("allows user to type in inputs", async () => {
    const mockSubmit = jest.fn();
    render(
      <MemoryRouter>
        <AdForm onSubmit={mockSubmit} submitLabel="Submit" />
      </MemoryRouter>,
    );

    userEvent.type(screen.getByLabelText(/title/i), "My Apartment");
    userEvent.type(screen.getByLabelText(/price/i), "12345");
    userEvent.type(screen.getByLabelText(/bathrooms/i), "2");
    userEvent.type(screen.getByLabelText(/levels/i), "1");
    userEvent.type(screen.getByLabelText(/area/i), "Athens");

    expect(screen.getByLabelText(/title/i)).toHaveValue("My Apartment");
    expect(screen.getByLabelText(/price/i)).toHaveValue(12345);
  });

  it("calls onSubmit with form data when submitted", async () => {
    const mockSubmit = jest.fn().mockResolvedValue({ id: "ad-1" });

    render(
      <MemoryRouter>
        <AdForm
          onSubmit={mockSubmit}
          submitLabel="Submit"
          initialData={{
            areaId: "area-1",
            areaName: "Athens",
            areaSecondary: "Greece",
            title: "",
            description: "",
            price: 0,
            bathrooms: 0,
            levels: 0,
            propertyType: "rent",
          }}
        />
      </MemoryRouter>,
    );

    await userEvent.type(screen.getByLabelText(/title/i), "Test");
    await userEvent.type(screen.getByLabelText(/price/i), "1000");
    await userEvent.type(screen.getByLabelText(/bathrooms/i), "1");
    await userEvent.type(screen.getByLabelText(/levels/i), "1");

    const areaInput = screen.getByLabelText(/area/i);
    fireEvent.change(areaInput, { target: { value: "Athens" } });

    await act(async () => {
      await userEvent.click(screen.getByRole("button", { name: /submit/i }));
    });

    expect(mockSubmit).toHaveBeenCalledWith({
      title: "Test",
      description: "",
      price: 1000,
      bathrooms: 1,
      levels: 1,
      propertyType: "rent",
      areaId: "area-1",
      areaName: "Athens",
      areaSecondary: "Greece",
    });
  });

  it("shows validation error for empty required fields", async () => {
    const mockSubmit = jest.fn();
    render(
      <MemoryRouter>
        <AdForm onSubmit={mockSubmit} submitLabel="Submit" />
      </MemoryRouter>,
    );

    await userEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(
      await screen.findByText(/please fill in all required fields/i),
    ).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it("shows error message if onSubmit fails", async () => {
    const mockSubmit = jest.fn().mockRejectedValue(new Error("Failed"));
    render(
      <MemoryRouter>
        <AdForm onSubmit={mockSubmit} submitLabel="Submit" />
      </MemoryRouter>,
    );

    await userEvent.type(screen.getByLabelText(/title/i), "Test");
    await userEvent.type(screen.getByLabelText(/price/i), "1000");
    await userEvent.type(screen.getByLabelText(/bathrooms/i), "1");
    await userEvent.type(screen.getByLabelText(/levels/i), "1");
    fireEvent.change(screen.getByLabelText(/area/i), { target: { value: "Athens" } });

    await act(async () => {
      await userEvent.click(screen.getByRole("button", { name: /submit/i }));
    });

    expect(await screen.findByText(/failed to save ad/i)).toBeInTheDocument();
  });

  it("shows success message if onSubmit succeeds", async () => {
    const mockSubmit = jest.fn().mockResolvedValue({ id: "ad-1" });
    render(
      <MemoryRouter>
        <AdForm onSubmit={mockSubmit} submitLabel="Submit" />
      </MemoryRouter>,
    );

    await userEvent.type(screen.getByLabelText(/title/i), "Test");
    await userEvent.type(screen.getByLabelText(/price/i), "1000");
    await userEvent.type(screen.getByLabelText(/bathrooms/i), "1");
    await userEvent.type(screen.getByLabelText(/levels/i), "1");
    fireEvent.change(screen.getByLabelText(/area/i), { target: { value: "Athens" } });

    await act(async () => {
      await userEvent.click(screen.getByRole("button", { name: /submit/i }));
    });

    expect(await screen.findByText(/ad saved successfully/i)).toBeInTheDocument();
  });
});
