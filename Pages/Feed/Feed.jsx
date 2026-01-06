import styles from './Feed.module.css'
import settingsIcon from '../../assets/settings.png'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import FeedPost from "./FeedPost.jsx";
import {useNavigate} from "react-router-dom";
import {useState} from "react";
function Feed() {

    let navigate= useNavigate();

    return (
        <>
        <div className={styles.wrapper}>
        <div className={styles.title}>
            <span>CopyGram</span>
            <img src={settingsIcon} className={styles.settingsIcon} onClick={()=>navigate("/settings")} ></img>
        </div>

            <FeedPost posterName="Cool Poster123" imgSrc="https://static.politico.com/dims4/default/aa6cbc8/2147483647/resize/1160x/quality/90/?url=https%3A%2F%2Fstatic.politico.com%2Fc3%2Fe1%2F3aaaa1cb4d3899b13fa2872dcefd%2Fgettyimages-964668972.jpg" likes={66} comments={55} description="This is a cool description. Hello" ></FeedPost>
            <FeedPost posterName="Cool Poster123" imgSrc="https://static.politico.com/dims4/default/aa6cbc8/2147483647/resize/1160x/quality/90/?url=https%3A%2F%2Fstatic.politico.com%2Fc3%2Fe1%2F3aaaa1cb4d3899b13fa2872dcefd%2Fgettyimages-964668972.jpg" likes={66} comments={55} description="This is a cool description." ></FeedPost>
            <FeedPost posterName="Cool Poster123" imgSrc="https://static.politico.com/dims4/default/aa6cbc8/2147483647/resize/1160x/quality/90/?url=https%3A%2F%2Fstatic.politico.com%2Fc3%2Fe1%2F3aaaa1cb4d3899b13fa2872dcefd%2Fgettyimages-964668972.jpg" likes={66} comments={55} description="This is a cool description. Hello" ></FeedPost>
            <FeedPost posterName="Cool Poster123" imgSrc="https://static.politico.com/dims4/default/aa6cbc8/2147483647/resize/1160x/quality/90/?url=https%3A%2F%2Fstatic.politico.com%2Fc3%2Fe1%2F3aaaa1cb4d3899b13fa2872dcefd%2Fgettyimages-964668972.jpg" likes={66} comments={55} description="This is a cool description. Hello" ></FeedPost>
            <NavigationBar></NavigationBar>

        </div>
        </>
    )

}
export default Feed;