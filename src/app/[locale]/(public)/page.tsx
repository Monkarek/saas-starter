import { Link } from "@/src/lib/i18n/navigation";
import { Button } from "@/src/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-4 bg-background">
      <h1 className="text-4xl font-bold">Hello!</h1>
      <div className="flex gap-4">
        <Button asChild>
          <Link href="/login">Login</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/sign-up">Signup</Link>
        </Button>
      </div>
    </div>
  );
}
