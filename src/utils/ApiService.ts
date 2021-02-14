const ApiServiceConstructor = () => {
  let token = null;
  const handleResponse = (data) => data.json;

  const getHeaders = () => ({
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  });

  return {
    // settings
    setToken: (newToken) => {
      token = newToken;
    },

    // requests
    get: (url, params) =>
      fetch(url, { ...params, ...getHeaders(), method: 'GET' }).then(handleResponse),
    post: (url, params) =>
      fetch(url, { ...params, ...getHeaders(), method: 'POST' }).then(handleResponse),
    delete: (url, params) =>
      fetch(url, { ...params, ...getHeaders(), method: 'DELETE' }).then(handleResponse),
    put: (url, params) =>
      fetch(url, { ...params, ...getHeaders(), method: 'PUT' }).then(handleResponse)
  };
};

export const ApiService = ApiServiceConstructor();
