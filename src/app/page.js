import Features from "../components/Features";
import Banner from "../components/Banner";
import HowItWorks from "../components/HowItWorks";
import CallToAction from "../components/CallToAction";
import SmartFeatures from "../components/SmartFeatures";
import Departments from "../components/Departments";
import Faq from "../components/Faq";
import Stats from "../components/Stats";

export default function Home() {
  return (
    <div className="">
      <Banner />
      <Stats />
      <Features />
      <HowItWorks />
      <SmartFeatures />
      <Departments />
      <Faq />
      <CallToAction />
    </div>
  );
}
