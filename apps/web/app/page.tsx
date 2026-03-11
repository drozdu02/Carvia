import { Button } from "@carvia/ui/button";
import { TextEditor } from "@/components/text-editor";

export default function Home() {
  return (
    <>
      <h1 className="text-red-500">Carvia</h1>
      <Button variant="destructive">test</Button>
      <TextEditor />
    </>
  );
}
