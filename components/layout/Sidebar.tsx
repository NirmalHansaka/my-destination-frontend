"use client";

import { useState } from "react";
import { NAV_ITEMS } from "@/constants/navigation";
import SidebarItem from "./SidebarItem";
// import Logo from "@/components/ui/Logo";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/react";
import {cn} from "@/lib/utils";

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <aside
            className={cn(
                "relative flex flex-col h-screen bg-background border-r border-divider",
                "transition-all duration-300",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            {/* Logo */}
            <div className="flex items-center gap-2 h-16 px-4 border-b border-divider">
                {/*<Logo />*/}
                {!isCollapsed && (
                    <span className="font-bold text-lg tracking-tight">Destination</span>
                )}
            </div>

            {/* Nav Items */}
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                {NAV_ITEMS.map((item) => (
                    <SidebarItem key={item.href} item={item} isCollapsed={isCollapsed} />
                ))}
            </nav>

            {/* Collapse Toggle */}
            <div className="p-3 border-t border-divider">
                <Button
                    isIconOnly
                    variant="primary"
                    size="sm"
                    onPress={() => setIsCollapsed(!isCollapsed)}
                    aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                    {isCollapsed ? (
                        <ChevronRightIcon className="w-4 h-4" />
                    ) : (
                        <ChevronLeftIcon className="w-4 h-4" />
                    )}
                </Button>
            </div>
        </aside>
    );
}