import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function DashboardTable({data}:any) {
    return (
        <Table>
            <TableCaption>All current groups</TableCaption>
            <TableHeader>
            <TableRow>
                <TableHead className="font-bold w-[100px]">Group</TableHead>
                <TableHead className="font-bold text-right">Balance</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {data.map((d) => (
                <TableRow>
                    <TableCell className="w-[100px]">{d.group}</TableCell>
                    <TableCell className="text-right">${d.totalExpense.toFixed(2)}</TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
    );
}

export default DashboardTable;