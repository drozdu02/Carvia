import { Button, Card } from "@carvia/ui";

export default function Home() {
  return (
    <>
      <h1 className="text-red-500">Carvia</h1>
      <Card title="test" href="https://carvia.dev">
        Test
      </Card>
      <Button variant="destructive">test</Button>
    </>
  );
}
