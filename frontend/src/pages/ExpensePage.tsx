import ExpensesTable from "@/components/expenses-table";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export function ExpensePage() {
  const navigate = useNavigate();

  const [selectedExpense, setSelectedExpense] = useState(null);

  const handleRedirect = () => {
    if (selectedExpense != null) {
      navigate("/expenses/update", {
        state: { expenseId: selectedExpense.expenseId },
      });
    }
  };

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
        <div className="mb-2">Group: {group.groupName}</div>

        <div className="p-2">
          <ExpensesTable group={group} expenses={expenses} />
        </div>
      </div>
    </>
  );
}
