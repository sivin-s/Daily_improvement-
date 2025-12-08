const arr=[5,12,3,-5,53,-9];
// [5,5,3,-5,53,-9]
// [12,5,3,-5,53,-9]  //curr value combine with  prev value
function insertionSort(arr){ // T-> O(n^2) S-> O(n)
   for(let i=1;i<arr.length;i++){
      const cur = arr[i];
      let j=i-1;
      while(j>=0 && arr[j]<cur){
        arr[i]= arr[j]
        j--;
      }
    arr[j+1]= cur
   }
   return arr
}

console.log(insertionSort(arr))