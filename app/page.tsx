import { ROUTES } from "@/libs/constants/routes";
import Link from "next/link";

export default function Home() {
  return (
    <main className="h-full flex items-center-safe justify-center-safe">
      <div className="flex items-center-safe justify-center-safe">
        <Link href={ROUTES.MY_BADGE} >My Badge</Link>
      </div>
    </main>
  );
}
