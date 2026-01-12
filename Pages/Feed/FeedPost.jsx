import styles from './FeedPost.module.css'
import {useEffect, useState} from "react";
import CommentModal from "./CommentModal.jsx";
import {redirect, useNavigate} from "react-router-dom";
function FeedPost(props) {


    let [data, setData] = useState(props.propData);
    let [image, setImage] = useState(null);
    let [posterName, setPosterName] = useState();
    let navigate = useNavigate();

    useEffect(()=> {

        const requestOptions= {
            method:'GET',
            headers:{"Authorization":"Bearer "+localStorage.getItem('token')}
        }

        fetch(`http://localhost:8828/posts/pictures?post_id=${data.id}`,requestOptions).then(res => res.blob()).then(blob=>{const imageUrl = URL.createObjectURL(blob); setImage(imageUrl)}).catch(error => console.log(error));


},[])

    useEffect(()=>{

        fetch(`http://localhost:8890/api/users/get_user_by_id?user_id=${data.user_id}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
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
            <div className={styles.header}>
                <div className={styles.posterName} onClick={()=>{navigate(`/profile?id=${data.user_id}`)}}>{posterName}</div>
            </div>
            <div className={styles.imageDiv}>
                <img
               className={styles.image}
               src={image} onClick={()=>navigate(`/post?id=${data.id}`)}/></div>
            <div className={styles.interactionBar}>
            </div>
            <div className={styles.postDescription}>{data.description}</div>
        </div>
    );

}
export default FeedPost;