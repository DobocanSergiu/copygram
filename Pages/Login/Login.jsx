import styles from './Login.module.css'
import {useNavigate} from "react-router-dom";
import {useState} from "react";

function Login()
{

    let navigate=useNavigate();

    const [inputUsername,setInputUsername] = useState("");
    const [inputPassword, setInputPassword] = useState("");
    const [errorOccured,setErrorOccured] = useState(false);
    function handleLoginButton()
    {
        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: inputUsername,password: inputPassword }),
        };
        fetch("http://localhost:8890/api/auth/login", requestOptions)
            .then(response => response.json())
            .then(data => {
                localStorage.setItem("loggedIn", "true");
                localStorage.setItem("userId", data.user_id);
                localStorage.setItem("token", data.token);
                navigate("/feed");
            })
            .catch(err => {console.error(err); setErrorOccured(true); });


    }
    return (<>
        <div className={styles.wrapper}>
            <div className={styles.centeringDiv}>
            <div className={styles.title}>CopyGram</div>
            <input type="text" placeholder="username" className={styles.textInputField} onChange={(e)=>setInputUsername(e.target.value)}></input>
            <input type="text" placeholder="password" className={styles.textInputField} onChange={(e)=>setInputPassword(e.target.value)}></input>
            <button className={styles.loginButton} onClick={handleLoginButton}>Login</button>
                {errorOccured && <span style={{color:'red'}}>An error occurred</span>}
            <a href="/register" className={styles.signUpLink}>Don't have an account? Sign Up</a>
            </div>

        </div>

            </>);
}
export default Login;