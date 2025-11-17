import { Image } from "react-bootstrap";
import work1 from "../assets/work1.jpg";
import work2 from "../assets/work2.jpg";

const Service = () => {
  return (
    <div>
      <section className="service flex flex-col flex-wrap items-center lg:flex-row bg-[#8b786a] py-8">
        <div className="flex-1">
          <Image src={work1} className="w-full object-cover" />
        </div>

        <div className="flex-1 p-6 lg:p-14">
          <h1 className="text-3xl lg:text-4xl">Car Servicing</h1>
          <p className="border-t border-black sm:text-base my-4">
            What we basically do is ,we help the customers to buy they desire.
            You've come across a cars that you've been wanting to buy for a
            while but always face some kind of complications? Too much
            transportaion charge? Dealer is asking for too much commission? Too
            much paper work? We've got this covered for you.
          </p>
          <h1 className="text-3xl lg:text-4xl">Paint Jobs</h1>
          <p className="border-t border-black sm:text-base my-4">
            We're different because we provide the best experience which other
            car sites fail to provide, We have our branches all over the world.
            And we provide free Servicing for next 5 years after buying the car
            from Silvercabs*.
          </p>
        </div>
      </section>

      <section className="service flex flex-col lg:flex-row items-center bg-[#8b786a] py-6">
        <div className="flex-1">
          <Image src={work2} className="w-full object-cover" />
        </div>

        <div className="flex-1 p-6 lg:p-14">
          <h1 className="text-3xl lg:text-4xl">Engine Repair</h1>
          <p className="border-t border-black sm:text-base my-4">
            What we basically do is ,we help the customers to buy they desire.
            You've come across a cars that you've been wanting to buy for a
            while but always face some kind of complications? Too much
            transportaion charge? Dealer is asking for too much commission? Too
            much paper work? We've got this covered for you.
          </p>
          <h1 className="text-3xl lg:text-4xl">Modifications of Car</h1>
          <p className="border-t border-black sm:text-base my-4">
            We're different because we provide the best experience which other
            car sites fail to provide, We have our branches all over the world.
            And we provide free Servicing for next 5 years after buying the car
            from Silvercabs*.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Service;
