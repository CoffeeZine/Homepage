"use client";

import { useState, useEffect } from "react";

function TodoPage() {
  const [data, setData] = useState<{ name?: string; bio?: string } | null>(
    null
  );
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/profile-data")
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (isLoading) return <p className="p-8 text-center">Loading...</p>;
  if (!data) return <p className="p-8 text-center">No profile data</p>;

  return (
    <div className="p-8 text-center">
      <h1>{data.name}</h1>
      <p>{data.bio}</p>
    </div>
  );
}

export default TodoPage;
