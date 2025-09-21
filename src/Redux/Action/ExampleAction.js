import axios from 'axios'



// export async function apiCall() {

//   console.log("action called")
//   return await axios.get('https://jsonplaceholder.typicode.com/posts' )
// }


export async function apiCall2(){
  return  await axios.get('http://localhost:2001/some/api')
}


