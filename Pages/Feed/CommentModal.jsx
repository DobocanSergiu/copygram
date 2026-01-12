import styles from './CommentModal.module.css'
import Comment from "./Comment.jsx";
import {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
function CommentModal({onClose})
{

    const [commentList, setCommentList] = useState([]);
    const [commentInput, setCommentInput] = useState("");
    const [searchParam] =useSearchParams()
    useEffect(() => {
        let token= localStorage.getItem("token");
        let postId=searchParam.get("id");

        let requestOptions = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
        fetch(`http://localhost:8828/posts/metadata?post_id=${postId}`, requestOptions).then(response => response.json()).then(data=>{setCommentList(data.comments)}).catch(error => console.log(error));

    },[])

    function postComment() {
        const requestOptions = {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: "string",
                post_id: `${searchParam.get("id")}`,
                user_id: "string",
                text: `${commentInput}`,
                likes_count: 8554
            })
        }

        fetch('http://localhost:8828/posts/comments', requestOptions)
            .then(() => window.location.reload())
            .catch(error => console.error('Error posting comment:', error));
    }

    return (<>
            <div className={styles.modal}>
                <div className={styles.overlay}>
                    <div className={styles.modalContent}>
                        <div className={styles.scrollableArea}>
                            <button className={styles.closeButton} onClick={onClose}>
                                ✕
                            </button>
                        <div className={styles.title}>Comments</div>
                            {commentList.map((comment)=>(<Comment text={comment.text} poster={comment.user_id}/>))}
                        </div>
                        <input type="text" placeholder="Comment..." className={styles.inputComment} onChange={(e)=>setCommentInput(e.target.value)}></input>
                        <button className={styles.postButton} onClick={postComment}>Post</button>
                    </div>
                </div>
            </div>
        </>);

}
export default CommentModal;