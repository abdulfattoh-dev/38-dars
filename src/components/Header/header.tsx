"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo } from "react";

const Header = () => {
  const paht = usePathname()

  const active = (pathname: string) => {
    return paht === pathname ? "text-blue-500" : ''
  }
  return (
    <section className="mb-8">
      <div className="container flex gap-5 justify-center h-20 items-center">
        <Link className={`uppercase ${active("/")}`} href={"/"}> Home </Link>
        <Link className={`uppercase ${active("/user")}`} href={"/user"}> User </Link>
        <Link className={`uppercase ${active("/product")}`} href={"/product"}> Product </Link>
        <Link className={`uppercase ${active("/food")}`} href={"/food"}> Food </Link>
      </div>
    </section>
  );
};

export default memo(Header);
