import Chef from "./Chef";
import Customers from "./Customers";
import Hero from "./Hero";
import OurMenu from "./OurMenu";
import ReserveBlock from "./ReserveBlock";
import Time from "./time/index";
import WelcomeSection from "./WelcomeSection";

export default function Home() {
  return (
    <>
      <div className="relative pt-[25px] lg:pt-[0] overflow-hidden">
        <div className="container ">
          <div className="lg:pb-[40px]">
            <Hero />
          </div>
        </div>
        <WelcomeSection />
        <OurMenu />
        <ReserveBlock /><Chef />
        <Customers />
        <Time />

      </div>
    </>
  );
}
