import {HashRouter as Router, Route, Routes} from "react-router";
import Layout from "./components/Layout";
import {Account, Completed, Home, Important, Planned, Todos} from "./components/pages/INDEX"

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route element={<Layout/>}>
          <Route path="/all-todos" element={<Todos/>}/>
          <Route path="/" element={<Home/>}/>
          <Route path="/completed" element={<Completed/>}/>
          <Route path="/important" element={<Important/>}/>
          <Route path="/planned" element={<Planned/>}/>
          <Route path="/user" element={<Account/>}/>
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
