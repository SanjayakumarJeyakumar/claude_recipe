import { Fragment, useState } from "react";
import Recipe from "./Recipe";
import Ing from "./Ing";
import InputContainer from "./InputContainer";


function Main() {
  const [ingredients, setIngredients] = useState(["all the main spices", "pasta", "ground beef", "tomato paste"]);
  const [textOnInput, setTextOnInput] = useState("");
  const [showRecipe, setShowRecipe] = useState(false);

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
        <InputContainer addIngredientsHandler={addIngredientsHandler} textOnInput={textOnInput} setTextOnInput={setTextOnInput} />
          {ingredients.length !==0 && (
            <>
                <Ing ingredients={ingredients} setShowRecipe={setShowRecipe} />
                <Recipe showRecipe={showRecipe} />
            </>
          )}
         </div>
    </Fragment>
  );
}

export default Main;
