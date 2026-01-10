import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useEffect } from "react"

const formSchema = z.object({
  name: z.string().min(1, {
    message: "Group name cannot be empty.",
  }),
  amount: z.number(),
  description: z.string().min(1, {
    message: "Group description cannot be empty.",
  }),
})

export function UpdateExpenseForm({expenseId}) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
        name: "",
        amount: 0,
        description: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
    };

    useEffect(() => {
        console.log(expenseId);
    }, [expenseId])

    const members = [
        {
        memberId: "1@mail.com",
        amount: 1,
        },
        {
        memberId: "2@mail.com",
        amount: 10,
        },
        {
        memberId: "3@mail.com",
        amount: 5,
        },
    ];

    return (
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Expense Name</FormLabel>
                <FormControl>
                    <Input placeholder="shadcn" {...field} />
                </FormControl>
                <FormDescription>
                    This is your expense name.
                </FormDescription>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Expense Amount</FormLabel>
                <FormControl>
                    <Input placeholder="shadcn" {...field} />
                </FormControl>
                <FormDescription>
                    This is your expense amount.
                </FormDescription>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Expense Description</FormLabel>
                <FormControl>
                    <Input placeholder="shadcn" {...field} />
                </FormControl>
                <FormDescription>
                    This is your expense description.
                </FormDescription>
                <FormMessage />
                </FormItem>
            )}
            />
            <Table>
                <TableCaption>Members</TableCaption>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[100px]">Member Email</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {members.map((m) => (
                    <TableRow>
                        <TableCell className="font-medium">{m.memberId}</TableCell>
                        <TableCell className="text-right">${m.amount.toFixed(2)}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            <Button type="submit">Save Changes</Button>
        </form>
        </Form>
    )
}