import { DashboardHeader } from "@/components/dashboard/header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <DashboardHeader />
      </div>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 sm:px-6 lg:px-8">
        {children}
      </main>
    </>
  );
}
