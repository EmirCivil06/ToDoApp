export default function ToDoItem({ content, done = false, dueDate = '', className="" }) {
  const formattedDate = new Date(dueDate).toLocaleString('tr-TR',{
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
      <div className={className}>
        <h3 style={{ textDecoration: done ? "line-through" : "none" }}>
          {content}
        </h3>
        <small>Son Tarih: {formattedDate}</small>
      </div>
  );
}
