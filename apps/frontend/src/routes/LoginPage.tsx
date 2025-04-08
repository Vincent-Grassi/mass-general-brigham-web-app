import { FormEvent, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import {getAllAssignmedTasks} from "@/components/backend/assigned.ts";
import { toast } from "sonner"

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
            const tasks = await getAllAssignmedTasks();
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
            <div className="min-h-screen bg-gradient-to-r from-[#F2F2F2] via-[#d9e4f5] to-[#B8C6D9]">
                <div className="flex w-full items-start p-10 justify-center">
                    <div className="flex-1 flex flex-col">
                        <img src="/hospital-logo.PNG"
                             alt="Hospital Logo"
                             className="w-125 h-auto mb-10"
                        />
                        <div/>
                        <div className="bg-white white rounded-xl shadow-lg p-10 mt-20 ml-10 mr-10">
                            <h1 className="text-5xl font-bold ml-10 mb-5 text-[#122140]">
                                Find your way around the hospital
                            </h1>
                            <p className="text-lg ml-10 text-[#033F73]">
                                Use the kiosk to help you locate departments, services, and patient rooms quickly and easily.
                                <br/>
                                Helps you get where you need to be easily and stress free.
                            </p>
                        </div>
                    </div>

                    <div className="w-full max-w-sm pt-20 mr-20 mt-25">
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
                                                required/>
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
                </div>
            </div>
        </>
    );
};

export default LoginPage;