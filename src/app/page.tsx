import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <main className="text-center">
        <Image
          src="/lion.jpg"
          alt="Lion"
          width={300}
          height={200}
          priority
          className="mx-auto mb-8 rounded-lg"
        />
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Our Website</h1>
        <p className="text-lg text-gray-600 mb-8"></p>
        <div className="flex gap-4 justify-center">
          <a
            href="/about"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            About Us
          </a>
          <a
            href="/contact"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Contact Us
          </a>
        </div>
      </main>
    </div>
  );
};

export default Home;
