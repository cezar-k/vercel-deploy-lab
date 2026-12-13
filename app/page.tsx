import { Suspense } from "react";
import { io } from "next/cache";

export default function Home() {
  const greeting = process.env.NEXT_PUBLIC_GREETING || "Hello from Vercel";

  return (
    <main>
      <h1>{greeting}</h1>
      <p>Built during the Building with AI agents course.</p>
      <Suspense fallback={<p>Loading date…</p>}>
        <Today />
      </Suspense>
    </main>
  );
}

async function Today() {
  await io();
  const today = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date());
  return <p>{today}</p>;
}
