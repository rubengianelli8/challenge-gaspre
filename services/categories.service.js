import categories from "../data/fake-data.json" assert { type: "json" };
const categoriesServices = {
  getAllCategories: () => {
    return categoriesServices._getCategoryPaths(categories);
  },

  /**Recursively builds paths for all categories and subcategories */
  _getCategoryPaths: (categories, path = []) => {
    let paths = [];
    categories.forEach((category) => {
      const newPath = [...path, category.name];
      if (category.subcategories && category.subcategories.length > 0) {
        paths = paths.concat(
          categoriesServices._getCategoryPaths(category.subcategories, newPath)
        );
      } else {
        paths.push(newPath.join("/"));
      }
    });
    return paths;
  },

  getCategoryById: function (id) {
    return categoriesServices._searchCategory(categories, id);
  },

  /**Recursively searches for a category by ID */
  _searchCategory: (categories, id) => {
    for (const category of categories) {
      if (category.id === id) return category;
      if (category.subcategories && category.subcategories.length > 0) {
        const found = categoriesServices._searchCategory(
          category.subcategories,
          id
        );
        if (found) return found;
      }
    }
    return null;
  },
};

export default categoriesServices;
