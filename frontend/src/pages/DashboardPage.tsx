import DashboardTable from "@/components/dashboard-table"



export function DashboardPage() {
    const data = [
    { group: "Group A", members: ["Alan", "Ben"], totalExpense: "$500" },
    { group: "Group B", members: ["Chris", "Dan", "Eran"], totalExpense: "$300" },
]
    return (
        <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
                <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                    <div className="px-4 lg:px-6">
                        <h1>Welcome to the Dashboard</h1>
                    </div>
                    <div className="px-4 lg:px-6">
                        <h1>Groups</h1>
                    </div>
                    <DashboardTable data={data} />
                </div>
            </div>
        </div>
    )
}
