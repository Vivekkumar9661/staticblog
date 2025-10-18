"use client";

import React from "react";
import volcanoes from "../assect/image/volcanoes.jpg";
import apple from "../assect/image/apple.png";
import Websites from "../assect/image/Websites.png";
import shoe from "../assect/image/shoe.webp";
import health from "../assect/image/health.jpg";
import magic from "../assect/image/magic.jpeg";

import Singlepost from "./Singlepost";

const News = () => {
  const newsItems = [
    {
      id: 1,
      image: volcanoes,
      imagetwo: apple,
      title: "NEWS",
      titletwo: "VOLCANO ERUPTION NEWS",
      titlethree:
        "Knowledge Nugget: Understanding Volcanoes — What you must know for UPSC exam?",
      time: "March 25, 2025 · 6:19 PM",
      description:
        "Several international flights from Indonesia resort island Bali were cancelled after Mount Lewotobi Laki-Laki volcano erupted on Thursday. What are volcanoes and their types? Can scientists predict volcanic eruptions? Here's what you need to know. Also, go 'Beyond the Nugget' to know about some of the famous volcanoes.",
    },
    {
      id: 2,
      image: Websites,
      imagetwo: shoe,
      title: "LAW",
      titletwo: "Most Useful Websites for Law Students",
      titlethree: "Knowledge Nugget: Understanding Law Students",
      time: "March 25, 2025 · 6:19 PM",
      description:
        "Here is a list of 10 Most Useful Websites for Law Students that aid 'Quality Legal Education' in today's times. These websites have diversified and intensified their reach, made possible only because of technology.",
    },
    {
      id: 3,
      image: health,
      imagetwo: magic,
      title: "HEALTH",
      titletwo: "WORLD SPINE DAY 2025",
      titlethree:
        "Movement as medicine: investing in your spine to guard against future pain",
      time: "March 25, 2025 · 6:19 PM",
      description:
        "The spine is not a fragile column to be guarded; it is a dynamic spring that wants to be compressed, released and compressed again. Invest today by moving, and your spine will pay dividends for every tomorrow. World Spine Day 2025 is a call to motion, urging every age group to treat spinal health as an active, daily practice.",
    },
  ];

  return (
    <div>
      {newsItems.map((item) => (
        <Singlepost key={item.id} data={item} />
      ))}
    </div>
  );
};

export default News;
