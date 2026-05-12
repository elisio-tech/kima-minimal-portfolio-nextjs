import React from "react";
import Header from "@/components/Header";

export default function page() {
  return (
    <div className="grid grid-cols-2 mx-8">
      <div>
        <Header />
      </div>
      <div>Collumn 2</div>
    </div>
  );
}
