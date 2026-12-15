"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { Provider } from "react-redux";
import { Header } from "@/components/header/Header";
import MouseTracer from "@/components/MouseTracer/MouseTracer";
import { Sidebar } from "@/components/Sidebar/Sidebar";
import { useIsMobile } from "@/lib/use-mobile";
import { store } from "./store";

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  return (
    <Provider store={store}>
      <Sidebar />
      <Header />
      {!isMobile && <MouseTracer />}
      <Suspense fallback={<div>Loading...</div>}>
        <div
          key={pathname}
          className="route-transition relative z-10 flex-grow transition-all duration-300"
        >
          {children}
        </div>
      </Suspense>
    </Provider>
  );
}
