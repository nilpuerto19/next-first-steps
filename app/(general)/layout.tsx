import Navbar from "@/app/components/navbar/Navbar";
export default function GeneralLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Navbar />
      <main className='flex flex-col items-center p-24'>
        <span className="text-1xl font">Hola mundo</span>
        {children}
      </main>

    </div>
  );
}