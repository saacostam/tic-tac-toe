import { Divider, Flex } from "@mantine/core";
import { AboutSection } from "@/features/about/ui";
import { Connection } from "@/features/connection/ui";

export default function LandingScreen() {
	return (
		<Flex direction="column" gap="lg" my="lg">
			<Connection />
			<Divider mt="lg" />
			<AboutSection />
		</Flex>
	);
}
