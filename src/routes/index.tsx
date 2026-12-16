import { createFileRoute } from "@tanstack/react-router";
import { DesktopShell } from "@/os/Desktop";
import { HomeGate } from "@/os/HomeGate";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <HomeGate>
      <DesktopShell />
    </HomeGate>
  );
}
