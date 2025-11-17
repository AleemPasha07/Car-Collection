import { Image } from "react-bootstrap";
import sideCar from "../assets/sideCar.jpg";
import offer from "../assets/offer.jpg";
// import car7 from "../assets/car7.jpg";
import car1 from "../assets/car1.jpg";
import car2 from "../assets/car2.jpg";
import car3 from "../assets/car3.jpg";
import car4 from "../assets/car4.jpg";
import car5 from "../assets/car5.jpg";
import car6 from "../assets/car6.jpg";
import Crausol from "./Crausol";

const Hero = () => {
  return (
    <div className="overflow-x-hidden">
      {/* HERO BANNER */}
      <section className="hero w-full">
        {/* <div className="flex justify-center w-full">
          <Image src={car7} className="w-full object-cover" />
        </div> */}
        <div className="">
        <Crausol />
        </div>
      </section>

      {/* WELCOME SECTION */}
      <div className="flex flex-col items-center mt-6 px-4 py-14 sm:py-4 text-center">
        <h1 className="text-[#4c4d51] text-3xl sm:text-4xl">
          Welcome To Our Website
        </h1>

        <p className="my-8 text-[#4c4d51] max-w-3xl">
          At SilverCabs, we provide a diverse fleet of cars for rental...
        </p>

        <a className="font-semibold text-white py-3 px-6 bg-[#8b786a] hover:bg-[#4c4d51]">
          LEARN MORE
        </a>
      </div>

      {/* WHAT WE DO */}
      <section className="service flex flex-col lg:flex-row bg-[#8b786a] mt-10">
        <div className="flex-1">
          <Image src={sideCar} className="w-full object-cover" />
        </div>

        <div className="flex-1 p-6 lg:p-14">
          <h1 className="text-3xl lg:text-4xl">What We Do?</h1>
          <p className="border-t border-black my-4"></p>

          <p className="text-sm sm:text-base">
            What we basically do is we help the customers to buy...
          </p>

          <p className="mt-4 text-sm sm:text-base">
            We're different because we provide the best experience...
          </p>
        </div>
      </section>

      {/* BEST OFFERS */}
      <div className="py-12 px-4">
        <h2 className="text-3xl sm:text-4xl text-center mb-10">
          GET OUR <b>BEST OFFERS</b>
        </h2>

        <div className="flex flex-col lg:flex-row justify-center items-center gap-10">
          {/* LEFT COLUMN */}
          <div className="flex-1 space-y-10">
            <OfferCard title="Featured Luxury Cars" />
            <OfferCard title="Insurance Included" />
            <OfferCard title="Available 12,640 Cars" />
          </div>

          {/* CENTER IMAGE */}
          <div className="flex justify-center">
            <Image
              src={offer}
              className="w-64 sm:w-80 lg:w-[350px] object-contain"
            />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex-1 space-y-10">
            <OfferCard title="Any Location Rent" />
            <OfferCard title="Cleaning Included" />
            <OfferCard title="Online 24/7 Support" />
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <div className="bg-[#8b786a] py-14 text-center">
        <h1 className="text-xl font-bold">ABOUT US</h1>
        <i className="text-sm">Qutrum id, congue, and nibh</i>

        <p className="mx-auto max-w-3xl text-start mt-6 px-4">
          SilverCabs offers you cars for rental as well as for buying. Cars can
          be bought from our website. We have ties with almost all the car
          companies in the world. Some of the honourable mentions are Mercedes,
          BMW, Nissan, Audi, Bently, Aston Martin and many more.SilverCabs
          offers you cars for rental as well as for buying. Cars can be bought
          from our website. We have ties with almost all the car companies in
          the world.
        </p>

        <a className="mt-4 inline-block text-white py-3 px-6 bg-[#4c4d51] hover:bg-[#37383d]">
          LEARN MORE
        </a>
      </div>

      {/* MEET OUR FLEET */}
      <div className="my-16 text-center">
        <h1 className="text-2xl sm:text-3xl mx-auto w-fit border-b border-black pb-2">
          MEET OUR FLEET
        </h1>
      </div>

      {/* CARS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        <CarCard title="Audi S5 2017" img={car1} />
        <CarCard title="Audi S5 2017" img={car2} />
        <CarCard title="Audi S5 2017" img={car3} />
        <CarCard title="Audi S5 2017" img={car4} />
        <CarCard title="Audi S5 2017" img={car5} />
        <CarCard title="Audi S5 2017" img={car6} />
      </div>

      
    </div>
  );
};

export default Hero;

// ---- SMALL REUSABLE COMPONENTS ----

const OfferCard = ({ title }) => (
  <div>
    <h6 className="font-semibold text-lg">{title}</h6>
    <p className="text-sm leading-relaxed text-gray-700">
      Type-coupe | Top Speed-155 mph 333-hp supercharged V6
      <br />
      Type-coupe | Top Speed-155 mph 333-hp supercharged V6
      <br />
      Type-coupe | Top Speed-155 mph 333-hp supercharged V6
      <br />
      Type-coupe | Top Speed-155 mph 333-hp supercharged V6
      <br />
    </p>
  </div>
);

const CarCard = ({ title, img }) => (
  <div className="flex flex-col items-center">
    <h3 className="text-gray-500">{title}</h3>
    <Image src={img} className="hover:scale-110 transition duration-300" />
    <p className="text-center mt-2">
      Type-coupe | 155 mph
      <br />
      333-hp V6 Engine
    </p>
    <a className="mt-2 inline-block text-white rounded-2xl py-3 px-6 bg-[#4c4d51] hover:bg-[#37383d] mb-6">
      BOOK NOW
    </a>
  </div>
);

// const ContactItem = ({ img, text }) => (
//   <div className="text-center">
//     <Image src={`/src/assets/${img}`} className="w-14 h-14 mx-auto" />
//     <p className="mt-3 text-[#4c4d51] text-sm font-semibold">{text}</p>
//   </div>
// );
