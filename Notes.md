### V1

Use switch-case instead of a hashtable

```js
switch (item) {
  case "+":
    return evaluateRPN(`${head} ${a + b} ${tail}`)
    break;
  case "-":
    return evaluateRPN(`${head} ${a - b} ${tail}`)
    break;
  case "x":
  case "*":
    return evaluateRPN(`${head} ${a * b} ${tail}`)
    break;
  case "/":
    return evaluateRPN(`${head} ${a / b} ${tail}`)
    break;
  case "%":
    return evaluateRPN(`${head} ${a % b} ${tail}`)
  default:
    return `${head} ${a} ${item} ${b} ${tail} | Doesn't make sense`
    break;
}
```