import DashboardTable from "@/components/dashboard-table"
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

export function DashboardPage() {
    const data = [
    { group: "Group A", members: ["Alan", "Ben"], totalExpense: 500 },
    { group: "Group B", members: ["Chris", "Dan", "Eran"], totalExpense: 300 },
    ]
    
    return (
        <>
        <div className="p-5">
            <div className="mb-2 font-bold">Welcome to the Dashboard</div>
            <div className="flex w-full justify-between">
                <div className="mb-2">Groups</div>
                <Button className="cursor-pointer" variant="outline" size="icon" aria-label="Create New Group">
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
