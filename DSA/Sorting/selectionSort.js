const arr = [4,3,2,1,-2,3,-9] // O(n^2) // O(1)

for(let i=0;i<arr.length;i++){
   let minIndex= i;
   for(let j=i+1;j<arr.length;j++){
      if(arr[j]< arr[minIndex]){
        minIndex = j;
      }
   }
   if(minIndex!==i){
     [arr[i],arr[minIndex]]=[arr[minIndex],arr[i]];
   }
}

console.log(arr)