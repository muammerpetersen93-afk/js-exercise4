// TODO: Create a function that validates user input
function validateUsername(username) {
    if (!username || username.trim() === "") {
        return "Error: Username cannot be empty."
    } else if (username.trim().length < 3) {
        return "Error: Username must be at least 3 characters long."
    } else {
        return "Valid username!"
    }
}
console.log(validateUsername(""))
console.log(validateUsername("MP"))
console.log(validateUsername("muammer"))
// TODO: Create a function that demonstrates multiple error types
try{
    let result = someUndefinedFunction()
    
} catch (error) {
    console.error("An error occurred:", error.message)
} finally {
    console.log("Execution completed.")
    if (typeof result === "undefined") {
        console.log("Result is undefined due to an error.")
    }
}
// TODO: Create a collection of helper functions for string manipulation
const stringHelper = {
    toUpperCase: function(str) {
        if (typeof str !== "string") {
            throw new Error("Input must be a string.")
        }
        return str.toUpperCase()
    }
}
console.log(stringHelper.toUpperCase("hello"))
console.log(stringHelper.toUpperCase(123))
const stringHelper2 = {
    toLowerCase: function(str) {
        if (typeof str !== "string") {
            throw new Error("Input must be a string.")
        }
        return str.toLowerCase()
    }
}
console.log(stringHelper2.toLowerCase("WORLD"))
console.log(stringHelper2.toLowerCase(123))
const stringHelper3 = {
    capitalize: function(str) {
        if (typeof str !== "string") {
            throw new Error("Input must be a string.")
        }
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
    }
}
console.log(stringHelper3.capitalize("hello"))
console.log(stringHelper3.capitalize(123))
// TODO: Create helper functions for array operations
// Here are some helper functions for array operations:
const arrayHelper = {
    sum: function(arr) {
        if (!Array.isArray(arr)) {
            throw new Error("Input must be an array.")
        }
        return arr.reduce((acc, val) => acc + val, 0)
    }
}
console.log(arrayHelper.sum([1, 2, 3, 4, 5]))   