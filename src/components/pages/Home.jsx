import { useEffect, useMemo, useState } from "react";
import { getLists } from "../../api/Api";
import ToDoItem from "../ToDoItem";

// Tarihi yaklaşan yapılacaklar
const getUpcomingTodos = (items, daysRange = 5) => {
  // Bugünü referans al
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Girilen aralıktaki en sonraki tarihe göre son tarih
  const endDate = new Date(today);
  endDate.setDate(today.getDate() + daysRange);
  const upcomingTodos = [];
  // items içerisinde yer alan bütün elementler arasında bugün ve 5 gün sonrası arası olan yapılacaklaı ayıkla
  items.forEach((list) => {
    list.todos.forEach((todo) => {
      const dueDate = new Date(todo.due);
      dueDate.setHours(0, 0, 0, 0);
      if (dueDate >= today && dueDate <= endDate) {
        upcomingTodos.push({ ...todo, listName: list.listName, dueDate });
      }
    });
  });
  // Yaklaşan yapılacakları erkenden gece doğru sırala ve döndür
  return upcomingTodos.sort((a, b) => a.dueDate - b.dueDate);
};

const createDateRange = (daysRange = 4) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dates = {};
  for (let i = 0; i <= daysRange; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const key = d.toLocaleDateString("tr-TR");
    dates[key] = [];
  }
  return dates;
};

// Yapılacakları tarihlerine göre gruplandır
const groupTodosByDate = (todos, daysRange = 4) => {
  const grouped = createDateRange(daysRange);

  todos.forEach((todo) => {
    const key = todo.dueDate.toLocaleDateString("tr-TR");
    if (grouped[key]) {
      grouped[key].push(todo);
    }
  });

  return grouped;
};

// Home sayfası
export default function Home() {
  // Api katmanına gelen verinin çekilmesi
  const [data, setData] = useState({ items: [] });
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getLists();
        setData({ items: response.data });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);
  // Tarihlerine göre gruplanmış bütün yapılacaklar
  const groupedTodos = useMemo(() => {
    // useMemo parametre olarak aldığı gereklilik değiştiğinde geri döndürülen değeri değiştirir
    const upcoming = getUpcomingTodos(data.items);
    return groupTodosByDate(upcoming);
  }, [data.items]);

  // Sayfanın renderlanması
  return (
    <>
      <div className="page-default">
        <h2 className="text-center"><b>Önümüzdeki 5 Gün İçinde Yapılacaklar</b></h2>
        <div className="grid grid-cols-5">
          {Object.keys(groupedTodos).length === 0 ? (
            <p>Yaklaşan görev yok</p>
          ) : (
            Object.entries(groupedTodos).map(([dateStr, todos]) => (
              <div key={dateStr} style={{ marginBottom: "2rem" }}>
                <h3>{dateStr}</h3>
                {todos.length === 0 ? (
                  <p><small><b>Yapılacak birşey yok</b></small></p>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1rem",
                    }}
                  >
                    {todos.map((todo) => (
                      <ToDoItem
                        key={`${todo.listName}-${todo.id}`}
                        content={`[${todo.listName}] ${todo.taskName}`}
                        done={todo.done}
                        dueDate={todo.due}
                        className="todo-item"
                      />
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
