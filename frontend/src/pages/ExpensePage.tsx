import ExpensesTable from "@/components/expenses-table";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

export function ExpensePage() {

  // get all expenses by groupId
  const group = {
    groupId: 1,
    groupName: "DBS TechTrek",
    createdBy: "Bob",
    totalExpense: 3,
    description: "yay!",
  };
  const expenses = [
    {
      expenseId: 1,
      groupId: 1,
      createdBy: "Bob",
      expenseName: "Apples",
      amount: 1,
      description: "went to by apples haha",
      category: "Food",
    },
    {
      expenseId: 2,
      groupId: 1,
      createdBy: "Bob",
      expenseName: "Apples",
      amount: 1,
      description: "went to by apples haha",
      category: "Food",
    },
    {
      expenseId: 3,
      groupId: 1,
      createdBy: "Bob",
      expenseName: "Apples",
      amount: 1,
      description: "went to by apples haha",
      category: "Food",
    },
  ];

  return (
    <>
      <div className="p-5">
        <div className="flex w-full justify-between">
            <div className="mb-2">Group: {group.groupName}</div>
            <Button className="cursor-pointer" variant="outline" size="icon" aria-label="Create New Group">
                <PlusIcon /> 
            </Button>
        </div>

        <div className="p-2">
          <ExpensesTable group={group} expenses={expenses} />
        </div>
      </div>
    </>
  );
}
