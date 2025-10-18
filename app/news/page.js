"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const posts = [
  {
    slug: "post-1",
    title: "Breaking News 1",
    titletwo: "VOLCANO ERUPTION NEWS",
    time: "March 25, 2025 · 6:19 PM",
    description:
      "Several international flights from Indonesia resort island Bali were cancelled after Mount Lewotobi Laki-Laki volcano erupted on Thursday. What are volcanoes and their types? Can scientists predict volcanic eruptions? Here what you need to know.",
    image: "/images/volcanoes.jpg",
    imagetwo: "/images/face.jpeg",
  },
  {
    slug: "post-2",
    title: "Breaking News 2",
    titletwo: "Most Useful Websites for Law Students",
    time: "8 October 2025 • 7:59 AM",
    description:
      "Technology has revolutionized legal education — from remote accessibility to affordable knowledge resources. Students can now explore vast opportunities from their devices, making law study dynamic and inclusive.",
    image: "/images/lawstudent.jpeg",
    imagetwo: "/images/sport.png",
  },
  {
    slug: "post-3",
    title: "World Spine Day 2025",
    titletwo:
      "Movement as medicine: investing in your spine to guard against future pain",
    time: "March 25, 2025 · 6:19 PM",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi vulputate egestas sem, eu cursus ligula ullamcorper non.",
    image: "/images/healthtwo.jpg",
    imagetwo: "/images/india.webp",
  },
];

export default function NewsListPage() {
  const router = useRouter();

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-12">
      <h1 className="text-4xl font-extrabold mb-8 border-b-4 border-blue-600 pb-3 text-center text-gray-800">
        📰 Latest News
      </h1>

      {posts.map((data) => (
        <div
          key={data.slug}
          className="border-0 md:border-2 my-6 px-4 py-6 mx-3 bg-white shadow-md rounded-md"
        >
          {/* Title Section */}
          <div className="text-center">
            <h1 className="text-4xl font-bold border-b-4 border-red-600 pb-1 mb-2">
              {data.title}
            </h1>
            <h2 className="text-xl font-semibold border-b-2 border-dotted pb-1">
              {data.titletwo}
            </h2>
          </div>

          {/* Content Section */}
          <div className="flex flex-col lg:flex-row mt-8 gap-6">
            {/* Left: Text + Main Image */}
            <div className="flex flex-col lg:flex-row gap-6 w-full lg:w-3/4">
              <div className="lg:w-1/2">
                <p className="text-2xl font-bold leading-tight hover:text-blue-500 cursor-pointer">
                  {data.title}
                </p>
                <p className="py-4 text-justify text-gray-700 text-sm leading-relaxed">
                  {data.time}
                </p>
                <p className="py-4 text-justify text-gray-700 text-sm leading-relaxed">
                  {data.description}
                </p>

                {/* ✅ Read More Button */}
                <button
                  onClick={() => router.push(`/news/${data.slug}`)}
                  className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition cursor-pointer"
                >
                  Read More
                </button>
              </div>

              {/* Main Image clickable */}
              <div
                onClick={() => router.push(`/news/${data.slug}`)}
                className="lg:w-1/2 cursor-pointer hover:opacity-90 transition"
              >
                <Image
                  src={data.image}
                  alt={data.title}
                  width={400}
                  height={250}
                  className="rounded-md shadow-sm w-full"
                />
              </div>
            </div>

            {/* Right: Secondary Image + Buttons */}
            <div className="relative w-full lg:w-1/4">
              <Image
                src={data.imagetwo}
                alt="Secondary Visual"
                width={400}
                height={250}
                className="w-full h-full object-cover rounded-md"
              />
              <div className="absolute top-2 right-2 flex gap-2">
                <span className="p-1 rounded-full border border-blue-400 text-blue-500 bg-white text-sm shadow-sm cursor-pointer">
                  ℹ️
                </span>
                <span className="p-1 rounded-full border border-blue-400 text-blue-500 bg-white text-sm shadow-sm cursor-pointer">
                  ❌
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
