import { UpdateExpenseForm } from "@/components/update-expense-form"

export function UpdateExpensePage() {
    return (
        <div className="flex min-h-svh w-full justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <UpdateExpenseForm />
            </div>
        </div>
    )
}