import DashboardTable from "@/components/dashboard-table"
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function DashboardPage() {
    const navigate = useNavigate();

    const data = [
        { group: "Group A", members: ["Alan", "Ben"], totalExpense: 500 },
        { group: "Group B", members: ["Chris", "Dan", "Eran"], totalExpense: 300 },
        ]

    const handleRedirect = () => {
        navigate("/groups/create");
    };
    
    return (
        <>
        <div className="p-5">
            <div className="mb-2 font-bold">Welcome to the Dashboard</div>
            <div className="flex w-full justify-between">
                <div className="mb-2">Groups</div>
                <Button onClick={() => handleRedirect()} className="cursor-pointer" variant="outline" size="icon" aria-label="Create New Group">
                    <PlusIcon /> 
                </Button>
            </div>

        <div className="p-2">
          <DashboardTable data={data} />
        </div>
      </div>
    </>
  );
}
