import React from "react";
import NavBar from "../Components/NavBar";
import  { useState ,useEffect } from "react";

export default function Home() {



const [hotels, setHotels] = useState([]);

  // ✅ Fetch hotels on component mount
 useEffect(() => {
  const fetchHotels = async () => {
    try {
      const response = await fetch("https://ggto-six.vercel.app/api/hotels");
      if (!response.ok) throw new Error("Failed to fetch hotels");
      const data = await response.json();

      console.log("✅ Hotels fetched from API:", data);
      setHotels(data);
    } catch (error) {
      console.error("❌ Error fetching hotels:", error);
    }
  };

  fetchHotels();
}, []);

useEffect(() => {
  console.log("🟢 Hotels updated in state:", hotels);
}, [hotels]);


  return (
    <>
      
      <div>
        {/* Hero Section */}
        <div className="relative">
          <img src="/img4.svg" alt="" className="w-full h-[600px] object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        
            <h1 className="font-bold text-5xl text-white drop-shadow-lg">
              Explore the beautiful Pakistan <br /> and enjoy its beauty
            </h1>
            <div className="relative mt-8">
              <input
          
             

                type="text"
                placeholder="Search"
                className="bg-white rounded-full pl-6 pr-10 py-2 w-80 text-gray-700 focus:ring-2 focus:ring-blue-500"
              />
              <img
                className="absolute right-3 top-2.5 w-5 h-5"
                src="/img5.svg"
                alt="Search Icon"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 pl-4 font-extrabold text-3xl">
          <p>
            Discover yuor new favourite place
          </p>
        </div>

        {/* Cards Section */}
        <div className="flex ml-5 mt-16">
          <div className="flex flex-wrap gap-8 justify-center">
            {/* Card 1 */}
            <div className="bg-neutral-200 shadow-lg rounded-2xl w-64 hover:scale-105 transition-transform">
              <img
                className="w-full h-40 object-cover rounded-t-2xl"
                src="/img6.svg"
                alt="Skardu"
              />
              <div className="p-4">

                {/* add hotel name jsut here with out map */}
                <h2 className="font-bold text-2xl">Skardu</h2>
                <p>4.6 (528)</p>
                <p className="text-gray-600">Tourist attraction</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-neutral-200 shadow-lg rounded-2xl w-64 hover:scale-105 transition-transform">
              <img
                className="w-full h-40 object-cover rounded-t-2xl"
                src="/img7.svg"
                alt="Naran"
              />
              <div className="p-4">
                <h2 className="font-bold text-2xl">Naran</h2>
                <p>4.6 (528)</p>
                <p className="text-gray-600">Tourist attraction</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-neutral-200 shadow-lg rounded-2xl w-64 hover:scale-105 transition-transform">
              <img
                className="w-full h-40 object-cover rounded-t-2xl"
                src="/img8.svg"
                alt="Babosar Top"
              />
              <div className="p-4">
                <h2 className="font-bold text-2xl">Babosar Top</h2>
                <p>4.6 (528)</p>
                <p className="text-gray-600">Tourist attraction</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-neutral-200 shadow-lg rounded-2xl w-64 hover:scale-105 transition-transform">
              <img
                className="w-full h-40 object-cover rounded-t-2xl"
                src="/img9.svg"
                alt="Hunza"
              />
              <div className="p-4">
                <h2 className="font-bold text-2xl">Hunza</h2>
                <p>4.6 (528)</p>
                <p className="text-gray-600">Tourist attraction</p>
              </div>
            </div>
          </div>

        </div>

        {/* 2nd  */}

         <div className="font-bold pl-4 mt-10 text-3xl">
          <h1>Your recent Search</h1>
        </div>

        <div className="border h-40 w-50 ml-5 mt-10 rounded-3xl">
          <img className="mt-5 hover:scale-115" src="/pick1.svg" alt="" />
          <h1 className="font-bold ml-2">Stays in Kumurat Valley Hotel</h1>
          <p className="ml-2">Stays in Kumurat Valley Hotel</p>
        </div>

        <div style={{backgroundImage:"url(/pick2.svg)"}} className="bg-cover h-150 w-400 rounded-2xl ml-15">
       

        <div className=" ml-20 mt-10 p-5 text-white">
          <h1 className="font-bold text-2xl">Last-minute Weekend deals </h1>
          <p>showing deals for  july 29-Aug 10</p>
        </div>

     

      <div className="flex justify-around">
        {/* card1st */}

        <div>
          <img className="ml-20 mt-20 h-30  hover:scale-105 " src="/pick4.svg" alt="" />
          <div className="text-white ml-21">
            <h1>Northern Areas</h1>
            <h2 className="font-bold text-2xl">Naran-Kagan</h2>
            <p className="font-bold mt-4">PKR 30000</p>
            <h2>3Night and 4 <br />Days</h2>
            <h3>includes taxes&fees</h3>
            <button className="border-2 h-10 w-20 bg-white text-blue-950 rounded-2xl font-bold  hover:scale-105 ">25% off</button>

          </div>
        </div>
{/* 2nd card */}

 <div>
          <img className="ml-20 mt-20 h-30  hover:scale-105  " src="/pick3.svg" alt="" />
          <div className="text-white ml-21">
            <h1>Northern Areas</h1>
            <h2 className="font-bold text-2xl">Shogran-kashmir</h2>
            <p className="font-bold mt-4">PKR 15000</p>
            <h2>3Night and 4 <br />Days</h2>
            <h3>includes taxes&fees</h3>
            <button className="border-2 h-10 w-20 bg-white text-blue-950 rounded-2xl font-bold  hover:scale-105 ">25% off</button>

          </div>
        </div>
{/* 3rd card */}

 <div>
          <img className="ml-20 mt-20 h-30 hover:scale-105  " src="/pick5.svg" alt="" />
          <div className="text-white ml-21">
            <h1>Northern Areas</h1>
            <h2 className="font-bold text-2xl">Naran-Kagan</h2>
            <p className="font-bold mt-4">PKR 15000</p>
            <h2>3Night and 4 <br />Days</h2>
            <h3>includes taxes&fees</h3>
            <button className="border-2 h-10 w-20 bg-white text-blue-950 rounded-2xl font-bold  hover:scale-105 ">25% off</button>

          </div>
        </div>
        {/* card 4th */}
         <div>
          <img className="ml-20 mt-20 h-30  hover:scale-105  " src="/pick4.svg" alt="" />
          <div className="text-white ml-21">
            <h1>Northern Areas</h1>
            <h2 className="font-bold text-2xl">Naran-Kagan</h2>
            <p className="font-bold mt-4">PKR 30000</p>
            <h2>3Night and 4 <br />Days</h2>
            <h3>includes taxes&fees</h3>
            <button className="border-2 h-10 w-20 bg-white text-blue-950 rounded-2xl font-bold  hover:scale-105  ">25% off</button>

          </div>
        </div>


      </div>

        </div>

        <div >

          <h1 className="ml-15 mt-5 font-bold text-3xl">Blog About <br />Travelling</h1>
          
             
        </div>

        {/* img */}

        <div className="flex ">
           <div className="bg-neutral-200 rounded-2xl  hover:scale-105 w-150 ml-15 mt-10 ">
              <img
                className=""
                src="/pick7.svg"
                alt="Island with"
              />
              <div className="p-4">
                <h2 className="font-bold text-2xl">Island with beautiful nature</h2>
                
                <p className="">Island beautiful nature</p>
              </div>
            </div>

            {/* 2nd section card */}

            <div >
          <div className="bg-neutral-200 rounded-2xl  hover:scale-105 w-150  ml-15 mt-10">
            <img src="/pick8.svg" alt="" />

            <div className="p-4">
              <h1 className="font-bold text-2xl">Forest Fire Australia</h1>
              <p>fire disaster australia</p>

            </div>
          </div>

          {/* 3rd card */}

          <div className="bg-neutral-200 rounded-2xl  hover:scale-105 w-150  ml-15 mt-10">
            <img src="/pick8.svg" alt="" />

            <div className="p-4">
              <h1 className="font-bold text-2xl">Forest Fire Australia</h1>
              <p>fire disaster australia</p>

            </div>
          </div>

            </div>


        </div>

        {/* 4th section */}

        <div style={{backgroundImage:"url(/pick9.svg)"}} className="bg-cover h-100 w-400 rounded-2xl ml-15 mt-20">
          
          <div className="p-20 h-50 w-90  rounded-2xl  ">
            <h1 className="font-bold   border bg-white  h-50 w-80 p-2 rounded-2xl">Stay closer to us and we <br />always with you</h1>
            <p className="-mt-40 p-4 ">Members always get our best deals on <br /> city breaks</p>
            <button className="p-2 ml-4 rounded-2xl text-white bg-blue-950 hover:scale-105 ">Unlock your deals</button>
          </div>
        </div>

        {/* last section */}
        <div className="flex flex-wrap justify-between items-start bg-gray-100 p-10 rounded-2xl shadow-md w-400 ml-15 mt-2">

  {/* Left Logo Section */}
  <div className="flex-shrink-0 mb-6 md:mb-0 ">
    <img className="w-50 h-auto hover:scale-105" src="/pick10.svg" alt="Logo" />
  </div>

  {/* About Us Section */}
  <div className="space-y-2 text-gray-700 hover:scale-105">
    <h1 className="font-bold text-lg text-gray-900">About Us</h1>
    <p className="hover:text-blue-600 cursor-pointer">Our Products</p>
    <p className="hover:text-blue-600 cursor-pointer">Blog Articles</p>
    <p className="hover:text-blue-600 cursor-pointer">Contact Us</p>
  </div>

  {/* FAQ Section */}
  <div className="space-y-2 text-gray-700 hover:scale-105">
    <h1 className="font-bold text-lg text-gray-900">FAQs</h1>
    <p className="hover:text-blue-600 cursor-pointer">Our Products</p>
    <p className="hover:text-blue-600 cursor-pointer">Blog Articles</p>
    <p className="hover:text-blue-600 cursor-pointer">Contact Us</p>
  </div>

  {/* Further Assistance Section */}
  <div className="space-y-2 text-gray-700 hover:scale-105">
    <h1 className="font-bold text-lg text-gray-900">Further Assistance</h1>
    <p className="hover:text-blue-600 cursor-pointer">Our Products</p>
    <p className="hover:text-blue-600 cursor-pointer">Blog Articles</p>
    <p className="hover:text-blue-600 cursor-pointer">Contact Us</p>
  </div>

</div>


        


       

        

         

        






      </div>
    </>
  );
}




      
   
