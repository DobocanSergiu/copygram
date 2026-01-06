import styles from './Post.module.css'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import postPicture from "../../assets/bliss.jpg";
import heartIcon from "../../assets/heart.png";
import commentIcon from "../../assets/chat.png";
import trashIcon from "../../assets/trash.png";
import heartIconLiked from "../../assets/heartLiked.png";
import CommentModal from "../Feed/CommentModal.jsx";
import {useState} from "react";
import TrashModal from "./TrashModal.jsx";
function Post()
{


    const [nrLikes, setNrLikes] = useState(68);
    const [postLiked, setPostLiked] = useState(false);

    const [commentModal, setCommentModal] = useState(false);
    const [trashModal, setTrashModal] = useState(false);
    function likedPost()
    {
        setNrLikes(nrLikes+1)
        setPostLiked(true);

    }
    function unlikedPost()
    {
        setNrLikes(nrLikes-1)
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


    return (<>
        <div className={styles.wrapper}>
            <div className={styles.header}>
                    <img className={styles.profilePicture}></img>
                    <div className={styles.posterName}>Poster Name</div>
                </div>
                <div className={styles.imageContainer}>
                    <img
                    className={styles.image} src={postPicture}/>
                </div>
                <div className={styles.interactionBar}>
                    {postLiked==false && <img src={heartIcon} className={styles.interactionBarIcons} onClick={likedPost} />}
                    {postLiked==true &&<img src={heartIconLiked} className={styles.interactionBarIcons} onClick={unlikedPost}/> }{nrLikes}
                    <img src={commentIcon} className={styles.interactionBarIcons} onClick={handleOpenCommentModal}/>68
                    <img src={trashIcon} className={styles.interactionBarIcons} onClick={handleOpenTrashModal}></img>

                    {commentModal && <CommentModal onClose={handleCloseCommentModal} />}
                    {trashModal && <TrashModal  onYes={handleCloseTrashModal} onNo={handleCloseTrashModal}/>}
                </div>
                <div className={styles.description}>This is a post descrition</div>
            </div>

        <NavigationBar></NavigationBar>
     </>)

}
export default Post;