function InputContainer({addIngredientsHandler, textOnInput, setTextOnInput}) {
    return (
        <form onSubmit={addIngredientsHandler}>
          <div className="input-con">
            <input
              type="text"
              placeholder="eg. pizza"
              className="input"
              value={textOnInput}
              onChange={(E) => setTextOnInput(E.target.value)}
            />
            <button className="input-btn">+ Add Ingredient</button>
          </div>
        </form>
    )
}

export default InputContainer;