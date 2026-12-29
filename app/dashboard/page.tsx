"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const Dashboard = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace("/account");
  }, [router]);

  return (
    <div className="py-16 text-center text-sm text-store-muted">
      Redirecting to your account...
    </div>
  );
};

export default Dashboard;
