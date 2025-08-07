"use client";

import { useState } from "react";
import DataTable from "@/components/tables/data-table";
import { userColumns, type User } from "@/components/tables/user-column";
import UserFilter from "@/components/UserFilter";
import { VisibilityState } from "@tanstack/react-table";

const data: User[] = [
  {
    id: 1,
    email: "djanssens0@google.fr",
    username: "Domingo",
    gender: "Female",
    ip_address: "118.29.21.239",
  },
  {
    id: 2,
    email: "dwormstone1@uol.com.br",
    username: "Dimitri",
    gender: "Female",
    ip_address: "165.85.65.100",
  },
  {
    id: 3,
    email: "hchopping2@squarespace.com",
    username: "Hubert",
    gender: "Female",
    ip_address: "121.129.134.135",
  },
  {
    id: 4,
    email: "wmarchenko3@hugedomains.com",
    username: "Waite",
    gender: "Male",
    ip_address: "72.110.36.39",
  },
  {
    id: 5,
    email: "sklempke4@pen.io",
    username: "Sheridan",
    gender: "Female",
    ip_address: "238.132.166.142",
  },
  {
    id: 6,
    email: "dcohani5@chicagotribune.com",
    username: "Dilan",
    gender: "Female",
    ip_address: "234.105.63.26",
  },
  {
    id: 7,
    email: "lpoate6@topsy.com",
    username: "Lancelot",
    gender: "Female",
    ip_address: "107.154.199.241",
  },
  {
    id: 8,
    email: "rhorning7@howstuffworks.com",
    username: "Rodolph",
    gender: "Female",
    ip_address: "180.166.170.178",
  },
  {
    id: 9,
    email: "tgranger8@wordpress.org",
    username: "Terrance",
    gender: "Female",
    ip_address: "0.129.37.123",
  },
  {
    id: 10,
    email: "vfeitosa9@goodreads.com",
    username: "Vittorio",
    gender: "Male",
    ip_address: "220.61.178.28",
  },
  {
    id: 11,
    email: "fcleughera@marriott.com",
    username: "Friedrick",
    gender: "Female",
    ip_address: "168.131.113.86",
  },
  {
    id: 12,
    email: "rtollerfieldb@wisc.edu",
    username: "Redd",
    gender: "Male",
    ip_address: "98.32.46.243",
  },
  {
    id: 13,
    email: "nhaslewoodc@infoseek.co.jp",
    username: "Niel",
    gender: "Male",
    ip_address: "69.106.68.62",
  },
  {
    id: 14,
    email: "dgaveyd@bbc.co.uk",
    username: "Domingo",
    gender: "Male",
    ip_address: "159.77.105.72",
  },
  {
    id: 15,
    email: "bpoole@columbia.edu",
    username: "Benedick",
    gender: "Female",
    ip_address: "187.197.230.10",
  },
  {
    id: 16,
    email: "jratleyf@vinaora.com",
    username: "Jackson",
    gender: "Female",
    ip_address: "81.0.200.75",
  },
  {
    id: 17,
    email: "bhauxbyg@hatena.ne.jp",
    username: "Baxy",
    gender: "Female",
    ip_address: "157.55.78.13",
  },
  {
    id: 18,
    email: "emaulth@arstechnica.com",
    username: "Eric",
    gender: "Female",
    ip_address: "68.29.128.3",
  },
  {
    id: 19,
    email: "bhundelli@fastcompany.com",
    username: "Bronson",
    gender: "Female",
    ip_address: "67.38.49.117",
  },
  {
    id: 20,
    email: "bbanishevitzj@parallels.com",
    username: "Basilio",
    gender: "Male",
    ip_address: "247.177.150.200",
  },
];

export default function User() {
  const [searchValue, setSearchValue] = useState("");
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  // Define which columns should be searchable
  const searchableColumns = ["email", "username"];

  return (
    <div>
      <UserFilter
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        columnVisibility={columnVisibility}
        onColumnVisibilityChange={setColumnVisibility}
        searchableColumns={searchableColumns}
      />
      <DataTable
        data={data}
        columns={userColumns}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        columnVisibility={columnVisibility}
        onColumnVisibilityChange={setColumnVisibility}
        searchableColumns={searchableColumns}
      />
    </div>
  );
}
