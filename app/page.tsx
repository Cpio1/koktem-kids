import { clubs } from "@/data/clubs";
import { documentsUrl } from "@/data/site";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Clubs } from "@/components/sections/Clubs";
import { Contacts } from "@/components/sections/Contacts";
import { Documents } from "@/components/sections/Documents";
import { Food } from "@/components/sections/Food";
import { Gallery } from "@/components/sections/Gallery";
import { Groups } from "@/components/sections/Groups";
import { Hero } from "@/components/sections/Hero";
import { Parents } from "@/components/sections/Parents";
import { CallProvider } from "@/components/ui/CallDialog";

export default function Page() {
  return (
    <CallProvider>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Groups />
        <Food />
        <Parents />
        {clubs.length > 0 && <Clubs />}
        <Gallery />
        {documentsUrl && <Documents />}
        <Contacts />
      </main>
      <Footer />
    </CallProvider>
  );
}
