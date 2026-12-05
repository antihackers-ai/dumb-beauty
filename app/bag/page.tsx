import Link from "next/link";
import BagPage from "@/components/BagPage";

export default function Bag() {
  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <span>Basket</span>
      </nav>
      <BagPage />
    </div>
  );
}
