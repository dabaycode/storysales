const ApiServiceConstructor = () => {
  const handleResponse = (data) => data.json;

  return {
    get: (url, params) => fetch(url, { ...params }).then(handleResponse),
    post: (url, params) => fetch(url, { ...params, method: 'POST' }).then(handleResponse),
    delete: (url, params) => fetch(url, { ...params, method: 'DELETE' }).then(handleResponse),
    put: (url, params) => fetch(url, { ...params, method: 'PUT' }).then(handleResponse),
    custom: (url, params) => fetch(url, params).then(handleResponse)
  };
};

export const ApiService = ApiServiceConstructor();
