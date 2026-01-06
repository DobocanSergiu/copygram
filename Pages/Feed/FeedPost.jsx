import styles from './FeedPost.module.css'
import heartIcon from "../../assets/heart.png";
import heartIconLiked from "../../assets/heartLiked.png";
import commentIcon from "../../assets/chat.png";
import {useState} from "react";
import CommentModal from "./CommentModal.jsx";
function FeedPost(props) {

    const [nrLikes, setNrLikes] = useState(props.likes);
    const [postLiked, setPostLiked] = useState(false);

    const [openModal, setOpenModal] = useState(false);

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
    function handleOpenModal()
    {
        setOpenModal(true);
    }

    function handleCloseModal()
    {
        setOpenModal(false);
    }
    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <img className={styles.profilePicture}></img>
                <div className={styles.posterName}>{props.posterName}</div>
            </div>
            <div className={styles.imageDiv}>
                <img
               className={styles.image}
               src={props.imgSrc}/></div>
            <div className={styles.interactionBar}>
                {postLiked==false && <img src={heartIcon} className={styles.interactionBarIcons} onClick={likedPost} />}
                {postLiked==true &&<img src={heartIconLiked} className={styles.interactionBarIcons} onClick={unlikedPost}/> }{nrLikes}
                <img src={commentIcon} className={styles.interactionBarIcons} onClick={handleOpenModal}/>{props.comments}
                {openModal && <CommentModal onClose={handleCloseModal} />}
            </div>
            <div className={styles.postDescription}>{props.description}</div>
        </div>
    );

}
export default FeedPost;