const BASE_URL = "http://localhost:7070/api/";
const LOGIN_ENDPOINT = "auth/login";
const REGISTER_ENDPOINT = "auth/register";
const TOKEN_KEY = "jwt";
const USERNAME = "username";

function handleHttpErrors(response) {
  if (!response.ok) {
    return response
      .json()
      .then((body) =>
        Promise.reject({ status: response.status, message: body.msg }),
      );
  }
  return response.json();
}

function handleAuthError(err) {
  if (err.status === 401) {
    logout();
    window.location.href = "/login";
  }
  return Promise.reject(err);
}

const register = (username, email, password) => {
  const options = makeOptions("POST", false, {
    username: username,
    email: email,
    password: password,
  });
  const registerURL = `${BASE_URL}${REGISTER_ENDPOINT}`;

  return fetch(registerURL, options)
    .then((response) => handleHttpErrors(response))
    .then((data) => {
      setToken(data.token);
      setUsername(data.username);
    });
};

const login = (email, password) => {
  const options = makeOptions("POST", false, {
    email: email,
    password: password,
  });
  const logInUrl = `${BASE_URL}${LOGIN_ENDPOINT}`;

  return fetch(logInUrl, options)
    .then(handleHttpErrors)
    .then((data) => {
      setToken(data.token);
      setUsername(data.username);
    });
};

const fetchData = (endpoint) => {
  const options = makeOptions("GET", true);
  const url = `${BASE_URL}${endpoint}`;

  return fetch(url, options)
  .then((response) => handleHttpErrors(response))
  .catch(handleAuthError);
};

const sendData = (method, endpoint, body) => {
  const options = makeOptions(method, true, body);
  return fetch(BASE_URL + endpoint, options).then((response) =>
    handleHttpErrors(response))
  .catch(handleAuthError);
};

const makeOptions = (method, addToken, body) => {
  var opts = {
    method: method,
    headers: {
      "Content-type": "application/json",
      Accept: "application/json",
    },
  };
  if (addToken && loggedIn()) {
    opts.headers["Authorization"] = `Bearer ${getToken()}`;
  }
  if (body) {
    opts.body = JSON.stringify(body);
  }
  return opts;
};

const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

const setUsername = (username) => {
  localStorage.setItem(USERNAME, username);
};

const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

const getUsername = () => {
  return localStorage.getItem(USERNAME);
};

const loggedIn = () => {
  if (getToken() === null) {
    return false;
  }
  return true;
};

const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USERNAME);
};

const facade = {
  makeOptions,
  setToken,
  getToken,
  register,
  loggedIn,
  login,
  logout,
  fetchData,
  getUsername,
  setUsername,
  sendData,
};

export default facade;
