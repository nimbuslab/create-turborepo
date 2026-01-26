import { Button } from "@repo/ui/button";

export default function Docs() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center">
        <h1 className="mb-4 text-4xl font-bold">Documentation</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          This is the docs app, running on port 3001
        </p>
        <Button variant="outline">Back to Web App</Button>
      </div>
    </main>
  );
}
