import styles from './Feed.module.css'
import settingsIcon from '../../assets/settings.png'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import FeedPost from "./FeedPost.jsx";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
function Feed() {

    let navigate= useNavigate();
    let [postsList, setPostsList] = useState([]);

    useEffect(()=>{

        const requestOptions = {
            method: "GET",
            headers:{"Authorization": "Bearer " + localStorage.getItem("token")}

        }
        fetch('http://localhost:8828/posts/random?posts_count=100',requestOptions).then(response => response.json()).then((data) => {console.log(data);setPostsList(data)}).catch(err => console.error(err));



    },[])
    return (
        <>
        <div className={styles.wrapper}>
        <div className={styles.title}>
            <span>CopyGram</span>
            <img src={settingsIcon} className={styles.settingsIcon} onClick={()=>navigate("/settings")} ></img>
        </div>

            {postsList.map((post)=>(<FeedPost propData={post} />))}
            <NavigationBar></NavigationBar>

        </div>
        </>
    )

}
export default Feed;