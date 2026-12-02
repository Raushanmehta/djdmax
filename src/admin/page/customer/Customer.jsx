import Breadcrumb from "@/admin/components/commons/Breadcrumb";
import CustomerTable from "./CustomerTable";

export default function Customer() {
  return (
    <main>
      <h1 className="text-2xl font-semibold mb-4">Customer</h1>
      <Breadcrumb />
      <CustomerTable />
    </main>
  );
}