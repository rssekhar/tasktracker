import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Pages/Home";
import NoPageFound from "./components/Pages/NoPageFound";
import Header from "./components/Header";
import AddTask from "./components/Tasks/AddTask";
import { useState, createContext } from "react";

export const StatusCountContext = createContext()


export default function App() {
  const [count, setCount] = useState({
    all_tasks: 0,
    completed_tasks: 0,
    pending_tasks: 0,
    deleted_tasks: 0
  })
  // console.log(count)

  const store = {
    count,
    setCount
  }
  return (
    <>
      <StatusCountContext.Provider value={store}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route index element={<Home />} />
            <Route path="/tasks" element={<AddTask />} />
            <Route path="*" element={<NoPageFound />} />

          </Routes>
        </BrowserRouter>
      </StatusCountContext.Provider>

    </>
  )
}