import styles from './Comment.module.css'
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
function Comment(props){


    const [posterName, setPosterName] = useState("");

    const navigate = useNavigate()
    useEffect(()=>{

        let token = localStorage.getItem('token');
        fetch(`http://localhost:8890/api/users/get_user_by_id?user_id=${props.poster}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .then(data => {setPosterName(data.username)})
            .catch(err => console.error(err));

    },[])
    return (
        <div className={styles.wrapper}>
            {/**<img className={styles.profileImage}></img>**/}
        <div className={styles.textBox}>
            <div className={styles.posterName} onClick={()=>navigate(`/profile?id=${props.poster}`)}>{posterName}</div>
            <div className={styles.commentText}>{props.text}</div>
        </div>
    </div>);

}
export default Comment;