import type { ColumnDef } from "@tanstack/react-table"

export type Employee = {
  empCode: string
  empName: string
  department: string
  designation: string
  unitName: string
}

export const columns: ColumnDef<Employee>[] = [
  {
    header: "Sr. No.",
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: "empCode",
    header: "Emp Code",
  },
  {
    accessorKey: "empName",
    header: "Emp Name",
  },
  {
    accessorKey: "department",
    header: "Department",
  },
  {
    accessorKey: "designation",
    header: "Designation",
  },
  {
    accessorKey: "unitName",
    header: "Location",
  },
  {
    accessorKey: "station",
    header: "Station",
  },
  {
    accessorKey: "ReportingOfficerName",
    header: "Reporting Officer",
  }
  
  
  
]


