import { useState } from "react";
import Header from "../Header";
import FavouriteColour from "../FavouriteColour";
import styles from './colour-selector.module.css';
import ChooseColour from "../ChooseColour";

const ColourSelector = () => {
    const [favouriteColour, setFavouriteColour] = useState(null);

    return (
        <div className={styles[favouriteColour]}>
        <Header />
        { favouriteColour && <FavouriteColour colour={favouriteColour}  /> }

       <div className={styles.choiceContainer}>
            <ChooseColour colour="blue" updateColour={setFavouriteColour} />
            <ChooseColour colour="green" updateColour={setFavouriteColour} />
            <ChooseColour colour="orange" updateColour={setFavouriteColour} />
        </div> 

        {/* ChooseColour colour= "blue"
            ChooseColour for green
            ChooseColour for orange
        */}

        </div>
    )
}

export default ColourSelector;