import { useState } from 'react'
import styles from './header.module.css';
import Instructions from '../Instructions';
import InstructionButton from '../InstructionButton';

const Header = () => {
 const [pageTitle, setPageTitle] = useState("Colour Selector");
 const [subTitle, setSubTitle] = useState(null);
 const [showInstructions, setShowInstructions] = useState(false);

 const handleClick = () => { 
    
    setPageTitle(pageTitle === "Colour Selector" ? "Choose your favourite colour!" : "Colour Selector") 
    setSubTitle(subTitle ? null : "The world best colour selector app!")

 }

 const toggleInstructions = () => {
    setShowInstructions(!showInstructions);
 }

    return (
        <header className={styles.header}>
            <h1 className={styles.pageTitle}>{pageTitle}</h1>

            {subTitle ? <h2 className={styles.subTitle}>{subTitle}</h2> : <p>We need a better subtitle...</p>}

            <button className={styles.button} onClick={handleClick}>Click me!</button>
            <InstructionButton displayInstructions={showInstructions} updateFunction={setShowInstructions}/>

            {/*<button className={styles.button} onClick={() => setPageTitle("Choose your favourite colour!")}>Click me!</button>
            {pageTitle === "Colour Selector" ? <p>Hello!</p> : <p>Goodbye!</p>} 
            {!subTitle && <p>Subtitle doesn't has a value</p>} 

            <button className={styles.button} onClick={toggleInstructions}>Show Instructions</button> */}
            {showInstructions && <Instructions />}
            
        </header>
    )
}

export default Header;