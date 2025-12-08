const arr=[5,12,3,-5,53,-9];


const sort = (arr)=>{  //T-> O(n log n)  //S-> O(n)
  if(arr.length <=1 ){
    return arr;
  }
  const middle = Math.floor(arr.length/2)
  const left =  sort(arr.slice(0,middle))
  const right= sort(arr.slice(middle))
  console.log('l >>>',left)
  console.log('r >> ', right)
  return merge(left,right)
}

const merge = (left, right)=>{
    const tmp=[]
    let i=0;
    let j=0
   while(i < left.length && j < right.length){
        if(left[i] <= right[j]){
            tmp.push(left[i])
            i++;
        }else{
            tmp.push(right[j])
            j++;
        }
   }
//    console.log(tmp)
   return [...tmp,...left.slice(i),...right.slice(j)]
}

console.log(sort(arr))