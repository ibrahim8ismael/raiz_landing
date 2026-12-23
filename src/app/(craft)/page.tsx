import Hero from "@/sections/hero/App.jsx";
import "@/sections/hero/style.css";
import CraftUseCases from "@/sections/craft-use-cases/App.jsx";
import "@/sections/craft-use-cases/style.css";
import HowPeopleUseCraft from "@/sections/how-people-use-craft/App.jsx";
import "@/sections/how-people-use-craft/style.css";
import WriteFromThoughtToFinal from "@/sections/write-from-thought-to-final/App.jsx";
import "@/sections/write-from-thought-to-final/style.css";
import TomTestimonial from "@/sections/tom-testimonial/App.jsx";
import "@/sections/tom-testimonial/style.css";
import ImagineConnectedTools from "@/sections/imagine-connected-tools/App.jsx";
import "@/sections/imagine-connected-tools/style.css";
import Awards from "@/sections/awards/App.jsx";
import "@/sections/awards/style.css";
import AmitySenseiTestimonial from "@/sections/amity-sensei-testimonial/App.jsx";
import "@/sections/amity-sensei-testimonial/style.css";
import PlanEverydayPlanning from "@/sections/plan-everyday-planning/App.jsx";
import "@/sections/plan-everyday-planning/style.css";
import OrganizeAdaptableStructure from "@/sections/organize-adaptable-structure/App.jsx";
import "@/sections/organize-adaptable-structure/style.css";
import DeannaTestimonial from "@/sections/deanna-testimonial/App.jsx";
import "@/sections/deanna-testimonial/style.css";
import Customization from "@/sections/customization/App.jsx";
import "@/sections/customization/style.css";
import LeoTestimonial from "@/sections/leo-testimonial/App.jsx";
import "@/sections/leo-testimonial/style.css";
import StayInTheLoop from "@/sections/stay-in-the-loop/App.jsx";
import "@/sections/stay-in-the-loop/style.css";
import Pricing from "@/sections/pricing/App.jsx";
import "@/sections/pricing/style.css";
import GetStarted from "@/sections/get-started/App.jsx";
import "@/sections/get-started/style.css";
import Footer from "@/sections/footer/App.jsx";
import "@/sections/footer/style.css";

export default function Home() {
  return (
    <>
      <div className="hero-root">
        <Hero />
      </div>
      <div className="craft-use-cases-root">
        <CraftUseCases />
      </div>
      <div className="how-people-use-craft-root">
        <HowPeopleUseCraft />
      </div>
      <div className="write-from-thought-to-final-root">
        <WriteFromThoughtToFinal />
      </div>
      <div className="tom-testimonial-root">
        <TomTestimonial />
      </div>
      <div className="imagine-connected-tools-root">
        <ImagineConnectedTools />
      </div>
      <div className="awards-root">
        <Awards />
      </div>
      <div className="amity-sensei-testimonial-root">
        <AmitySenseiTestimonial />
      </div>
      <div className="plan-everyday-planning-root">
        <PlanEverydayPlanning />
      </div>
      <div className="organize-adaptable-structure-root">
        <OrganizeAdaptableStructure />
      </div>
      <div className="deanna-testimonial-root">
        <DeannaTestimonial />
      </div>
      <div className="customization-root">
        <Customization />
      </div>
      <div className="leo-testimonial-root">
        <LeoTestimonial />
      </div>
      <div className="stay-in-the-loop-root">
        <StayInTheLoop />
      </div>
      <div className="pricing-root">
        <Pricing />
      </div>
      <div className="get-started-root">
        <GetStarted />
      </div>
      <div className="footer-root">
        <Footer />
      </div>
    </>
  );
}
