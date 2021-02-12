const ApiServiceConstructor = () => {
  const handleResponse = (data) => data.json;

  return {
    get: (url, params) => fetch(url, { ...params }).then(handleResponse),
    post: (url, params) => fetch(url, { method: 'POST', ...params }).then(handleResponse),
    delete: (url, params) => fetch(url, { method: 'DELETE', ...params }).then(handleResponse),
    put: (url, params) => fetch(url, { method: 'PUT', ...params }).then(handleResponse),
    custom: (url, params) => fetch(url, params).then(handleResponse)
  };
};

export const ApiService = ApiServiceConstructor();
