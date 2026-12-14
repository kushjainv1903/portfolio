import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Stack } from "@/components/sections/stack";
import { Projects } from "@/components/sections/projects";
import { Booking } from "@/components/sections/booking";
import { Footer } from "@/components/sections/footer";
import { Dashboard } from "@/components/sections/dashboard";
import { snapshot } from "@/lib/snapshot";
export default function Home() {
  const data = snapshot();
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Projects data={data} />
        <Stack />
        <Dashboard data={data} />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
