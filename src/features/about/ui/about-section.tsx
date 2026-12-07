import {
	AspectRatio,
	Box,
	Card,
	Divider,
	Flex,
	Grid,
	GridCol,
	Text,
	ThemeIcon,
	Title,
} from "@mantine/core";
import { ArrowRightIcon, GamepadIcon } from "@/shared/icons";

const FEATURES = [
	{
		title: "Real-time Multiplayer",
		description:
			"Live matches powered by a WebSocket connection, so moves arrive as soon as they happen.",
	},
	{
		title: "Game Lobby",
		description:
			"Create or join rooms to play with other users. An up-to-date list of available games is always one glance away.",
	},
	{
		title: "Turn-based Gameplay",
		description:
			"Classic X and O turns with clear state handling for each move, win, and tie.",
	},
	{
		title: "Graceful Disconnects",
		description:
			"Connection drops are detected and communicated clearly, keeping players informed of the game state.",
	},
];

const TECH_DETAILS = [
	{
		title: "Layered Architecture",
		description:
			"The codebase follows a structured, vertically sliced layout to isolate domain logic from the UI components.",
	},
	{
		title: "Strict Type Safety",
		description:
			"Fully typed TypeScript domains that enforce clear boundaries for sessions, connections, and games.",
	},
	{
		title: "Scalable Async State",
		description:
			"React Query for server-state synchronization, caching, and clean side-effect management.",
	},
	{
		title: "Component Reusability",
		description:
			"A modular UI approach combining Mantine pieces into a consistent layout.",
	},
	{
		title: "WebSocket Client & Domain Interfaces",
		description:
			"A small, well-typed connection layer that turns raw socket events into domain-level messages.",
	},
	{
		title: "Pragmatic Testing Suite",
		description:
			"A growing foundation of integration-level tests that prioritize fast feedback loops and resilience to structural refactors.",
	},
];

export function AboutSection() {
	return (
		<Flex direction="column" gap="xl">
			<Box>
				<Title mb="lg" size="h3" ta="center">
					Demo
				</Title>
				<AspectRatio ratio={16 / 9}>
					<iframe
						src="https://www.youtube.com/embed/zHiFeQM-P7c"
						title="YouTube video player"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowFullScreen
						style={{
							width: "100%",
							height: "100%",
							border: 0,
						}}
					/>
				</AspectRatio>
			</Box>

			<Divider />

			<Flex direction="column" gap="lg">
				<Title size="h3" ta="center">
					About the Project
				</Title>
				<Text component="p">
					🎮 Tic-Tac-Toe started as a way to explore real-time multiplayer
					experiences in the browser. Instead of traditional accounts, you
					simply pick a username and join the game lobby over a WebSocket
					connection.
				</Text>
				<Text component="p">
					From an engineering perspective, the project serves as a practical
					showcase for clean codebase organization, type safety, and efficient
					client-side data handling.
				</Text>
			</Flex>

			<Box>
				<Title mb="lg" size="h3" ta="center">
					Key Functionality
				</Title>
				<Grid gutter="sm">
					{FEATURES.map((feat, index) => (
						<GridCol key={+index} span={{ base: 12, xs: 6, sm: 3 }}>
							<Card h="100%">
								<Title size="h5" mb="md">
									<ThemeIcon bdrs="100%" mr="xs" p="0.125rem" size="xs">
										<GamepadIcon />
									</ThemeIcon>
									{feat.title}
								</Title>
								<Text>{feat.description}</Text>
							</Card>
						</GridCol>
					))}
				</Grid>
			</Box>

			<Box>
				<Title mb="lg" size="h3" ta="center">
					Implementation & Technical Focus
				</Title>
				<Grid gutter="sm">
					{TECH_DETAILS.map((tech, index) => (
						<GridCol key={+index} span={{ base: 12, sm: 6 }}>
							<Card h="100%" w="100%">
								<Flex direction="row" gap="xs" mb="sm">
									<ThemeIcon p="0.125rem" size="sm" variant="light">
										<ArrowRightIcon />
									</ThemeIcon>
									<Title c="green.9" size="h5">
										{tech.title}
									</Title>
								</Flex>
								<Text>{tech.description}</Text>
							</Card>
						</GridCol>
					))}
				</Grid>
			</Box>
		</Flex>
	);
}
