import { CreateExpenseForm } from "@/components/create-expense-form"

export function CreateExpensePage() {
    return (
        <div className="flex min-h-svh w-full justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <CreateExpenseForm />
            </div>
        </div>
    )
}