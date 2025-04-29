import { FormEvent, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { getAllAssignedTasks } from '@/components/backend/assigned.ts';
import { toast } from 'sonner';

//admin username and password
const adminUsername: string = 'admin';
const adminPassword: string = 'admin';

const LoginPage: () => JSX.Element = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    function storeInformation(username: string, password: string): void {
        localStorage.setItem(username, password);
    }

    function isValidUser(username: string, password: string): boolean {
        return localStorage.getItem(username) === password;
    }

    async function successfullyLogIn(username: string): Promise<void> {
        localStorage.setItem('username', username);
        alert('Logged In as ' + username);
        try {
            const tasks = await getAllAssignedTasks();
            console.log(tasks);
            for (const task of tasks.data) {
                toast.success(`Task ${task.id}`);
            }
        } catch (error) {
            toast.error('Failed to locate task');
            console.log(error);
        }
        navigate('/');
    }

    function loginFailed(): void {
        setPassword('');
        alert('Incorrect Password');
    }

    function adminLogin(username: string): void {
        localStorage.setItem('username', username);
        localStorage.setItem('isAdminLoggedIn', 'true');
        alert('Logged In as Administrator');
        window.location.href = '/';
        alert('Logged In as Administrator.');
        navigate('/directory');
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>): void {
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

    function loginCanceled(): void {
        navigate('/');
    }

    return (
        <>
            <div className="flex flex-col items-center bg-[#F2F2F2] pt-14 pb-5">
                <div
                    className="w-full h-130 bg-cover bg-center relative shadow-lg flex justify-end items-center"
                    style={{
                        backgroundImage: `linear-gradient(to left, rgba(3, 63, 115, 0.7), transparent), url('/login-background.png')`,
                        backgroundRepeat: 'no-repeat',
                    }}
                >
                    <div className="w-full max-w-sm bg-white bg-opacity-90 p-6 rounded-lg shadow-lg mr-15">
                        <Card>
                            <CardHeader className="text-2xl">
                                Employee Log In
                                <p className="text-base text-gray-500 mt-1">
                                    Please contact your manager if you are having problems logging
                                    in.
                                </p>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit}>
                                    <div className="flex flex-col gap-6">
                                        <div className="grid gap-2">
                                            <Input
                                                type={'text'}
                                                placeholder={'Employee ID'}
                                                value={username}
                                                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                                    setUsername(e.target.value)
                                                }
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
                                                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                                    setPassword(e.target.value)
                                                }
                                                required
                                            />
                                        </div>
                                    </div>
                                    <br />
                                    <div>
                                        <Button
                                            className="w-30 cursor-pointer"
                                            variant="destructive"
                                            type={'button'}
                                            style={{ float: 'left' }}
                                            onClick={loginCanceled}
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            type={'submit'}
                                            className="w-30 cursor-pointer"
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
