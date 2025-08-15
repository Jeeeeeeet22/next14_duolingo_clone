import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

type Props = {
    title: string;
};

export const Header = ({ title }: Props) => {
    return (
        <div className="sticky top-0 bg-white px-3 py-3 flex items-center justify-between shadow-sm lg:z-50">
            {/* Back Button */}
            <Link href="/courses">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <ArrowLeft className="h-5 w-5 stroke-2 text-neutral-500" />
                </Button>
            </Link>

            {/* Centered Title */}
            <h1 className="font-bold text-lg text-neutral-800 text-center flex-1">
                {title}
            </h1>

            {/* Spacer for layout balance */}
            <div className="w-9" />
        </div>
    );
};
