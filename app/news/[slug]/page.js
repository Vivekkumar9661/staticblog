"use client";

import React from "react";
import Image from "next/image";
import sony from "@/app/assect/image/leftads.jpeg";

// ✅ All posts data
const allPosts = [
  {
    slug: "post-1",
    title: "Breaking News 1",
    titletwo: "News Highlights",
    titlethree: "Understanding Volcanoes",
    time: "16 Oct 2025 | 10:30 PM",
    description:
      "Several international flights from Indonesia resort island Bali were cancelled after Mount Lewotobi Laki-Laki volcano erupted on Thursday. What are volcanoes and their types? Can scientists predict volcanic eruptions? Here what you need to know. Also, go Beyond the Nugget to learn about some of the famous volcanoes.Volcanoes are natural openings in the Earth crust that release molten rock (lava), gases, and ash from beneath the surface. They form mainly at tectonic plate boundaries where the Earth crust shifts. Depending on their shape and eruption style, volcanoes are classified as shield, composite, or cinder cone. While eruptions can be destructive, they also create fertile soil and new landforms, showcasing nature powerful and creative force.",
    image: "/images/volcanoes.jpg",
    imagetwo: "/images/zoho.webp",
  },
  {
    slug: "post-2",
    title: "Breaking News 2",
    titletwo: "Law Student",
    titlethree: "Most Useful Websites for Law Students (2025 Edition)",
    time: "16 Oct 2025 | 9:00 PM",
    description:
      "In today digital era, law students have access to a wide range of online platforms that simplify legal research and case study preparation. Websites like Manupatra, LiveLaw, and Bar & Bench provide real-time legal updates and expert opinions. Indian Kanoon offers free access to court decisions and statutes. Platforms like Coursera and edX offer global law courses. These tools help students improve research, writing, and stay updated with legal developments — essential for every aspiring lawyer in 2025.In 2025, law students can enhance their studies through a variety of online resources. Manupatra, LiveLaw, and Bar & Bench provide up-to-date case laws, judgments, and expert legal opinions. Indian Kanoon remains a free and reliable source for court decisions and legal statutes. For deeper learning, platforms like Coursera, edX, and Udemy offer international law courses from top universities. Additionally, tools such as Grammarly and Zotero help with writing and citation accuracy. By using these digital platforms effectively, students can strengthen research skills, stay informed on current legal issues, and prepare for successful law careers.",
    image: "/images/lawstudent.jpeg",
    imagetwo: "/images/ai.jpeg",
  },
  {
    slug: "post-3",
    title: "World Spine Day 2025",
    titletwo: "Health & Wellness",
    titlethree: "Movement as Medicine",
    time: "25 Oct 2025 | 6:00 AM",
    description:
      "World Spine Day 2025 focuses on the theme “Movement as Medicine”, encouraging people to stay active and care for their spine health. Back pain is one of the most common health issues globally, caused by poor posture, lack of exercise, or long hours of sitting. The day reminds us to move, stretch, and maintain posture daily. Experts urge walking, exercising, and ergonomic workspaces to prevent pain. Investing in spine care today ensures a healthier, active future. World Spine Day 2025 focuses on the theme “Movement as Medicine”, inspiring people to stay active and care for their spinal health. Back pain is one of the most common global health problems, often caused by poor posture, long sitting hours, and lack of physical activity. This year’s campaign encourages everyone to integrate simple exercises, stretching, and proper ergonomics into daily routines. Health experts emphasize that even small movements — like walking, standing breaks, or light workouts — can prevent chronic pain and improve flexibility. By promoting awareness about spinal well-being, World Spine Day reminds us that regular movement not only strengthens the spine but also enhances overall health, energy, and quality of life.",
    image: "/images/healthtwo.jpg",
    imagetwo: "/images/eightpm.jpg",
  },
];

export default function DetailPage({ params }) {
  // ✅ unwrap params Promise for Next.js 15
  const unwrappedParams = React.use(params);
  const { slug } = unwrappedParams;

  const data = allPosts.find((post) => post.slug === slug);

  if (!data) {
    return (
      <h1 className="text-center text-2xl mt-10 text-red-500">
        ❌ Sorry, the post you are looking for does not exist.
      </h1>
    );
  }

  return (
    <div className="bg-white min-h-screen flex flex-col">
      {/* 🎬 Hero Section */}
      <div className="relative m-4 rounded-md overflow-hidden shadow-lg">
        <Image
          src={data.image}
          alt={data.title}
          width={400} // ✅ Required width
          height={600} // ✅ Required height
          className="w-full h-[280px] md:h-[350px] "
          priority
        />

        {/* Floating Buttons */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button className="p-1.5 rounded-full border border-blue-400 text-blue-500 bg-white text-sm shadow hover:bg-blue-100">
            ℹ️
          </button>
          <button className="p-1.5 rounded-full border border-red-400 text-red-500 bg-white text-sm shadow hover:bg-red-100">
            ❌
          </button>
        </div>
      </div>

      {/* 📰 Main Content */}
      <div className="flex flex-col lg:flex-row justify-center max-w-7xl mx-auto mt-6 px-4 gap-4 flex-1">
        {/* 📢 Left Ad */}
        <div className="hidden lg:flex flex-col items-center space-y-4 lg:sticky lg:top-4 h-fit">
          <Image
            src={sony}
            alt="Left Ad"
            className="w-40 sm:w-52 h-auto object-cover rounded-md shadow-md"
            width={200}
            height={400}
          />
        </div>

        {/* 📝 Article Section */}
        <div className="flex-1 max-w-3xl pr-2">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-500 mb-3 space-x-1">
            <span className="text-red-600 font-semibold">News</span> /{" "}
            <span>{data.titletwo}</span> /{" "}
            <span className="text-gray-500">{data.titlethree}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl font-extrabold leading-snug text-gray-900 mb-4">
            {data.titlethree}
          </h1>

          {/* Date */}
          <p className="text-xs text-gray-500 mb-3">{data.time}</p>

          {/* Description */}
          <p className="text-lg text-gray-700 leading-relaxed">
            {data.description}
          </p>

          {/* Image Two */}
          <div className="relative mt-6 flex justify-center">
            <Image
              src={data.imagetwo}
              alt="Secondary Visual"
              width={600} // medium width
              height={250} // 🔽 reduced height
              className="rounded-lg shadow-lg object-cover w-[90%] sm:w-[70%] md:w-[55%] h-[200px] md:h-[250px]"
            />

            {/* Floating Buttons */}
            <div className="absolute top-2 right-[18%] sm:right-[20%] md:right-[22%] flex gap-2">
              <span className="p-1 rounded-full border border-blue-400 text-blue-500 bg-white text-sm shadow-sm">
                ℹ️
              </span>
              <span className="p-1 rounded-full border border-blue-400 text-blue-500 bg-white text-sm shadow-sm">
                ❌
              </span>
            </div>
          </div>
        </div>

        {/* 📢 Right Ad */}
        <div className="hidden lg:flex flex-col items-center space-y-4 lg:sticky lg:top-4 h-fit">
          <Image
            src={sony}
            alt="Right Ad"
            className="w-40 sm:w-52 h-auto object-cover rounded-md shadow-md"
            width={200}
            height={400}
          />
        </div>
      </div>

      {/* ⚡ Footer */}
      <footer className="mt-10 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 🏷 Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              The News Edit
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Dive into insightful stories — from breaking news to inspiring
              features, we bring the world to your screen.
            </p>
          </div>

          {/* 🔗 Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white transition">📰 Headlines</li>
              <li className="hover:text-white transition">⚖️ Law</li>
              <li className="hover:text-white transition">🌋 Science</li>
              <li className="hover:text-white transition">💪 Health</li>
            </ul>
          </div>

          {/* 📩 Subscribe */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Subscribe to Newsletter
            </h3>
            <p className="text-sm text-gray-400 mb-3">
              Get daily updates and top stories delivered to your inbox.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="p-2 rounded-l-md bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none flex-1"
              />
              <button className="px-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-r-md">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* 📌 Bottom Footer */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
          © 2025 The News Edit. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
