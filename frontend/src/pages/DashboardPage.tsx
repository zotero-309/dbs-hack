import DashboardTable from "@/components/dashboard-table"

export function DashboardPage() {
    const data = [
    { group: "Group A", members: ["Alan", "Ben"], totalExpense: 500 },
    { group: "Group B", members: ["Chris", "Dan", "Eran"], totalExpense: 300 },
]
    return (
        <>
        <div className="p-5">
            <div className="mb-2 font-bold">Welcome to the Dashboard</div>
            <div className="mb-2">Groups</div>

            <div className="p-2">
            <DashboardTable data={data} />
            </div>
        </div>
        </>
    );
}
