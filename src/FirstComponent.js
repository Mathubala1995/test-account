
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';



function FirstComponent() {


  const state = useSelector(state => state)
  const dispatch = useDispatch();


  useEffect(() => {
    dispatch({ type: 'EXAMPLESAGA' })
  }, [])

console.log("state", state.example.dataList)


  return (
    <div>
      <h2>Posts</h2>
      {state.example?.dataList?.map((post) => (
        <div key={post.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <small>User ID: {post.userId}</small>
        </div>
      ))}
    </div>
  )
}

export default FirstComponent