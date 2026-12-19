function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this,args);
    }, wait);
  };
}

function apiCall(query) {
  console.log("Fetching result for: ", query);
}

const debounceApiCall = debounce(apiCall, 300);

debounceApiCall("r");
debounceApiCall("re");
debounceApiCall("rea");
debounceApiCall("reac");
debounceApiCall("react");
