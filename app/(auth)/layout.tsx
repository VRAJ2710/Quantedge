export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-deep-navy p-6">
      <div className="w-full max-w-md rounded-lg border border-hover-bg bg-card-bg p-6">
        {children}
      </div>
    </div>
  );
}
