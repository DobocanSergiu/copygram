import styles from "./Profile.module.css";
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import {useState} from "react";
function Profile(){
    let [following, setFollowing] = useState(false)

    function handleFollowButton() {

        setFollowing(true)
    }

    function handleUnfollowButton() {
        setFollowing(false)
    }

    return (

        <>
            <div className={styles.wrapper}>


                    <div className={styles.topHalf}>
                        <img className={styles.profileImage}/>
                        <div>
                            <div className={styles.userName}>Name</div>
                            <div className={styles.profileInformation}>
                                <div className={styles.postsBlock}>
                                    <div>10</div>
                                    <div>Posts</div>
                                </div>
                                <div className={styles.followersBlock}>
                                    <div>23</div>
                                    <div>Followers</div>
                                </div>
                                <div className={styles.followingBlock}>
                                    <div>667</div>
                                    <div>Following</div>
                                </div>
                            </div>
                        </div>
                    </div>

                <div className={styles.buttonGrid}>
                    {following==false && <div className={styles.followButton} onClick={handleFollowButton}>Follow</div>}
                    {following==true && <div className={styles.followButton}  onClick={handleUnfollowButton} style={{backgroundColor:'#3c3c3c'}}>Unfollow</div>}

                </div>
                <div className={styles.postsGrid}>
                    <div className={styles.postCell}>1</div>
                </div>

            </div>
            <NavigationBar></NavigationBar>
        </>
    );
}
export default Profile;