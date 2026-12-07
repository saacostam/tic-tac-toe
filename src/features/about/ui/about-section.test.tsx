import { screen } from "@testing-library/dom";
import { renderWithProviders } from "@/tests";
import { AboutSection } from "./about-section";

describe("AboutSection", () => {
	it("renders the main sections", () => {
		renderWithProviders(<AboutSection />);

		expect(screen.getByText("Demo")).toBeDefined();
		expect(screen.getByText("About the Project")).toBeDefined();
		expect(screen.getByText("Key Functionality")).toBeDefined();
		expect(screen.getByText("Implementation & Technical Focus")).toBeDefined();
	});

	it("renders the demo video embed", () => {
		renderWithProviders(<AboutSection />);

		const iframe = screen.getByTitle("YouTube video player");
		expect(iframe).toHaveAttribute(
			"src",
			"https://www.youtube.com/embed/zHiFeQM-P7c",
		);
	});

	it("renders all feature cards", () => {
		renderWithProviders(<AboutSection />);

		expect(screen.getByText("Real-time Multiplayer")).toBeDefined();
		expect(screen.getByText("Game Lobby")).toBeDefined();
		expect(screen.getByText("Turn-based Gameplay")).toBeDefined();
		expect(screen.getByText("Graceful Disconnects")).toBeDefined();
	});

	it("renders all technical detail cards", () => {
		renderWithProviders(<AboutSection />);

		expect(screen.getByText("Layered Architecture")).toBeDefined();
		expect(screen.getByText("Strict Type Safety")).toBeDefined();
		expect(screen.getByText("Scalable Async State")).toBeDefined();
		expect(screen.getByText("Component Reusability")).toBeDefined();
		expect(
			screen.getByText("WebSocket Client & Domain Interfaces"),
		).toBeDefined();
		expect(screen.getByText("Pragmatic Testing Suite")).toBeDefined();
	});
});
