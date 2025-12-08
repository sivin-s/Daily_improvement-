// const arr = [4,3,2,1,-2,3,-4] // O(n^2) // O(1)
// const n = arr.length;
// for(let i=0;i<n;i++){
//     for(let j=0;j<n;j++){
//         if(arr[j+1] < arr[j]){
//             let tmp = arr[j];
//             arr[j] = arr[j+1]
//             arr[j+1] = tmp;
//         }
//     }
// }

// console.log(arr)

const arr = [4,3,2,1,-2,3,-4] // O(n^2) // O(1)
const n = arr.length;
let swapped;
for(let i=0;i<n;i++){
    swapped=false;
    for(let j=0;j<n;j++){
        if(arr[j+1] < arr[j]){
            let tmp = arr[j];
            arr[j] = arr[j+1]
            arr[j+1] = tmp;
            swapped= true
        }
    }
    if(!swapped){
        break;
    }
}

console.log(arr)





