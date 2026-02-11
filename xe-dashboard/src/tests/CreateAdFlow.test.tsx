import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AdForm from "../components/AdForm";
import { MemoryRouter } from "react-router-dom";

jest.mock("../components/Autocomplete", () => {
  return ({ value, onChange }: any) => {
    return (
      <input
        aria-label="area"
        value={value ? value.name : ""}
        onChange={(e) =>
          onChange({ id: "area-1", name: e.target.value, secondary: "Greece" })
        }
      />
    );
  };
});

describe("Create Ad Flow", () => {
  it("successfully creates a new ad", async () => {
    const mockCreateAd = jest.fn().mockResolvedValue({ id: "ad-1" });

    render(
      <MemoryRouter>
        <AdForm onSubmit={mockCreateAd} submitLabel="Create Ad" />
      </MemoryRouter>,
    );

    await userEvent.type(screen.getByLabelText(/title/i), "Test Apartment");
    await userEvent.type(screen.getByLabelText(/price/i), "1000");
    await userEvent.type(screen.getByLabelText(/bathrooms/i), "1");
    await userEvent.type(screen.getByLabelText(/levels/i), "1");
    await userEvent.type(screen.getByLabelText(/area/i), "Athens");

    await userEvent.click(screen.getByRole("button", { name: /create ad/i }));

    expect(await screen.findByText(/ad saved successfully/i)).toBeInTheDocument();

    expect(mockCreateAd).toHaveBeenCalledWith({
      title: "Test Apartment",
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

  it("shows error when ad creation fails", async () => {
    const mockCreateAd = jest.fn().mockRejectedValue(new Error("Failed"));

    render(
      <MemoryRouter>
        <AdForm onSubmit={mockCreateAd} submitLabel="Create Ad" />
      </MemoryRouter>,
    );

    await userEvent.type(screen.getByLabelText(/title/i), "Test Fail");
    await userEvent.type(screen.getByLabelText(/price/i), "500");
    await userEvent.type(screen.getByLabelText(/bathrooms/i), "1");
    await userEvent.type(screen.getByLabelText(/levels/i), "1");
    await userEvent.type(screen.getByLabelText(/area/i), "Athens");

    await userEvent.click(screen.getByRole("button", { name: /create ad/i }));

    expect(await screen.findByText(/failed to save ad/i)).toBeInTheDocument();

    expect(mockCreateAd).toHaveBeenCalled();
  });
});
