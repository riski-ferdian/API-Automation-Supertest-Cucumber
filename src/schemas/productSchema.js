export const searchProductSchema = {
  type: "object",
  properties: {
    products: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "number" },
          title: { type: "string" },
          description: { type: "string" },
          category: { type: "string" },
          price: { type: "number" },
          discountPercentage: { type: "number" },
          rating: { type: "number" },
          stock: { type: "number" },
          tags: {
            type: "array",
            items: { type: "string" },
          },
          sku: { type: "string" },
          thumbnail: { type: "string" },
          images: {
            type: "array",
            items: { type: "string" },
          },
        },
        required: [
          "id",
          "title",
          "description",
          "category",
          "price",
          "rating",
          "stock",
          "thumbnail",
          "images",
        ],
      },
    },
    total: { type: "number" },
    skip: { type: "number" },
    limit: { type: "number" },
  },
  required: ["products", "total", "skip", "limit"],
};
