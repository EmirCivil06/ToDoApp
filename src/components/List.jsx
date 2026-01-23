export default function List({ items, renderItem, message = "No Items"}){
    if (!items || items.length === 0) {
        return <div>{message}</div>
    }

    return (
        <ul>
            {items.map((item) => (
                <li key={item.id}>{renderItem(item)}</li>
            ))}
        </ul>
    );
}