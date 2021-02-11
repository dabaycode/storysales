type ParamsType = {
  length?: number;
  isStrings?: boolean;
  postfix?: string;
};

export const getArrayOfNumbers = ({ length = 0, isStrings = false, postfix = '' }: ParamsType) => {
  if (length === 0) {
    return [];
  }

  const rawArray = new Array(length).fill(0);

  return rawArray.map((item, index) => {
    if (isStrings) {
      const numberAsString = index < 10 ? `0${index}` : index;

      return postfix ? `${numberAsString} ${postfix}` : numberAsString;
    }
    return item;
  });
};
