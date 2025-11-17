// import { Image } from "react-bootstrap";
// import aboutImg from "../assets/car1.jpg";

const AboutUs = () => {
  return (
    <div className="bg-[#8b786a] py-16">
      <section className="flex flex-col lg:flex-row items-center justify-center gap-8 px-6 lg:px-20">
        {/* IMAGE */}
        {/* <div className="flex-1">
          <Image src={aboutImg} className="w-full object-cover rounded-lg shadow-lg" />
        </div> */}

        {/* TEXT */}
        <div className="flex-1 text-white">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">About Silvercabs</h1>
          <p className="border-t border-white mt-4 pt-4 text-base sm:text-lg leading-relaxed">
            At Silvercabs, we are passionate about providing the best car buying and servicing experience.
            Our mission is to simplify the car ownership journey, making it smooth, transparent, and enjoyable.
            From servicing and engine repairs to custom paint jobs, we ensure your vehicle gets the care it deserves.
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed">
            With branches worldwide, a team of skilled professionals, and a commitment to excellence, 
            Silvercabs is your trusted partner for all things automotive. Join us and experience 
            a world of hassle-free car solutions designed just for you.
          </p>
        </div>
      </section>

      {/* OPTIONAL SECOND SECTION FOR STATS OR FEATURES */}
      <section className="flex flex-col lg:flex-row justify-around text-center text-white mt-16 px-6 lg:px-20 gap-8">
        <div>
          <h2 className="text-3xl font-bold">100+</h2>
          <p>Cars Serviced Daily</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">50+</h2>
          <p>Branches Worldwide</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">5 Years</h2>
          <p>Free Servicing Guarantee</p>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
