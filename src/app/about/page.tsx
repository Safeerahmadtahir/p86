import Image from "next/image";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <main className="text-center max-w-2xl">
        <Image
          src="/meri.jpg"
          alt="Meri"
          width={300}
          height={200}
          className="mx-auto mb-8 rounded-lg"
        />
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
        <p className="text-lg text-gray-600 mb-8">
          We are a team dedicated to building amazing web applications using the latest technologies.
          Our mission is to create user-friendly and efficient solutions.
        </p>
        <a
          href="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Back to Home
        </a>
      </main>
    </div>
  );
};

export default About;