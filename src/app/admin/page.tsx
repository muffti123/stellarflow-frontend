"use client";

import React, { Suspense, useState } from "react";
import { AdminStatsSkeleton } from "@/components/skeletons/AdminStatsSkeleton";
import AdminTabBar from "@/app/components/AdminTabBar";
import SystemStats from "@/app/components/SystemStats";
import ModularStatsCard from "@/app/components/ModularStatsCard";
import RelayerStatusTable from "@/app/components/RelayerStatusTable";
import Icon from "@/components/icons/Icon";
import { ICON_IDS } from "@/components/icons/iconIds";

const sampleRelayers = [
  { id: "1", name: "Relayer Alpha", status: "Online" as const, latency: 42 },
  { id: "2", name: "Relayer Beta",  status: "Online" as const, latency: 38 },
  { id: "3", name: "Relayer Gamma", status: "Syncing" as const, latency: 103 },
  { id: "4", name: "Relayer Delta", status: "Offline" as const, latency: 0 },
];

function AdminStatsRows() {
  return (
    <div className="space-y-8">
      <SystemStats />
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="aspect-[16/10]">
          <ModularStatsCard label="Oracle Submissions" value={84320} trend={3.2} />
        </div>
        <div className="aspect-[16/10]">
          <ModularStatsCard label="Active Relayers" value={12} trend={0} />
        </div>
        <div className="aspect-[16/10]">
          <ModularStatsCard label="Pending Validations" value={7} trend={-1.4} />
        </div>
        <div className="aspect-[16/10]">
          <ModularStatsCard label="Contract Calls (24h)" value={15670} trend={8.1} unit="calls" />
        </div>
        <div className="aspect-[16/10]">
          <ModularStatsCard label="Data Accuracy" value={99.97} trend={0.02} unit="%" />
        </div>
        <div className="aspect-[16/10]">
          <ModularStatsCard label="Total Fees Collected" value={4823} trend={11.5} unit="XLM" />
        </div>
      </section>
    </div>
  );
}

function ContractStatusPanel() {
  return (
    <div className="rounded-xl border border-gray-800 bg-[#0A121E] p-6">
      <div className="flex items-center gap-3 mb-6">
        <Icon id={ICON_IDS.fileCheck} size={22} className="text-[#99DC1B]" />
        <h2 className="text-lg font-semibold text-white">Contract Status</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="rounded-lg border border-gray-800 bg-[#0F172A] p-4">
          <p className="text-xs text-zinc-400 uppercase tracking-wider">Active Contracts</p>
          <p className="mt-1 text-2xl font-bold text-[#99DC1B]">12</p>
        </div>
        <div className="rounded-lg border border-gray-800 bg-[#0F172A] p-4">
          <p className="text-xs text-zinc-400 uppercase tracking-wider">Pending Upgrades</p>
          <p className="mt-1 text-2xl font-bold text-amber-400">3</p>
        </div>
        <div className="rounded-lg border border-gray-800 bg-[#0F172A] p-4">
          <p className="text-xs text-zinc-400 uppercase tracking-wider">Total Calls (24h)</p>
          <p className="mt-1 text-2xl font-bold text-white">15.6K</p>
        </div>
      </div>
    </div>
  );
}

function DataRelayersPanel() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Icon id={ICON_IDS.network} size={22} className="text-[#99DC1B]" />
        <h2 className="text-lg font-semibold text-white">Data Relayer Nodes</h2>
      </div>
      <RelayerStatusTable relayers={sampleRelayers} />
    </div>
  );
}

function AdminSettingsPanel() {
  return (
    <div className="rounded-xl border border-gray-800 bg-[#0A121E] p-6">
      <div className="flex items-center gap-3 mb-6">
        <Icon id={ICON_IDS.sliders} size={22} className="text-[#99DC1B]" />
        <h2 className="text-lg font-semibold text-white">Admin Settings</h2>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border border-gray-800 bg-[#0F172A] p-4">
          <div>
            <p className="text-sm font-medium text-white">Oracle Heartbeat Interval</p>
            <p className="text-xs text-zinc-400">Frequency of oracle price submissions</p>
          </div>
          <span className="text-sm font-mono text-[#99DC1B]">60s</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-gray-800 bg-[#0F172A] p-4">
          <div>
            <p className="text-sm font-medium text-white">Deviation Threshold</p>
            <p className="text-xs text-zinc-400">Minimum price change to trigger update</p>
          </div>
          <span className="text-sm font-mono text-[#99DC1B]">0.5%</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-gray-800 bg-[#0F172A] p-4">
          <div>
            <p className="text-sm font-medium text-white">Validator Consensus</p>
            <p className="text-xs text-zinc-400">Required validator signatures for updates</p>
          </div>
          <span className="text-sm font-mono text-[#99DC1B]">3/5</span>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("live-oracle");

  return (
    <main className="min-h-screen bg-[#020817] text-white px-4 py-8 md:px-10 md:py-16">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-[#99DC1B] tracking-tight">
            Admin Dashboard
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Real-time oracle telemetry and system health
          </p>
        </div>

        <AdminTabBar activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === "live-oracle" && (
          <Suspense fallback={<AdminStatsSkeleton />}>
            <AdminStatsRows />
          </Suspense>
        )}

        {activeTab === "contract-status" && (
          <ContractStatusPanel />
        )}

        {activeTab === "data-relayers" && (
          <DataRelayersPanel />
        )}

        {activeTab === "admin-settings" && (
          <AdminSettingsPanel />
        )}
      </div>
    </main>
  );
}
