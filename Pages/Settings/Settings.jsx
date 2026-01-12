import styles from'./Settings.module.css'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import {useState} from "react";

function Settings()
{

    const [email, setEmail] = useState("");
    const [emailSuccess, setEmailSuccess] = useState(false);
    const [password, setPassword] = useState("");
    const [passwordSuccess, setPasswordSuccess] = useState(false);
    const [username, setUsername] = useState("");
    const [usernameSuccess, setUsernameSuccess] = useState(false);
    function handleChangeEmail() {

        const requestOptions = {
            method:'PUT',
            headers:{"Content-Type":"application/json","Authorization":`Bearer ${localStorage.getItem('token')}`},
            body:JSON.stringify({"email":email})
        }
        fetch(`http://localhost:8890/api/users/update`, requestOptions).then(()=>{setEmailSuccess(true)}).catch(err=>{console.log(err)})

    }

    function handleChangeUsername() {
        const requestOptions = {
            method:'PUT',
            headers:{"Content-Type":"application/json","Authorization":`Bearer ${localStorage.getItem('token')}`},
            body:JSON.stringify({"username":username})
        }
        fetch(`http://localhost:8890/api/users/update`, requestOptions).then(()=>{setUsernameSuccess(true)}).catch(err=>{console.log(err)})


    }

    function handleChangePassword() {
        const requestOptions = {
            method:'PUT',
            headers:{"Content-Type":"application/json","Authorization":`Bearer ${localStorage.getItem('token')}`},
            body:JSON.stringify({"password":password})
        }
        fetch(`http://localhost:8890/api/users/update`, requestOptions).then(()=>{setPasswordSuccess(true)}).catch(err=>{console.log(err)})

    }

    return (<>
        <div className={styles.wrapper}>
            <div className={styles.title}>
                Settings
            </div>
            <div className={styles.options}>

                <span style={{fontSize:'1.5em'}}>Change Email</span>
                <input type="text" placeholder="Change email" className={styles.input} onChange={(e)=>setEmail(e.target.value)}></input>
                <button className={styles.submitButton} onClick={handleChangeEmail}>Confirm</button>
                {emailSuccess && <div style={{color:'green',fontSize:'1.5em'}}>Success</div>}

                <span style={{fontSize:'1.5em'}}>Change Username</span>
                <input type="text" placeholder="Change Username" className={styles.input} onChange={(e)=>setUsername(e.target.value)}></input>
                <button className={styles.submitButton} onClick={handleChangeUsername}>Confirm</button>
                {usernameSuccess && <div style={{color:'green',fontSize:'1.5em'}}>Success</div>}

                <span style={{fontSize:'1.5em'}}>Change Password</span>
                <input type="text" placeholder="Change Password" className={styles.input} onChange={(e)=>setPassword(e.target.value)}></input>
                <button className={styles.submitButton} onClick={handleChangePassword}>Confirm</button>
                {passwordSuccess && <div style={{color:'green',fontSize:'1.5em'}}>Success</div>}


            </div>

        </div>
        <NavigationBar></NavigationBar>
            </>);
}
export default Settings;