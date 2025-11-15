import restaurants from "../mock/restaurants";
import items from "../mock/items";

const api = {
  get: (url) => {
    // Admin restaurants
    if (url === "/admin/restaurants") {
      return Promise.resolve({ data: { restaurants } });
    }

    // Admin items
    if (url === "/admin/items") {
      return Promise.resolve({ data: items });
    }

    // Menu page for user
    if (url.startsWith("/items")) {
      const params = new URLSearchParams(url.split("?")[1]);
      const restaurantId = params.get("restaurant");
      const menuItems = items.filter((i) => i.restaurant === restaurantId);
      return Promise.resolve({ data: menuItems });
    }

    // User restaurants page
    if (url === "/user/restaurants") {
      return Promise.resolve({ data: { restaurants } });
    }

    return Promise.resolve({ data: [] });
  },

  post: (url, data) => {
    console.log("Mock POST:", url, data);
    return Promise.resolve({ data: { success: true, token: "mock-token" } });
  },

  delete: (url) => {
    console.log("Mock DELETE:", url);
    return Promise.resolve({ data: { success: true } });
  },
};

export default api;
