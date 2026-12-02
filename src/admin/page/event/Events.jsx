import React from "react";
import EventTable from "./EventTable";
import Breadcrumb from "@/admin/components/commons/Breadcrumb";

const Events = () => {
  return (
    <main>
      <h1 className="text-2xl font-semibold mb-4">Events</h1>
      <Breadcrumb />
      <EventTable />
    </main>
  );
};

export default Events;
