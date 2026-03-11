const InstructionButton = ({displayInstructions, updateFunction}) => {  // showInstructions, setShowInstructions is the updateFunction
    const handleClick = () => {
        updateFunction(!displayInstructions) // setShowInstructions(!showInstructions)
    }
    return (
        <button  onClick={handleClick}>
            Show Instructions
        </button>
    )
}

export default InstructionButton;