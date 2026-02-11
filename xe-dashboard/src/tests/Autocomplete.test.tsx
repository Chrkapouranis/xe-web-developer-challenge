import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Autocomplete from "../components/Autocomplete";
import * as api from "../api/areas";
import { Area } from "../types";

jest.mock("../api/areas");
const mockFetchAreas = api.fetchAreas as jest.MockedFunction<typeof api.fetchAreas>;

describe("Autocomplete Component", () => {
  const initialArea: Area = { id: "area-1", name: "Athens", secondary: "Greece" };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders input with initial formatted value", () => {
    const mockOnChange = jest.fn();
    render(<Autocomplete value={initialArea} onChange={mockOnChange} />);

    const input = screen.getByRole("textbox", { name: /area/i }) as HTMLInputElement;
    expect(input.value).toBe("Athens Greece");
  });

  it("calls onChange(null) when typing", async () => {
    const mockOnChange = jest.fn();
    render(<Autocomplete value={null} onChange={mockOnChange} />);

    const input = screen.getByRole("textbox", { name: /area/i });
    await userEvent.type(input, "Ber");

    expect(mockOnChange).toHaveBeenCalledTimes(3);
    expect(mockOnChange).toHaveBeenCalledWith(null);
  });

  it("fetches and shows options for input >= 3 chars", async () => {
    const mockOnChange = jest.fn();
    mockFetchAreas.mockResolvedValue([
      { id: "area-2", name: "Berlin", secondary: "Germany" },
    ]);

    render(<Autocomplete value={null} onChange={mockOnChange} />);

    const input = screen.getByRole("textbox", { name: /area/i });
    await userEvent.type(input, "Ber");

    const option = await screen.findByText(/Berlin/i);
    expect(option).toBeInTheDocument();
  });

  it("calls onChange with selected area when clicking option", async () => {
    const mockOnChange = jest.fn();
    mockFetchAreas.mockResolvedValue([
      { id: "area-2", name: "Berlin", secondary: "Germany" },
    ]);

    render(<Autocomplete value={null} onChange={mockOnChange} />);

    const input = screen.getByRole("textbox", { name: /area/i });
    await userEvent.type(input, "Ber");

    const option = await screen.findByText(/Berlin/i);
    await userEvent.click(option);

    expect(mockOnChange).toHaveBeenLastCalledWith({
      id: "area-2",
      name: "Berlin",
      secondary: "Germany",
    });

    expect(input).toHaveValue("Berlin Germany");
  });

  it("supports keyboard navigation (Arrow + Enter)", async () => {
    jest.useFakeTimers();

    const mockOnChange = jest.fn();
    mockFetchAreas.mockResolvedValue([
      { id: "area-2", name: "Berlin", secondary: "Germany" },
      { id: "area-3", name: "Bern", secondary: "Switzerland" },
    ]);

    render(<Autocomplete value={null} onChange={mockOnChange} />);

    const input = screen.getByRole("textbox", { name: /area/i });

    await userEvent.type(input, "Ber");

    act(() => {
      jest.advanceTimersByTime(300);
    });

    //Wait for options to appear before moving to keyboard navigation
    const _ = await screen.findByText(/Berlin/i);
    const __ = await screen.findByText(/Bern/i);

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Enter}");

    expect(mockOnChange).toHaveBeenLastCalledWith({
      id: "area-3",
      name: "Bern",
      secondary: "Switzerland",
    });
    expect(input).toHaveValue("Bern Switzerland");

    jest.useRealTimers();
  });
});
