import categories_ from "../data/fake-data.json" assert { type: "json" };
const categoriesServices = {
  getAllCategories: () => {
    const categories = categories_;
    const allPaths = categoriesServices._getCategoryPaths(categories);
    console.log(allPaths);
  },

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
};

categoriesServices.getAllCategories();
export default categoriesServices;
