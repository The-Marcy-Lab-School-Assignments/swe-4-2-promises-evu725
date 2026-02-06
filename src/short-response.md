# Short Response Questions

## Question 1: Promise States

What are the three states of a Promise? For each state, explain what it represents and which Promise method (`.then()` or `.catch()`) is used to handle it.

**Your Answer:**
The three states of a Promise:
* Pending: The function is in its initial state of the operation, before it has completed or failed. 
* Resolved: The function completed successfully and returned a result. The `then()` handles handle the resolved state of a Promise.
* Rejected: The function failed to complete and returned an error or reason for failure. The `catch()` handles the rejected state of a Promise.


## Question 2: Callback Hell vs. Promise Chaining

Explain why deeply nested callbacks (callback hell) are problematic, and describe how Promise chaining with `.then()` solves this problem.

**Your Answer:**
Deeply nested callbacks are problematic because they make code hard to read, hard to maintain, and difficult to debug when multiple asynchronous operations depend on each other. Promise chaining with `then()` solves this by avoiding nested callbacks and creating a readable sequence.


## Question 3: Error Handling with `.catch()`

If you have a chain of three `.then()` calls followed by a single `.catch()`, and the second `.then()` throws an error, what happens? Why is this behavior useful?

**Your Answer:**
The first `.then()` runs when the promise succeeds. The second `.then()` throws an error, which causes the `.catch()` to receive the error. The third `.then()` is skipped because the error is passed directly to the `.catch()`.

This is useful because one `.catch()` at the end can catch errors from any `.then()` in the chain, making error handling easier.
