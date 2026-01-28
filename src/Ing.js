function Ing({ingredients, setShowRecipe}) {
    return (<>
        <div className="ing-con">
                <h1>Ingredients on hand : </h1>
                <ul className="ing-ul">
                  {ingredients.map((e, i) => (
                    <li className="ing-li" key={i}>
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
              {ingredients.length >= 4 && (
                  <div className="get-recipe-container">
                    <div>
                      <h3>Ready for a recipe?</h3>
                      <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button onClick={() => setShowRecipe(true)}>Get a recipe</button>
                  </div>)}
                  </>
    )
}

export default Ing;