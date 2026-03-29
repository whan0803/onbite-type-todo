import './App.css'
import Editer from './components/Editer';
import React, { useContext, useEffect, useReducer, useRef, useState } from 'react'
import TodoItem from './components/TodoItem';
import { Todo } from './types';

type Action = | {
  type: 'CREATE',
  data: {
    id: number;
    content: string;
  }
} | {
  type: 'DELETE',

    id: number;

}


function reducer (state : Todo[], action: Action) {
    switch(action.type) {
        case 'CREATE': {
          return [...state, action.data]
        }
          case 'DELETE': {
            return state.filter((it) => it.id !== action.id);          }
    }
}

export const TodoStateContext = React.createContext<Todo[] | null>(null);
export const TodoDispatchContext =React.createContext<{
  onClickAdd: (text: string) => void;
  onClickDelete: (id: number) => void;
} | null>(null);

export function useTodoDispatch() {
  const dispatch = useContext(TodoDispatchContext);
  if(!dispatch) throw new Error("TodoDispatch에 문제");
  return dispatch
}


function App() {

  const [todos, dispatch] = useReducer(reducer, []);


  const idRef = useRef(0);

  const onClickDelete = (id: number) => {

      dispatch({
        type: "DELETE",
        id: id,
      })
  }



  const onClickAdd = (text: string) => {

    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current++,
        content: text,
      }
    })
  }

  useEffect(() => {
    console.log(todos);
  },[todos])



  return (
    <div className="App">
      <h1>Todo</h1>
      <TodoStateContext value={todos}>
        <TodoDispatchContext value={{
          onClickAdd,
          onClickDelete
        }}>

       
      <Editer   />
      <div>
        {
          todos.map((todo) => (
            <div >
              <TodoItem key={todo.id} {...todo} />
            </div>
          ))
        }
      </div>
       </TodoDispatchContext>
</TodoStateContext>
    </div>
  )
}

export default App
