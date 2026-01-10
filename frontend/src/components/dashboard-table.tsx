import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function DashboardTable({ data }: any) {
  const navigate = useNavigate();

  const [selectedGroup, setGroup] = useState(null);

  const handleRedirect = () => {
    if (selectedGroup != null) {
      navigate(`/groups/update`, {
        state: { group: selectedGroup },
      });
    }
  };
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
          <TableRow
            onClick={() => {
              setGroup(d);
              handleRedirect();
            }}
          >
            <TableCell className="w-[100px]">{d.group}</TableCell>
            <TableCell className="text-right">
              ${d.totalExpense.toFixed(2)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default DashboardTable;
