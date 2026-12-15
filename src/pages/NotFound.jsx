import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-brand-light px-6 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
        <Wrench className="h-9 w-9" />
      </span>
      <h1 className="mt-6 text-5xl font-extrabold text-brand-navy">404</h1>
      <p className="mt-2 text-lg font-semibold text-brand-navy">Page Not Found</p>
      <p className="mt-2 max-w-sm text-sm text-brand-muted">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-8">
        <Button to="/" variant="secondary">
          Back to Home
        </Button>
      </div>
    </section>
  );
}
