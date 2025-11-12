import DedicatedDevelopers from "@/components/DedicatedDevelopers";
import Footer from "@/components/Footer";
import HireDedicatedSoftDev from "@/components/HireDedicatedSoftDev";
import HireDevelopers from "@/components/HireDevelopers";
import HireSoftwareDeveloper from "@/components/HireSoftwareDeveloper";
import HiringProcess from "@/components/HiringProcess";
import Navbar from "@/components/Navbar";
import OurClients from "@/components/OurClients";
import OurDiverseTech from "@/components/OurDiverseTech";
import TopCompanies from "@/components/TopCompanies";

export default function Home() {
  return (
    <div>
      <main>
        <div>
          <Navbar />
          <DedicatedDevelopers />
          <HireDevelopers />
          <OurDiverseTech />
          <HireSoftwareDeveloper />
          <TopCompanies />
          <HiringProcess />
          <HireDedicatedSoftDev />
          <OurClients />
          <Footer />
        </div>
      </main>
    </div>
  );
}
