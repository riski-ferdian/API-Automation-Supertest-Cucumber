import { Then } from "@cucumber/cucumber";
import { validateJsonSchema } from "../../src/utils/schemaValidator.js";
import { searchProductSchema } from "../../src/schemas/productSchema.js";
import { allCartsSchema } from "../../src/schemas/cartSchema.js";

const schemas = {
  searchProduct: searchProductSchema,
  allCarts: allCartsSchema,
  // next schema
};

Then(
  "the response should match the {string} JSON schema",
  function (schemaName) {
    const selectedSchema = schemas[schemaName];
    if (!selectedSchema) {
      throw new Error(
        `Schema "${schemaName}" belum didaftarkan di schemaSteps.js!`,
      );
    }

    validateJsonSchema(selectedSchema, this.response.body);
  },
);
