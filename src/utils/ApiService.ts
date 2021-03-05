type ParamsType = {
  headers?: object;
  body?: any;
  [key: string]: any;
};

type RequestParamsType = {
  url: string;
  params?: ParamsType;
};

type MakeRequestParamsType = { url: string; params?: ParamsType; method: string };

const ApiServiceConstructor = () => {
  let token: null | string = null;

  const getHeaders = () => ({
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  });

  const makeRequest = async ({ url, params = {}, method }: MakeRequestParamsType) => {
    const response = await fetch(url, {
      ...params,
      headers: {
        ...params.headers,
        ...getHeaders()
      },
      method
    });

    // 200-299
    if (response.ok) {
      const { data, error } = await response.json();

      if (error) {
        throw new Error(error);
      }
      return data;
    }
    return `Ошибка HTTP: ${response.status}`;
  };

  const getRequest = async ({ url, params }: RequestParamsType) =>
    makeRequest({ url, params, method: 'GET' });
  const postRequest = async ({ url, params }: RequestParamsType) =>
    makeRequest({ url, params, method: 'POST' });
  const deleteRequest = async ({ url, params }: RequestParamsType) =>
    makeRequest({ url, params, method: 'DELETE' });
  const putRequest = async ({ url, params }: RequestParamsType) =>
    makeRequest({ url, params, method: 'PUT' });

  return {
    // setters
    setToken: (newToken: string) => {
      token = newToken;
    },

    // requests
    get: getRequest,
    post: postRequest,
    put: putRequest,
    delete: deleteRequest
  };
};

export const ApiService = ApiServiceConstructor();
