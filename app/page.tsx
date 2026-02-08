import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";

export default function Home() {
  return (
    <main className="bg-rsi-black min-h-screen selection:bg-rsi-coral selection:text-white">
      <Hero />
      <Services /> 
      {/* We will add Industries next */}
    </main>
  );
}