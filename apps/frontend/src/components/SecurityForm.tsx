"use client"
import {
    useState
} from "react"
import {
    toast
} from "sonner"
import {
    useForm
} from "react-hook-form"
import {
    zodResolver
} from "@hookform/resolvers/zod"
import * as z from "zod"
import {
    cn
} from "@/lib/utils"
import {
    Button
} from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Input
} from "@/components/ui/input"
import {
    RadioGroup,
    RadioGroupItem,
} from "@/components/ui/radio-group"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"
import {
    format
} from "date-fns"
import {
    Checkbox
} from "@/components/ui/checkbox"
import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover"
import {
    Calendar
} from "@/components/ui/calendar"
import {
    Calendar as CalendarIcon
} from "lucide-react"
import {
    Textarea
} from "@/components/ui/textarea"

import { LocationDepartmentSelector } from "@/components/LocationDepartmentSelector.tsx"; // adjust the import path



const formSchema = z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    priority: z.string(),
    physicianGroup: z.string(),
    asstNeeded: z.string(),
    needMHP: z.boolean(),
    date: z.coerce.date().optional(),
    status: z.string(),
    comments: z.string().optional(),
    hospital: z.string().min(1)
});

export default function MyForm() {

    const form = useForm < z.infer < typeof formSchema >> ({
        resolver: zodResolver(formSchema),
        defaultValues: {
            "date": new Date()
        },
    })

    const [currentLocation, setCurrentLocation] = useState<string>('');
    const [currentDepartment, setCurrentDepartment] = useState<string>("");
    const handleDepartmentChange = (location: string, department: string) => {
        setCurrentLocation(location);
        setCurrentDepartment(department);
    };


    function onSubmit(values: z.infer < typeof formSchema > ) {
        try {
            console.log(values);
            toast(
                <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(values, null, 2)}</code>
        </pre>
            );
        } catch (error) {
            console.error("Form submission error", error);
            toast.error("Failed to submit the form. Please try again.");
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-3xl mx-auto py-10">

                <div className="grid grid-cols-12 gap-4">

                    <div className="col-span-6">

                        <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>First Name</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder=""

                                            type="text"
                                            {...field} />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="col-span-6">

                        <FormField
                            control={form.control}
                            name="lastName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Last Name</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder=""

                                            type="text"
                                            {...field} />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                </div>

                <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Priority</FormLabel>
                            <FormControl>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    className="flex flex-col space-y-1"
                                >
                                    {[
                                        ["Low", "low"],
                                        ["Medium", "medium"],
                                        ["High", "high"],
                                        ["Emergency", "emergency"]
                                    ].map((option, index) => (
                                        <FormItem className="flex items-center space-x-3 space-y-0" key={index}>
                                            <FormControl>
                                                <RadioGroupItem value={option[1]} />
                                            </FormControl>
                                            <FormLabel className="font-normal">
                                                {option[0]}
                                            </FormLabel>
                                        </FormItem>
                                    ))}
                                </RadioGroup>
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />
                <>
                    <FormField
                        control={form.control}
                        name="hospital"
                        render={({ field }) => (
                            <input type="hidden" {...field} />
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="physicianGroup"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Directory</FormLabel>
                                <div>
                                    <LocationDepartmentSelector onChange={handleDepartmentChange} />
                                    <p>
                                        Selected Hospital: {currentLocation} Selected Department: {currentDepartment}
                                    </p>
                                </div>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </>

                <FormField
                    control={form.control}
                    name="asstNeeded"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Level of Assistance Needed</FormLabel>
                            <FormControl>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    className="flex flex-col space-y-1"
                                >
                                    {[
                                        ["Minimal", "minimal"],
                                        ["Moderate", "moderate"],
                                        ["Extensive", "extensive"]
                                    ].map((option, index) => (
                                        <FormItem className="flex items-center space-x-3 space-y-0" key={index}>
                                            <FormControl>
                                                <RadioGroupItem value={option[1]} />
                                            </FormControl>
                                            <FormLabel className="font-normal">
                                                {option[0]}
                                            </FormLabel>
                                        </FormItem>
                                    ))}
                                </RadioGroup>
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="needMHP"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}

                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>Do you need a mental health professional?</FormLabel>

                                <FormMessage />
                            </div>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                        <FormItem className="flex flex-col">
                            <FormLabel>Date of birth</FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-[240px] pl-3 text-left font-normal",
                                                !field.value && "text-muted-foreground"
                                            )}
                                        >
                                            {field.value ? (
                                                format(field.value, "PPP")
                                            ) : (
                                                <span>Pick a date</span>
                                            )}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                    </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                            <FormDescription>Your date of birth is used to calculate your age.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Status</FormLabel>
                            <FormControl>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    className="flex flex-col space-y-1"
                                >
                                    {[
                                        ["Unassigned", "unassigned"],
                                        ["Assigned", "assigned"],
                                        ["Working", "working"],
                                        ["Done", "done"]
                                    ].map((option, index) => (
                                        <FormItem className="flex items-center space-x-3 space-y-0" key={index}>
                                            <FormControl>
                                                <RadioGroupItem value={option[1]} />
                                            </FormControl>
                                            <FormLabel className="font-normal">
                                                {option[0]}
                                            </FormLabel>
                                        </FormItem>
                                    ))}
                                </RadioGroup>
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />


                <FormField
                    control={form.control}
                    name="comments"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Additional Comments</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder=""
                                    className="resize-none"
                                    {...field}
                                />
                            </FormControl>

                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit">Submit</Button>
            </form>
        </Form>
    )
}