'use client';
import { useAuth0 } from '@auth0/auth0-react';
import { useAuth} from "@/components/AuthContext.tsx";
import { useFormContext } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl } from '@/components/ui/form';
import { useEffect } from 'react';
import { Input } from '@/components/ui/input';
export function EmployeeIDField() {
    const { user} = useAuth0();
    const { setValue, control } = useFormContext();

    useEffect(() => {
        if (user?.email) {
            setValue('employeeID', user.email);
        }
    }, [user, setValue]);

    return (
        <FormField control={control} name="employeeID"
                   render={({ field }) => (
                       <FormItem>
                           <FormLabel>Employee Email</FormLabel>
                           <FormControl>
                               <Input {...field} autoComplete="employeeID" />
                           </FormControl>
                       </FormItem>
                   )}
        />
    );
}
