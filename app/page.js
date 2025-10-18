import Image from "next/image";
import Navbar from "./component/navbar";
import Advertisement from "./component/Advertisement";
import News from "./component/News";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Advertisement />
      <News />
    </div>
  );
}
