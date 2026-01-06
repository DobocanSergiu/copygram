import styles from "./Search.module.css";
import NavigationBar from "../NavigationBar/NavigationBar.jsx";
import SearchUser from "./SearchUser.jsx";
function Search() {

    return(<>
    <div className={styles.wrapper}>
        <div className={styles.title}>
            Search Users
        </div>
        <input placeholder="search" className={styles.searchBox}>
        </input>
        <SearchUser name="Bozo" imgSrc="https://www.w3schools.com/tags/img_girl.jpg"></SearchUser>
        <SearchUser name="Bozo" imgSrc="https://www.w3schools.com/tags/img_girl.jpg"></SearchUser>
        <SearchUser name="Bozo" imgSrc="https://www.w3schools.com/tags/img_girl.jpg"></SearchUser>
    </div>
        <NavigationBar></NavigationBar>
    </>);
}
export default Search;