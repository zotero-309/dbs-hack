import { UpdateExpenseForm } from "@/components/update-expense-form"
import {useLocation} from 'react-router-dom';

export function UpdateExpensePage() {
    const location = useLocation();
    console.log("expenseId:" + location.state.expenseId)

    return (
        <div className="flex min-h-svh w-full justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <UpdateExpenseForm expenseId={location.state.expenseId}/>
            </div>
        </div>
    )
}