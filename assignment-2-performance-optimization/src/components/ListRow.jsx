import { memo } from "react";

function ListRow({ index, style, items }) {
  const item = items[index];

  return (
    <div className="list-row" style={style}>
      <span className="list-row-id">#{item.id}</span>
      <span className="list-row-title">{item.title}</span>
      <span className="list-row-category">{item.category}</span>
      <span className="list-row-price">${item.price.toFixed(2)}</span>
    </div>
  );
}

export default memo(ListRow);
