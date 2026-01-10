import { description } from "@/components/chart-area-interactive";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function ExpensePage() {
  // get all expenses by groupId
  const group = {
    groupId: 1,
    groupName: "DBS TechTrek",
    createdBy: "Bob",
    totalExpense: 3,
    description: "yay!"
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
          <Table>
            <TableCaption>All your expenses in Group {group.groupId}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Expense</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Paid By</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((e) => (
                <TableRow>
                  <TableCell className="font-medium">{e.expenseId}</TableCell>
                  <TableCell>{e.expenseName}</TableCell>
                  <TableCell>{e.description}</TableCell>
                  <TableCell>{e.category}</TableCell>
                  <TableCell>{e.createdBy}</TableCell>
                  <TableCell className="text-right">${e.amount.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
