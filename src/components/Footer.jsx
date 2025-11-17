const Footer = () => {
  return (
    <div>
      {/* FOOTER CONTACT */}
      <div className="bg-[#8b786a] py-14 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* CONTACT ITEM */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
            <img
              src="src\assets\location.png"
              alt=""
              className="w-10 h-10 opacity-80"
            />
            <p className="text-white font-medium leading-relaxed text-[15px]">
              1234 Bandra Street, La La Land 400210
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
            <img
              src="src\assets\phone.png"
              alt=""
              className="w-10 h-10 opacity-80"
            />
            <p className="text-white font-medium text-[15px]">+91 9869143542</p>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
            <img
              src="src\assets\email.png"
              alt=""
              className="w-10 h-10 opacity-80"
            />
            <p className="text-white font-medium text-[15px]">
              businessname@business.com
            </p>
          </div>
        </div>
      </div>

      {/* COPYRIGHT BAR */}
      <footer>
        <div className="bg-linear-to-r from-[#606266] to-[#525357] py-6 shadow-inner">
          <p className="text-center text-sm text-white tracking-wide">
            All © Rights reserved 2025 • Design by{" "}
            <span className="font-semibold">Aleem Pasha</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
