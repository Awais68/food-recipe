export async function fetchRecipes() {
  const res = await fetch('https://dummyjson.com/recipes');
  if (!res.ok) {
    throw new Error('Failed to fetch recipes');
  }
  const data = await res.json();
  return data.recipes;
}

export async function fetchRecipeById(id: string) {
  const res = await fetch(`https://dummyjson.com/recipes/${id}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch recipe with id ${id}`);
  }
  const data = await res.json();
  return data;
}
