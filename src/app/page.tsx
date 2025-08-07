import DataTable from "@/components/tables/data-table";
import { homeColumns } from "@/components/tables/home-column";

const data = [
  {
    firstName: "Tanner",
    lastName: "Linsley",
    age: 33,
    visits: 100,
    progress: 50,
    status: "Married",
  },
  {
    firstName: "Kevin",
    lastName: "Vandy",
    age: 27,
    visits: 200,
    progress: 100,
    status: "Single",
  },
];

export default async function Home() {
  return (
    <div className="">
      <DataTable columns={homeColumns} data={data} />
    </div>
  );
}
