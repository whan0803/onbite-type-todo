import { ReactElement, useContext, useState } from "react";
import { TodoDispatchContext } from "../App";
import { useTodoDispatch } from "../App";


interface Props {

}

const Editer = (props: Props) => {

    const dispatch = useTodoDispatch();
      const [text, setText] = useState<string>("");

        const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  }

  const onClickButton = () => {
    dispatch.onClickAdd(text);
    setText("");
  }
    return(
        <div>
            <input type="text"value={text} onChange={onChangeInput} />
            <button onClick={onClickButton}>추가</button>
        </div>
    )
}

export default Editer