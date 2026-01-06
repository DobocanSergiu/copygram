import styles from './Connections.module.css'
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import ConnectionsUser from "./ConnectionsUser.jsx";
import React from "react";
function Connections()
{
    const [selectOption, setSelectOption] = React.useState("Followers");

    function handleSelectFollowersOption()
    {
        setSelectOption("Followers");
    }

    function handleSelectFollowingOption()
    {
        setSelectOption("Following");
    }
    return (
    <>
    <div className={styles.wrapper}>
        <div className={styles.title}>
            Connections
        </div>
        <div className={styles.followersFollowingMenu}>
            {selectOption!="Followers" && <div className={styles.followersMenuOption} onClick={handleSelectFollowersOption}>Followers</div>}
            {selectOption=="Followers" && <div className={styles.followersMenuOption} onClick={handleSelectFollowersOption} style={{textDecoration:'underline'}}>Followers</div>}
            {selectOption!="Following" && <div className={styles.followingMenuOption} onClick={handleSelectFollowingOption}>Following </div>}
            {selectOption=="Following" && <div className={styles.followersMenuOption} onClick={handleSelectFollowingOption} style={{textDecoration:'underline'}}>Following</div>}
        </div>
        <ConnectionsUser imageSrc="https://blog.logomyway.com/wp-content/uploads/2017/01/nba-logo-design.jpg" name="Cool User 123"></ConnectionsUser>


    </div>
    <NavigationBar></NavigationBar>
    </>);

}
export default Connections;