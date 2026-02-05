import { ROUTES } from "@/libs/constants/routes";
import Link from "next/link";

export function Navbar() {
    return (
        <nav className="w-full p-4 bg-gray-600 flex items-center-safe">
            {/* Home */}
            <Link href={ROUTES.HOME}>Home</Link>
        </nav>
    )
}