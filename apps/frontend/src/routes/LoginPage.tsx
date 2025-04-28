import { FormEvent, useState } from 'react';
import {API_ROUTES} from "common/src/constants.ts";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { useAuth} from "@/components/AuthContext.tsx";
import { getAllAssignedTasks } from '@/components/backend/assigned.ts';
import { toast } from 'sonner';

//admin username and password
const adminUsername: string = 'admin';
const adminPassword: string = 'admin';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    /**
     * Submits the login to authenticator to be approved
     * @param e takes the inputs from the username and password inputs
     */
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!username || !password) {
            alert('Please fill out the fields.');
            return;
        }
        try {
            await login(username, password);
            navigate('/about-us');
        }
        catch (err) {
            console.log(err);
            alert('Failed to login');
        }
    }

    /**
     * function to cancel login and go to home page
     */
    function loginCanceled() {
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
