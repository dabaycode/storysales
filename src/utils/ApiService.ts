type RequestParamsType = {
  url: string;
  params?: {
    headers?: object;
    body?: any;
    [key: string]: any;
  };
};

const ApiServiceConstructor = () => {
  let token = null;

  const getHeaders = () => ({
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  });

  const makeRequest = async (url, params, method) => {
    const response = await fetch(url, { ...params, ...getHeaders(), method });

    // 200-299
    if (response.ok) {
      const { data, error } = await response.json();

      if (error) {
        console.log('error', error);
      }
      return data;
    }
    return `Ошибка HTTP: ${response.status}`;
  };

  const getRequest = async ({ url, params }: RequestParamsType) => makeRequest(url, params, 'GET');
  const postRequest = async ({ url, params }: RequestParamsType) =>
    makeRequest(url, params, 'POST');
  const deleteRequest = async ({ url, params }: RequestParamsType) =>
    makeRequest(url, params, 'DELETE');
  const putRequest = async ({ url, params }: RequestParamsType) => makeRequest(url, params, 'PUT');

  return {
    // setters
    setToken: (newToken) => {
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
