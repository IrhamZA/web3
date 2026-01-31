import { motion, useMotionTemplate, useMotionValue, animate } from "framer-motion";
import { useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const COLORS = ["#13FFAA", "#1E67C6", "#CE84CF", "#DD335C"];

export const AuroraBackground = ({
    className,
    children,
    showRadialGradient = true,
    ...props
}: {
    className?: string;
    children: React.ReactNode;
    showRadialGradient?: boolean;
} & React.HTMLAttributes<HTMLDivElement>) => {
    const color = useMotionValue(COLORS[0]);
    const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, #020617 50%, ${color})`;

    useEffect(() => {
        animate(color, COLORS, {
            ease: "easeInOut",
            duration: 10,
            repeat: Infinity,
            repeatType: "mirror",
        });
    }, [color]);

    return (
        <main
            className={cn(
                "relative flex flex-col min-h-screen items-center justify-center bg-slate-950 text-slate-950 transition-bg",
                className
            )}
            {...props}
        >
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className={cn(
                        // Aurora effect
                        "filter blur-[60px] opacity-50 will-change-transform",
                        "absolute -inset-[10px]",
                        "[--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)]",
                        "[--dark-gradient:repeating-linear-gradient(100deg,var(--black)_0%,var(--black)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--black)_16%)]",
                        "[--aurora:repeating-linear-gradient(100deg,#3b82f6_10%,#a855f7_15%,#6366f1_20%,#a855f7_25%,#6366f1_30%)]",
                        "bg-[image:var(--white-gradient),var(--aurora)] dark:bg-[image:var(--dark-gradient),var(--aurora)]",
                        "bg-[size:300%,_200%]",
                        "bg-[position:50%_50%,50%_50%]",
                        "after:content-[''] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] after:dark:[background-image:var(--dark-gradient),var(--aurora)] after:[background-size:200%,_100%] after:animate-aurora after:[background-attachment:fixed] after:mix-blend-difference"
                    )}
                    style={{
                        backgroundImage,
                    }}
                ></motion.div>
            </div>
            {children}
        </main>
    );
};
