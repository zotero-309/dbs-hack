import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function ExpensesTable({group, expenses}:any) {
    return (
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
    );
}

export default ExpensesTable;