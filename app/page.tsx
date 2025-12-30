import Link from "next/link";
export default function HomePage() {
  return (
    <>
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <span className="text-5xl font-bold">Hello World</span>
      </main>

      <Link href="/about">About </Link>
    </>
  );
}
