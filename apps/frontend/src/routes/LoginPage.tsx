import { FormEvent, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import {getAllAssignedTasks} from "@/components/backend/assigned.ts";
import { toast } from "sonner"
import {MapDisplay} from "@/components/GoogleMapsDIsplay.tsx";

//admin username and password
const adminUsername: string = 'admin';
const adminPassword: string = 'admin';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    function storeInformation(username: string, password: string) {
        localStorage.setItem(username, password);
    }

    function isValidUser(username: string, password: string) {
        return localStorage.getItem(username) === password;
    }

    async function successfullyLogIn(username: string) {
        localStorage.setItem('username', username);
        alert('Logged In as ' + username);
        try {
            const tasks = await getAllAssignedTasks();
            console.log(tasks);
            for (const task of tasks.data) {
                toast.success(`Task ${task.id}`);
            }
        }
        catch (error) {
            toast.error("Failed to locate task");
            console.log(error);
        }
        navigate('/');
    }

    function loginFailed() {
        setPassword('');
        alert('Incorrect Password');
    }

    function adminLogin(username: string) {
        localStorage.setItem('username', username);
        alert('Logged In as Administrator');
        navigate('/');
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!username || !password) {
            alert('Please fill out the fields.');
            return;
        }
        if (!localStorage.getItem(username)) {
            storeInformation(username, password);
        }
        if (username === adminUsername && password === adminPassword) {
            adminLogin(username);
        } else if (isValidUser(username, password)) {
            successfullyLogIn(username);
        } else {
            /*Incorrect Password*/
            loginFailed();
        }
    }

    function loginCanceled() {
        navigate('/');
    }

    return (
        <>
            <div className={'flex min-h-svh w-full items-top p-6 justify-center'}>
                <div className="w-full max-w-sm">
                    <Card>
                        <CardHeader className="text-2xl">Log In</CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit}>
                                <div className="flex flex-col gap-6">
                                    <div className="grid gap-2">
                                        <Input
                                            type={'text'}
                                            placeholder={'Username'}
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            required
                                        />
                                        <br />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-6">
                                    <div className="flex items-center">
                                        <Input
                                            type={'password'}
                                            placeholder={'Password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <br />
                                <div>
                                    <Button
                                        className="w-40 cursor-pointer"
                                        variant="destructive"
                                        type={'button'}
                                        style={{ float: 'left' }}
                                        onClick={loginCanceled}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type={'submit'}
                                        className="w-40 cursor-pointer"
                                        style={{ float: 'right' }}
                                    >
                                        Log In
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
                <MapDisplay></MapDisplay>
            </div>
        </>
    );
};

export default LoginPage;
