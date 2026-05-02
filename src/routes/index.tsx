import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SoloLandingScene } from "@/components/SoloLandingScene";
import { Portfolio } from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [enteredDungeon, setEnteredDungeon] = useState(false);

  return (
    <main>
      {!enteredDungeon && <SoloLandingScene onEnter={() => setEnteredDungeon(true)} />}
      {enteredDungeon && <Portfolio />}
    </main>
  );
}
