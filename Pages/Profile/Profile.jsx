import styles from "./Profile.module.css";
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import {useEffect, useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import PostCell from "./PostCell.jsx";
function Profile(){
    let [following, setFollowing] = useState(false)
    let [username, setUsername] = useState("");
    let [followersCount, setFollowersCount] = useState(-1);
    let [followingCount,setFollowingCount] = useState(-1);
    let [postsList,setPostsList] = useState([]);
    const [searchParams] = useSearchParams();
    let navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem("token");
        const userId = searchParams.get("id");

        fetch(`http://localhost:8890/api/users/get_user_by_id?user_id=${userId}`, {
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
            .then(data => {setFollowingCount(data.following_count);setFollowersCount(data.followers_count);setUsername(data.username)})
            .catch(err => console.error(err));



        fetch(`http://localhost:8890/api/follows/following?user_id=${localStorage.getItem("userId")}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }).then(response => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        })
            .then(data => {const alreadyFollows = data.some(item =>Number(item.id)===Number(userId));
                setFollowing(alreadyFollows);})
            .catch(err => console.error(err));

    }, []);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userId = searchParams.get("id");

        const requestOptions = {
            method: "GET",
            headers: {"Authorization": "Bearer " + token},
        }
        fetch(`http://localhost:8828/posts/users?user_id=${userId}`,requestOptions).then(response => response.json()).then(data=>{console.log(data.posts);setPostsList(data.posts)})

    }, []);

    function handleFollowButton() {

        const token = localStorage.getItem("token");
        const userId = searchParams.get("id");

        fetch(`http://localhost:8890/api/follows/follow_user`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({user_id_to_follow: userId}),
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .then(data => {console.log(data);setFollowing(true)})
            .catch(err => console.error(err));


    }

    function handleUnfollowButton() {

        const token = localStorage.getItem("token");
        const userId = searchParams.get("id");

        fetch(`http://localhost:8890/api/follows/unfollow_user`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({user_id_to_unfollow: userId}),
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .then(data => {console.log(data);setFollowing(false)})
            .catch(err => console.error(err));
    }

    return (

        <>
            <div className={styles.wrapper}>


                    <div className={styles.topHalf}>
                        <img className={styles.profileImage}/>
                        <div>
                            <div className={styles.userName}>{username}</div>
                            <div className={styles.profileInformation}>
                                <div className={styles.postsBlock}>
                                    <div>{postsList.length}</div>
                                    <div>Posts</div>
                                </div>
                                <div className={styles.followersBlock} onClick={()=>navigate(`/connections?id=${searchParams.get("id")}`)}>
                                    <div>{followersCount}</div>
                                    <div>Followers</div>
                                </div>
                                <div className={styles.followingBlock} onClick={()=>navigate(`/connections?id=${searchParams.get("id")}`)}>
                                    <div>{followingCount}</div>
                                    <div>Following</div>
                                </div>
                            </div>
                        </div>
                    </div>

                <div className={styles.buttonGrid}>
                    {(searchParams.get("id") !== localStorage.getItem("userId")) && following===false && <div className={styles.followButton} onClick={handleFollowButton}>Follow</div>}
                    {following===true && <div className={styles.followButton} onClick={handleUnfollowButton} style={{backgroundColor:'#3c3c3c'}}>Unfollow</div>}

                </div>
                <div className={styles.postsGrid}>
                    {postsList.map((post, ) => <PostCell postId={post.id} post={post} />)}
                </div>

            </div>
            <NavigationBar></NavigationBar>
        </>
    );
}
export default Profile;