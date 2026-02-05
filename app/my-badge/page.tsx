import { MyBadge } from "@/components/ui/MyBadge";

export default function MyBadgePage() {
    return (
        <main className="h-full flex flex-col items-center-safe justify-center-safe">
            <h2 className="text-4xl mb-8">使用 cva clsx 製作組件</h2>
            <div className="flex gap-2 p-16 bg-gray-400 rounded-md">
                <MyBadge>
                    su
                </MyBadge>
                <MyBadge variant="warning">
                    wn
                </MyBadge>
                <MyBadge variant="error">
                    er
                </MyBadge>
            </div>
        </main>
    )
}