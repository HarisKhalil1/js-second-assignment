// bonus challenge

let grocerylist = []
grocerylist.push(prompt("grocery item1"))
grocerylist.push(prompt("grocery item2"))
grocerylist.push(prompt("grocery item3"))
let removegrocery = grocerylist.pop()
if(grocerylist.length === 0){
    console.log("Your basket is Empty")
}else if(grocerylist.length >= 5){
   console.log("Too many grocery")
}else{
    console.log(grocerylist)
}