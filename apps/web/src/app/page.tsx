import { Button } from "@repo/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@repo/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center">
        <h1 className="mb-4 text-4xl font-bold">
          Welcome to <span className="text-primary">Turborepo</span>
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
          This is the web app, using shared UI components from @repo/ui
        </p>

        <div className="mb-8 flex justify-center gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>

        <Card className="text-left">
          <CardHeader>
            <CardTitle>Shared Components</CardTitle>
            <CardDescription>
              These components come from the @repo/ui package
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-inside list-disc space-y-2 text-muted-foreground">
              <li>Button with variants</li>
              <li>Card components</li>
              <li>Shared styles and theme</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
