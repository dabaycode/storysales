export const getDifferences = (obj1: any, obj2: any) => {
  const differences = {};

  for (const key in obj1) {
    if (typeof obj1[key] === 'object' && typeof obj2[key] === 'object') {
      const nestedDifferences = getDifferences(obj1[key], obj2[key]);
      if (Object.keys(nestedDifferences).length > 0) {
        // @ts-ignore
        differences[key] = nestedDifferences;
      }
    } else if (!Object.is(obj1[key], obj2[key])) {
      // @ts-ignore
      differences[key] = obj2[key];
    }
  }

  return differences;
};
