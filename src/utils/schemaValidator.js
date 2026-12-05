import Ajv from "ajv";
import assert from "node:assert/strict";

const ajv = new Ajv({ allErrors: true });

export function validateJsonSchema(schema, data) {
  const validate = ajv.compile(schema);
  const isValid = validate(data);

  assert.strictEqual(
    isValid,
    true,
    `JSON Schema validation gagal:\n${JSON.stringify(validate.errors, null, 2)}`,
  );
}
