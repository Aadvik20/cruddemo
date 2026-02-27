import React, { useEffect, useState } from "react";


import api from "../api/axios";
import { DataTable } from "@/components/common/data-table";
import { columns } from "@/components/common/employees-columns";


interface Employee {
    id?: number;
    iempId?: number;
    empName?: string;
    empCode?: string;
    designation?: string;
    department?: string;
    unitName?: string;
    [key: string]: any;
}

function UserCrud() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    //Read
    const fetchEmployees = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await api.get("/getEmployee");
            console.log("API RESPONSE", res.data);
            const list = Array.isArray(res.data)
                ? res.data
                : Array.isArray(res.data?.data)
                    ? res.data.data
                    : [];

            setEmployees(list);
        } catch (err: any) {
            console.error("Fetch error:", err);
            setError("Failed to fetch employee data.");
            setEmployees([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    return (
        <div className="p-6">
            <h2 className=" text-red-950">Employee List</h2>
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            <div className="container">
                <DataTable columns={columns} data={employees} />
            </div>
        </div>
    )
}

export default UserCrud;