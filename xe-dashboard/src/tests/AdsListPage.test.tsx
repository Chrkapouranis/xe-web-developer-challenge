import { render, screen } from "@testing-library/react";
import AdsListPage from "../pages/AdsList";
import * as adsApi from "../api/ads";
import { MemoryRouter } from "react-router-dom";

jest.spyOn(adsApi, "getAds");

describe("AdsListPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("shows loading initially and then no ads message when API returns empty", async () => {
    (adsApi.getAds as jest.Mock).mockResolvedValue([]);

    render(
      <MemoryRouter>
        <AdsListPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    expect(await screen.findByText(/no ads yet/i)).toBeInTheDocument();
  });

  it("renders a list of ads from API", async () => {
    const mockAds = [
      { id: 1, title: "Apartment A", price: 500 },
      { id: 2, title: "Apartment B", price: 750 },
    ];
    (adsApi.getAds as jest.Mock).mockResolvedValue(mockAds);

    render(
      <MemoryRouter>
        <AdsListPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
    expect(await screen.findByText(/apartment a/i)).toBeInTheDocument();
    expect(screen.getByText(/apartment b/i)).toBeInTheDocument();
  });

  it("shows error message if API fails", async () => {
    (adsApi.getAds as jest.Mock).mockRejectedValue(new Error("Network error"));

    render(
      <MemoryRouter>
        <AdsListPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    expect(await screen.findByText(/failed to load ads/i)).toBeInTheDocument();
  });
});
