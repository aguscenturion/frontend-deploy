const API_URL = import.meta.env.VITE_API_URL;

export const httpClient = async (route, method = "GET", body = null) => {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`${API_URL}${route}`, options);

  return res;
};

// export const httpClient = async (
//   url,
//   method = "GET",
//   body = null,
//   token = null
// ) => {
//   if (token) {
//     headers["Authorization"] = `Bearer ${token}`;
//   }

//   const options = {
//     method,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }),
//     },
//   };

//   if (body) {
//     options.body = JSON.stringify(body);
//   }

//   const res = await fetch(url, options);

//   return res;
// };
