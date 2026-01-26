import { useEffect, useState } from "react";
import { getLists } from "../../api/Api";
import List from "../List";
import ToDoItem from "../ToDoItem"

export default function Todos() {
  const [data, setData] = useState({items: []})  
  useEffect(() => {
    const fetchData = async () => {
        try {
            const response = await getLists();
            setData({items: response.data});
            console.log(response)
        } catch (error){
            console.error(error);      
        }
    }
    fetchData();
  }, [])

  return (
    <>
    <div className="bg"></div>
      <div className="page-default">
        <div className="text-lg">
         {data.items.map((list) => (
          <div key={list.listId}>
            <h1 className="text-2xl">{list.listName}</h1>
              <List
              items={list.todos}
              renderItem={(todo) => (
                <ToDoItem
                  content={todo.taskName}
                  done={todo.done}
                  dueDate={todo.due}
                />
              )}
              message={`No tasks in ${list.listName}`}
            />
          </div>
         ))}
        </div>
        </div>
    </>
  );
}
