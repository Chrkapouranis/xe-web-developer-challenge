import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EditAdPage from "../pages/EditAd";
import * as adsApi from "../api/ads";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Ad } from "../types";

jest.mock("../components/Autocomplete", () => {
  return ({ value, onChange }: any) => {
    return (
      <input
        aria-label="area"
        value={value?.name ?? ""}
        onChange={(e) =>
          onChange({ id: "area-1", name: e.target.value, secondary: "Greece" })
        }
      />
    );
  };
});

describe("EditAdPage", () => {
  const mockAd: Ad = {
    id: 1,
    title: "Old Apartment",
    description: "Nice place",
    price: 500,
    bathrooms: 1,
    levels: 1,
    propertyType: "rent",
    areaId: "area-1",
    areaName: "Athens",
    areaSecondary: "Greece",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("successfully updates an ad", async () => {
    jest.spyOn(adsApi, "getAdById").mockResolvedValue(mockAd);
    const mockUpdate = jest.spyOn(adsApi, "updateAd").mockResolvedValue({
      ...mockAd,
      title: "Updated Apartment",
    });

    render(
      <MemoryRouter initialEntries={[`/ads/${mockAd.id}/edit`]}>
        <Routes>
          <Route path="/ads/:id/edit" element={<EditAdPage />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByLabelText(/title/i)).toBeInTheDocument());

    const titleInput = screen.getByLabelText(/title/i);
    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, "Updated Apartment");

    const submitButton = screen.getByRole("button", { name: /update ad/i });
    await userEvent.click(submitButton);

    expect(await screen.findByText(/ad saved successfully/i)).toBeInTheDocument();

    expect(mockUpdate).toHaveBeenCalledWith(
      mockAd.id,
      expect.objectContaining({ title: "Updated Apartment" }),
    );
  });

  it("shows error when update fails", async () => {
    jest.spyOn(adsApi, "getAdById").mockResolvedValue(mockAd);
    jest.spyOn(adsApi, "updateAd").mockRejectedValue(new Error("Network error"));

    render(
      <MemoryRouter initialEntries={[`/ads/${mockAd.id}/edit`]}>
        <Routes>
          <Route path="/ads/:id/edit" element={<EditAdPage />} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByLabelText(/title/i)).toBeInTheDocument());

    const areaInput = screen.getByLabelText(/area/i);
    await userEvent.clear(areaInput);
    await userEvent.type(areaInput, "Athens");

    const submitButton = screen.getByRole("button", { name: /update ad/i });
    await userEvent.click(submitButton);

    expect(await screen.findByText(/failed to save ad/i)).toBeInTheDocument();
  });
});
