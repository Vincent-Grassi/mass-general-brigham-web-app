import { FormEvent, startTransition, useState } from 'react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, redirect, useNavigate } from 'react-router-dom';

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

    function successfullyLogIn(username: string) {
        localStorage.setItem('username', username);
        alert('Logged In as ' + username);
        navigate('/');
    }

    function loginFailed() {
        setPassword('');
        alert('Incorrect Password');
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
        if (isValidUser(username, password)) {
            successfullyLogIn(username, navigate);
        } else {
            /*Incorrect Password*/
            loginFailed();
        }
    }

    return (
        <>
            <div className={'flex min-h-svh w-full items-center justify-center p-6 md:p-10'}>
                <div className="w-full max-w-sm">
                    <Card>
                        <CardHeader className="text-2xl">Log In</CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit}>
                                <div className="flex flex-col gap-6">
                                    <div className="grid gap-2">
                                        <Input
                                            type={'text'}
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            placeholder={'Username'}
                                        />
                                        <br />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-6">
                                    <div className="flex items-center">
                                        <Input
                                            type={'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder={'Password'}
                                        />
                                    </div>
                                </div>
                                <br />
                                <div>
                                    <Button type={'submit'} className="w-full">
                                        Log In
                                    </Button>
                                    <a href={'/'}>
                                        <Button
                                            className="w-full"
                                            variant="destructive"
                                            type={'button'}
                                        >
                                            Cancel
                                        </Button>
                                    </a>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
};

export default LoginPage;
