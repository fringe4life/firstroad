const requireIncluded = <T>(value: T | null, relation: string): T => {
  if (value === null) {
    throw new Error(`Missing required included relation: ${relation}`);
  }
  return value;
};

export { requireIncluded };
