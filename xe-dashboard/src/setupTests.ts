import "@testing-library/jest-dom";

beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation((msg) => {
    if (!msg.includes("React Router Future Flag Warning")) {
      console.warn(msg);
    }
  });
});
