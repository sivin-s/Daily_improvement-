const arr=[5,12,3,-5,53,-9];

function sort(arr){  // T-> O(n log n), S-> O(n)
 if(arr.length <=1 ) return arr
  const pivot = arr[arr.length-1] //  values compare with pivot value
  const left=[];
  const right=[];
  for(let i=0;i<arr.length-1;i++){
    if(arr[i]>pivot){
        right.push(arr[i])
    }else{
        left.push(arr[i])
    }
  }
  return [...sort(left),pivot,...sort(right)]
}
console.log(sort(arr))