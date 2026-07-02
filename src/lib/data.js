export async function getCategories() {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const data = await res.json();
  return data.data;
}
export async function getNewsByCategoriesId({ categoriesId }) {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${categoriesId}`,
  );
  const data = await res.json();
  return data.data;
}
export async function newsDetelsById(news_id) {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/${news_id}`,);
  const data = await res.json();
  return data.data[0];
}
