function evaluateRPN(input) {
  /* remove leading and trailing space for order
   * split string by " "
   * returns an array with values such as ["1", "2", "+" (...) ]
  */
  let Instructions = input.split(" ")

  // if only 1 number / expression in stack OR all are numbers, EXIT.
  if (
    Instructions.length == 1 
    || Instructions.every(Number)) { return input }

  // initialize our 'Stack'
  let Stack = []

  // start reading Instructions
  for (let i = 0; i < Instructions.length; i++) {
    let item = Instructions[i]

    // if item is a number, add to Stack
    if (+item) {
      Stack.push(+item)
    } else {
      // if we find an operator, get last two items in Stack, and remove them
      // from everything else, leaving the tail to carry over.
      // everything after from what we read from the instructions.
      const head = Stack.slice(0, -2).join(" ")
      const a = Stack.at(-2)
      const b = Stack.at(-1)
      const tail = Instructions.slice(i+1).join(" ")
      
      const operation = {
        get "+"() {return a+b},
        get "-"() {return a-b},
        get "x"() {return a*b},
        get "*"() {return a*b},
        get "/"() {return a/b},
        get "^"() {return Math.pow(a, b)},
        get "max"() {return Math.max(a, b)},
        get "min"() {return Math.min(a, b)},

        get "abs"() {return `${a} ${Math.abs(b)}`},

        get "%"() {return a%b},
      }
      if (operation[item] == undefined) {
        return new Error(`${head && head+" "}${a} ${item} ${b} ${tail} | operator ${item} doesn't make sense`)
      }
      return evaluateRPN(`${head && head+" "}${operation[item]}${tail && " "+tail}`)
    }
  }
}

//console.log(evaluateRPN("2 5 ^"))
console.log(evaluateRPN("-4 10 min"))
//console.log(evaluateRPN("-7.2 -2 %"))
//console.log(evaluateRPN("3 4 + 5 6 + *"))