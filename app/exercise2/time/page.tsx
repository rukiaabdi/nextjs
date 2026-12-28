
export const dynamic = "force-dynamic";

export default function TimePage() {
  const now = new Date().toLocaleTimeString();

  return (
    <div>
      <h1>SSR Simulation</h1>
      <p>Current server time: {now}</p>
    </div>
  );
}
