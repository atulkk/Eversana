const CATEGORIES = [
  "Electronics",
  "Groceries",
  "Furniture",
  "Clothing",
  "Books",
  "Toys",
  "Sports",
  "Beauty",
];

export function generateItems(count = 5000) {
  const items = [];

  for (let i = 1; i <= count; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    items.push({
      id: i,
      title: `${category} Item #${i}`,
      category,
      price: Math.round((5 + ((i * 37) % 495)) * 100) / 100,
    });
  }

  return items;
}
