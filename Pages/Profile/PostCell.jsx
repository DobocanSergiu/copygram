import styles from "./Profile.module.css";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";

function PostCell(props) {

    const navigate=useNavigate();
    const [postImage, setPostImage] = useState(null);

    useEffect(()=>{
    const requestOptions= {
        method:'GET',
        headers:{"Authorization":"Bearer "+localStorage.getItem('token')}
    }

    fetch(`http://localhost:8828/posts/pictures?post_id=${props.postId}`,requestOptions).then(res => res.blob()).then(blob=>{const imageUrl = URL.createObjectURL(blob); setPostImage(imageUrl)}).catch(error => console.log(error));
    },[])
    return (
        <div onClick={()=>navigate(`/post?id=${props.postId}`)} className={styles.postCell}><img style={{width:'100%',height:'100%',objectFit:"cover",display:"block"}}  src={postImage}/></div>
    )

}
export default PostCell;
