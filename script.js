let arr = [1, 3, 5, 7, 10, 5, 100]
let evenCount = []
let oddCount = []
let obj = {
    sum: 0,
    average: 0,
    max: 0,
    min: 0,
    evenCount: 0,
    oddCount: 0,
    primes: []
}




function analyzeNumbers(numbers){
    //calculates sum of array
    for(let i = 0; i < numbers.length; i++){
        obj.sum += numbers[i]
    }

    // calculates average of array
    obj.average = obj.sum / numbers.length
    if(obj.average || obj.average == null || 0){
        obj.average = "avg is non calulatable"
    }
    

    // gets the max
    obj.max = Math.max(...numbers)

    // gets the min
    obj.min = Math.min(...numbers)

    // gets the odd and even counts

    for(let i = 0; i < numbers.length; i++){
        if(numbers[i] % 2 == 0){
            evenCount.push(numbers[i])
        }
        else if (numbers[i] % 2 == 1){
            oddCount.push(numbers[i])
        }
        else{
            console.log("odd and even counts error")
        }
    }
    obj.oddCount = oddCount.length
    obj.evenCount = evenCount.length

    // gets prime numbers from array

}


analyzeNumbers(arr)
console.log(obj)