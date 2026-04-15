import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";

export default function RegisterPage() {
  return (
    <section className="w-full max-w-md rounded-lg border border-hover-bg bg-secondary-bg p-6">
      <h1 className="mb-2 text-xl font-semibold text-text-primary">Create account</h1>
      <p className="mb-6 text-sm text-text-secondary">Pro features and cloud sync are coming in Phase 3.</p>
      <form className="space-y-4">
        <label className="grid gap-2 text-sm">
          <span className="text-text-secondary">Display name</span>
          <Input />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-text-secondary">Email</span>
          <Input type="email" />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-text-secondary">Password</span>
          <Input type="password" />
        </label>
        <Button type="submit" className="w-full">
          Create account
        </Button>
      </form>
    </section>
  );
}
