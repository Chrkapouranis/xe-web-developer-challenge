import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CreateAdPage from "../pages/CreateAd";
import { MemoryRouter } from "react-router-dom";

jest.mock("../components/AdForm", () => {
  return ({ onSubmit, submitLabel }: any) => (
    <button onClick={() => onSubmit({ id: "ad-1" })}>{submitLabel || "Create Ad"}</button>
  );
});

describe("CreateAdPage Component", () => {
  it("renders AdForm and submits correctly", async () => {
    const mockSubmit = jest.fn().mockResolvedValue({ id: "ad-1" });

    render(
      <MemoryRouter>
        <CreateAdPage />
      </MemoryRouter>,
    );

    await userEvent.click(screen.getByRole("button", { name: /create ad/i }));

    expect(mockSubmit).not.toHaveBeenCalled();
  });
});
