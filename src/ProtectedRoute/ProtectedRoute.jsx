// import React from 'react'
// import { Navigate } from 'react-router-dom'

// function getCookie(name) {
//   const value = `; ${document.cookie}`
//   const parts = value.split(`; ${name}=`)
//   if (parts.length === 2) return parts.pop().split(';').shift()
//   return null
// }

// export default function ProtectedRoute({ children }) {
//     const sessionId = localStorage.getItem("sessionId");
//   if (sessionId) {
//     return children
//   } else {
//     return <Navigate to="/" />
//   }
// }

import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  // نجيب بيانات المستخدم من localStorage ونحولها من نص لكائن
  const userDataJSON = localStorage.getItem("user");
  const userData = userDataJSON ? JSON.parse(userDataJSON) : null;

  // نفحص وجود uid أو username داخل result للدلالة على تسجيل دخول ناجح
  const isLoggedIn = userData?.result?.uid && userData?.result?.username;

  if (isLoggedIn) {
    // المستخدم مسجل دخول
    return children;
  } else {
    // إزالة بيانات المستخدم في حالة عدم وجود جلسة
    localStorage.removeItem("user");
    return <Navigate to="/" replace />;
  }
}

