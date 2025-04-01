import {FormEvent, useState} from "react";

const LoginPage = () => {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    function storeInformation(username:string, password:string) {
        localStorage.setItem(username, password);
    }

    function isValidUser(username:string, password:string) {
        return localStorage.getItem(username) === password;
    }

    function successfullyLogIn(username:string) {
        localStorage.setItem('username', username);
        alert("Logged In as " + username);

    }

    function loginFailed() {
        setUsername('');
        setPassword('');
        alert("Incorrect Password");
    }

    function handleSubmit(e:FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!localStorage.getItem(username)) {
            storeInformation(username, password);
        }
        if (isValidUser(username, password)) {
            successfullyLogIn(username);
        }
        else {
            /*Incorrect Password*/
            loginFailed();
        }

    }

    return (
        <>
            <a href={"/"}>Back</a>
        <h1 className="font-bold text-xl pb-4">Login Page</h1>
            <form onSubmit={handleSubmit}>
                <input type={"text"} value={username} onChange={(e) => setUsername(e.target.value)} placeholder={"Username"}/>
                <br/>
                <input type={"password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={"Password"}/>
                <br/>
                <input type={"submit"} value={"Log In"}/>
            </form>
        </>
    )

};

export default LoginPage;