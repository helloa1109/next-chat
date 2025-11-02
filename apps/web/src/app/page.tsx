"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { MainContent } from "@/components/Content";

export default function Page() {
  const [activeTab, setActiveTab] = useState("임시1");

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar activeTab={activeTab} onSelect={setActiveTab} />
      <MainContent activeTab={activeTab} />
    </div>
  );
}
