"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavItem } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface SidebarItemProps {
    item: NavItem;
    isCollapsed?: boolean;
}

export default function SidebarItem({ item, isCollapsed }: SidebarItemProps) {
    const pathname = usePathname();
    const isActive = pathname === item.href;
    const Icon = item.icon;  // ← capital I

    return (
        <Link
            href={item.href}
            className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                "hover:bg-primary/10 hover:text-primary",
                isActive ? "bg-primary/15 text-primary font-medium" : "text-foreground/70",
                isCollapsed && "justify-center px-2"
            )}
            title={isCollapsed ? item.label : undefined}
        >
            <Icon className="w-5 h-5 shrink-0" />

            {!isCollapsed && (
                <span className="text-sm truncate">{item.label}</span>
            )}

            {!isCollapsed && item.badge && (
                <span className="ml-auto text-xs bg-primary text-white px-2 py-0.5 rounded-full">
          {item.badge}
        </span>
            )}
        </Link>
    );
}