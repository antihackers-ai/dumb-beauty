import Link from "next/link";
import LovesList from "@/components/LovesList";

export default function LovesPage() {
  return (
    <div className="page">
      <nav className="breadcrumb">
        <Link href="/">Home</Link> / <span>Loves</span>
      </nav>
      <h1 className="page-title">Loves</h1>
      <LovesList />
    </div>
  );
}
