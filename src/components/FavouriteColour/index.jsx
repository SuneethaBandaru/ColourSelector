import styles from './favourite-colour.module.css';

const FavouriteColour = ({ colour }) => {
    return (
        <div className={styles.favouriteColour}> 
            <h3>Your favourite colour is</h3>     
            <h2 className={styles.result}>{colour}</h2>
        </div>
    )
}       

export default FavouriteColour;