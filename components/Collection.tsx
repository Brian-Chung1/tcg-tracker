"use client";

import { useEffect, useState } from "react";
import PriceChart from "@/components/PriceChart";
import { getUserData, getMockUserData, EMPTY_USERDATA } from "@/lib/user-data";
import type { UserData } from "@/types/dashboard-data";
import CardList from "@/components/CardList";
import TopCards from "./TopCards";

export default function Collection() {
  const [userData, setUserData] = useState<UserData>(EMPTY_USERDATA);

  useEffect(() => {
    async function loadUserData() {
      // const data = await getUserData();
      const data = await getMockUserData();

      setUserData(data);
    }

    loadUserData();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-1 2xl:grid-cols-4 gap-4">
      <div className="rounded-lg bg-primary-foreground p-4 xl:col-span-4">
        <CardList collection={userData.collection} />
      </div>
      <div className="rounded-lg bg-primary-foreground p-4 xl:col-span-3">
        <PriceChart data={userData?.priceHistory} />
      </div>
      <div className="rounded-lg bg-primary-foreground p-4 xl:col-span-1">
        <TopCards collection={userData.collection} />
      </div>
    </div>
  );
}
