import React from "react";

export default function Garage() {
  return (
    <div className="bg-gray-200 min-h-screen relative">
      {/* Hero Section */}
      <div className="relative flex flex-col items-center h-[900px] md:mx-[150px] bg-black rounded-[80px]">
        
        {/* Header */}
        <div className="bg-blue-950 h-[80px] w-full md:w-[1400px] flex flex-row justify-center items-center rounded-t-[80px]">
          <img 
            src="https://themehealer.com/php-template/crank-php/assets/images/resources/logo-1.png" 
            alt="Logo"
          />

          {/* Navbar Links */}
          <div className="hidden md:block font-bold text-red-800 ml-[40px] text-lg">Home</div>
          <div className="hidden md:block font-bold text-white ml-[40px] text-lg">About Us</div>
          <div className="hidden md:block font-bold text-white ml-[40px] text-lg">Pages</div>
          <div className="hidden md:block font-bold text-white ml-[40px] text-lg">Services</div>
          <div className="hidden md:block font-bold text-white ml-[40px] text-lg">Shop</div>
          <div className="hidden md:block font-bold text-white ml-[40px] text-lg">Blog</div>
          <div className="hidden md:block font-bold text-white ml-[40px] text-lg">Contact</div>

          {/* Button */}
          <div className="hidden md:block rounded-full bg-gray-500 w-[150px] h-[50px] text-center text-white text-lg font-bold ml-[40px] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
            Contact
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex flex-col md:flex-row h-[60%] w-full justify-around items-center">
          {/* Left Text */}
          <div className="flex flex-col w-[50%]">
            <div className="text-white font-bold text-5xl md:text-7xl">
              Where Quality Is A <br />
              Service Meets The <br />
              <span className="text-red-500">Open Road</span>
            </div>

            <div className="text-white text-lg mt-[50px] font-bold">
              Car service is essential for maintaining the performance and{" "}
              <br />
              longevity of your vehicle. From oil changes, car service
            </div>

            {/* GET STARTED Button */}
            <div className="mt-[50px]">
              <div className="text-white w-[180px] h-[60px] font-bold border border-red-500 text-center rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                GET STARTED
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div>
            <img
              src="https://t3.ftcdn.net/jpg/06/41/73/20/360_F_641732036_if4Eq4gHSoPiDmmxIcim0FDPkjWGYlOq.jpg"
              alt="Car"
              height={400}
              width={400}
              className="hidden md:block rounded-[50px]"
            />
          </div>
        </div>

        {/* Statistics Overlay Card */}
        <div className="bg-white w-full md:w-[1000px] py-[50px] md:h-[200px] absolute bottom-[-40px] rounded-md shadow-white shadow-md border border-black flex flex-col md:flex-row items-center justify-evenly space-x-2.5">
          <div className="font-extrabold text-7xl md:text-4xl text-black">600+<br />Team Members</div>
          <div className="font-extrabold text-7xl md:text-4xl text-black">2K+<br />Service Completed</div>
          <div className="font-extrabold text-7xl md:text-4xl text-black">53+<br />Awards Won</div>
          <div className="font-extrabold text-7xl md:text-4xl text-black">3K+<br />Client Reviews</div>
        </div>
      </div>

      {/* Services Section */}
      <div className="flex flex-col items-center md:h-[600px] bg-white md:mx-[100px] md:my-[200px] rounded-[50px] shadow-2xl border-2 border-black dark:bg-black dark:border-white dark:text-white">
        <div className="text-red-800 font-bold text-lg my-5">SERVICES</div>
        
        {/* Tag Line */}
        <div className="font-bold text-2xl text-center my-5">
          Your Trusted Car Provider <br />
          Keeping Your Vehicle
        </div>

        {/* Service Cards */}
        <div className="flex flex-col md:flex-row justify-center items-center md:space-x-10 space-y-5 md:space-y-0 mt-10">
          {/* Card 1 */}
          <div className="border border-black rounded-2xl p-8 w-[300px] text-center hover:scale-105 transition-transform shadow-lg">
            <h3 className="font-bold text-xl mb-3">Transformation Advising</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Car service is essential for maintaining the performance and longevity
              of your vehicle. From oil changes Car service
            </p>
          </div>

          {/* Card 2 */}
          <div className="border border-black rounded-2xl p-8 w-[300px] text-center hover:scale-105 transition-transform shadow-lg">
            <h3 className="font-bold text-xl mb-3">Elite Auto Services</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Car service is essential for maintaining the performance and longevity
              of your vehicle. From oil changes Car service
            </p>
          </div>

          {/* Card 3 */}
          <div className="border border-black rounded-2xl p-8 w-[300px] text-center hover:scale-105 transition-transform shadow-lg">
            <h3 className="font-bold text-xl mb-3">Easy Drive Maintenance</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Car service is essential for maintaining the performance and longevity
              of your vehicle. From oil changes Car service
            </p>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-gray-100 md:mx-[100px] mb-[150px] p-10 rounded-[40px] shadow-lg">
        {/* Left Text Content */}
        <div className="md:w-1/2 text-left space-y-5">
          <div className="text-red-600 font-semibold text-lg">ABOUT US</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-black">
            Fast and Reliable Car Care <br /> Your Car Our Priority
          </h2>
          <p className="text-gray-700 text-lg">
            Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes
          </p>

          <ul className="list-disc list-inside text-black font-semibold space-y-2">
            <li>Fast and Reliable Car Care Your Car Our Priority</li>
            <li>Free with Our Services Care for Your Car</li>
            <li>Top-notch Care for Your Vehicle Your Vehicle</li>
            <li>Expert Service for Your Vehicle Drive Stress</li>
            <li>Your Trusted Car Service Provider Keeping</li>
          </ul>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
          <img
            src="https://img.freepik.com/free-photo/car-mechanic-working-garage_1303-27252.jpg?t=st=1739880000~exp=1739883600~hmac=8e3c6e2b3f5e8b69c5a99f6f93b5b8f5f6d2ef931a7abf35ebfa1f91cf10f896&w=1060"
            alt="Mechanic working on car"
            className="rounded-[30px] w-[450px] h-auto object-cover shadow-md"
          />
        </div>
      </div>
    </div>
  );
}
