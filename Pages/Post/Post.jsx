import styles from './Post.module.css'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import heartIcon from "../../assets/heart.png";
import commentIcon from "../../assets/chat.png";
import trashIcon from "../../assets/trash.png";
import heartIconLiked from "../../assets/heartLiked.png";
import CommentModal from "../Feed/CommentModal.jsx";
import {useEffect, useState} from "react";
import TrashModal from "./TrashModal.jsx";
import {useNavigate, useSearchParams} from "react-router-dom";
function Post()
{


    const [postLiked, setPostLiked] = useState(false);

    const [commentModal, setCommentModal] = useState(false);
    const [trashModal, setTrashModal] = useState(false);

    const [searchParam] = useSearchParams()

    const [postData, setPostData] = useState({});
    const [postImage, setPostImage] = useState();
    const [posterName, setPosterName] = useState("");
    const [posterId, setPosterId] = useState();

    const navigate = useNavigate();

    useEffect(() => {
        let token= localStorage.getItem("token");
        let postId=searchParam.get("id");

        let requestOptions = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
        fetch(`http://localhost:8828/posts/metadata?post_id=${postId}`, requestOptions).then(response => response.json()).then(data=>{setPostData(data);}).catch(error => console.log(error));

    },[])

    useEffect(()=>{

        let token= localStorage.getItem("token");
        let requestOptions = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
        fetch(`http://localhost:8828/posts/pictures?post_id=${postData.post_id}`,requestOptions).then(response => response.blob()).then(blob=>{const imageUrl = URL.createObjectURL(blob); setPostImage(imageUrl)}).catch(error => console.log(error));

        let requestOptions2 = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
        fetch(`http://localhost:8890/api/users/get_user_by_id?user_id=${postData.user_id}`,requestOptions2).then(response=>response.json()).then((data)=>{setPosterName(data.username);setPosterId(data.id)}).catch(error => console.log(error));


    },[postData])


    function likedPost()
    {
        let token= localStorage.getItem("token");
        let postId=searchParam.get("id");
        let requestOptions = {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
        fetch(`http://localhost:8828/posts/likes?post_id=${postId}`,requestOptions).catch(error => console.log(error));

        setPostLiked(true);

    }
    function unlikedPost()
    {
        let token= localStorage.getItem("token");
        let postId=searchParam.get("id");
        let requestOptions = {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
        fetch(`http://localhost:8828/posts/likes?post_id=${postId}`,requestOptions).catch(error => console.log(error));

        setPostLiked(false)
    }
    function handleOpenCommentModal()
    {
        setCommentModal(true);
    }
    function handleCloseCommentModal()
    {
        setCommentModal(false);
    }

    function handleOpenTrashModal()
    {
        setTrashModal(true)

    }
    function handleCloseTrashModal()
    {
        setTrashModal(false)
    }

    function handleDeletePost()
    {

        const requestOptions = {
            method: "DELETE",
            headers: {
                "Authorization":`Bearer ${localStorage.getItem("token")}`,
            }
        }
        fetch(`http://localhost:8828/posts?post_id=${searchParam.get("id")}`, requestOptions)
            .then((response) => response.text())
            .then((result) => {console.log(result);navigate('/feed')})
            .catch((error) => console.error(error));
    }


    return (<>
        <div className={styles.wrapper}>
            <div className={styles.header}>
                    <div className={styles.posterName} onClick={()=>navigate(`/profile?id=${postData.user_id}`)}>{posterName}</div>
                </div>
                <div className={styles.imageContainer}>
                    <img
                    className={styles.image} src={postImage}/>
                </div>
                <div className={styles.interactionBar}>
                    {postLiked==false && <img src={heartIcon} className={styles.interactionBarIcons} onClick={likedPost} />}
                    {postLiked==true &&<img src={heartIconLiked} className={styles.interactionBarIcons} onClick={unlikedPost}/> }{postData.likes_count}
                    <img src={commentIcon} className={styles.interactionBarIcons} onClick={handleOpenCommentModal}/>{postData.comments?.length || 0}
                {posterId==localStorage.getItem("userId") &&<img src={trashIcon} className={styles.interactionBarIcons} onClick={handleOpenTrashModal}></img>}

                    {commentModal && <CommentModal onClose={handleCloseCommentModal} />}
                    {trashModal && <TrashModal  onYes={handleDeletePost} onNo={handleCloseTrashModal}/>}
                </div>
                <div className={styles.description}>{postData.description}</div>
            </div>

        <NavigationBar></NavigationBar>
     </>)

}
export default Post;