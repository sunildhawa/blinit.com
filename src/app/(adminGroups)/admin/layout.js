import SideBar from "@/app/components/admin/SideBar";
import AdminHeader from "@/app/components/admin/Header";
export default function AdminLayout({ children }) {
  return (
    <div className="w-full h-full flex">
      <SideBar />
      <div className="flex-1">
        <AdminHeader />
      <main className="">
        {children}
      </main>
     </div>
    </div>
  );
}
