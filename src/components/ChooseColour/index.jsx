import styles from './choose-colour.module.css';

const ChooseColour = ({colour, updateColour}) => {
    /* Button to set this colour as the favourite colour */
const handleClick = () => {
    updateColour(colour);
}

   return (
    <div className={styles[colour]}>
        <h2>I'm the colour {colour}</h2>
        <button onClick={handleClick}> Choose {colour} as favourite colour </button>
    </div>
    )
}


export default ChooseColour;