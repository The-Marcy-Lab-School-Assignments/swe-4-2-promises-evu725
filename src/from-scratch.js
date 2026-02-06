const resolvedWrapper = (value) => {
  return Promise.resolve(value);
};

// resolvedWrapper(10);
// // Returns: Promise { 10 }

// resolvedWrapper('hello');
// // Returns: Promise { 'hello' }

// resolvedWrapper('hello').then(console.log);
// // Logs: hello

const rejectedWrapper = (errorMessage) => {
  // creates an error object
  const error = new Error(errorMessage);
  return Promise.reject(error);
};

// rejectedWrapper('Something went wrong')
//   .catch((err) => {
//     console.log(err.message);
//     // Logs: Something went wrong
//   });

const handleResolvedPromise = (promise) => {
  return promise.then((value) => {
    // log original value
    console.log(value); 
    // return value as uppercase
    return value.toUpperCase();
  });
}
// const greetingPromise = Promise.resolve('hello world');

// const loudPromise = handleResolvedPromise(greetingPromise);
// // Logs: hello world

// loudPromise.then(console.log);
// // Logs: HELLO WORLD

const handleResolvedOrRejectedPromise = (promise) => {
  return promise
    .then((message) => {
      console.log(message);
      return message.toUpperCase();
    })
    .catch((error) => {
      console.log(`Your error message was: ${error.message}`);
      console.log(error);
      return null;
    });
}

const pauseForMs = (ms) => {
};

module.exports = {
  resolvedWrapper,
  rejectedWrapper,
  handleResolvedPromise,
  handleResolvedOrRejectedPromise,
  pauseForMs,
};
