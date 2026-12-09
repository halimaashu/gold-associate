// import { auth } from '../lib/auth';
// import AdminDashboard from "@/components/AdminDashboard";
import ManagerDashboard from "../../components/ManagerDashboard";
import AdminDashboard from "../../components/AdminDashboard";
import { auth } from "../../lib/auth";
import { headers } from "next/headers";
import React from "react";
// import DepartmentExpanseCard from "@/components/ui/DepartmentExpanseCard";

// import DepartmentExpanseCard from "../../components/ui/DepartmentExpanseCard";
const page = async () => {
  const user = await auth.api.getSession({
    headers: await headers(), // headers containing the user's session token
  });
  // http://localhost:5000/api/department-expenses?department=Quality
 const department = user?.user?.department;

const res = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/api/department-expenses?department=${encodeURIComponent(department)}`
);

const departmentExpenses = await res.json();
  console.log(await departmentExpenses,"dashboard data loadede ddddddddddddddddd")

  const adminRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/all-expenses`,
  );
  const allExpenses = await adminRes.json();

  return (
    <div>
      {user?.user?.role === "admin" ? (
        <AdminDashboard user={user?.user} data={allExpenses}  />
      ) : user?.user?.role === "manager" ? (
        <ManagerDashboard user={user?.user} data={departmentExpenses || []} />
      ) : (
        <h1>User Dashboard</h1>
      )}
    </div>
  );
};

export default page;
