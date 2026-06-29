import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-3">
      <div className="text-4xl font-bold">404</div>
      <p className="text-muted-foreground">This asset or page could not be found.</p>
      <Link href="/" className="text-sm font-medium text-primary hover:underline">
        Back to dashboard
      </Link>
    </div>
  );
}
