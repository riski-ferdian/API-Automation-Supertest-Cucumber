import Ajv from "ajv";
import assert from "assert";

// const ajv = new Ajv({ allErrors: true });
const ajv = new Ajv();

export function validateJsonSchema(schema, data) {
  const validate = ajv.compile(schema);
  const isValid = validate(data);

  assert.strictEqual(
    isValid,
    true,
    `JSON Schema validation gagal:\n${JSON.stringify(validate.errors, null, 2)}`,
  );
}
