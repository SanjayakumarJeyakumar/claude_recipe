import { Fragment, useState } from "react";

function Main() {
  const [ingredients, setIngredients] = useState([]);
  const [textOnInput, setTextOnInput] = useState("");

  function addIngredientsHandler(e) {
    e.preventDefault();
    if (textOnInput !== "") {
      setIngredients([...ingredients, textOnInput]);
      setTextOnInput("");
    }
  }

  return (
    <Fragment>
      <div className="main-con">
        {" "}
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
          </div>{" "}
        </form>
        <div className="ing-con">
          {ingredients.length !== 0 && (
            <>
              <h1>Ingredients on hand : </h1>
              <ul>
                {ingredients.map((e, i) => (
                  <li className="ing-li" key={i}>
                    {e}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </Fragment>
  );
}

export default Main;
