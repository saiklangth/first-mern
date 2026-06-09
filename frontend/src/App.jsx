import { Box, Button } from "@chakra-ui/react"
import { Route, Router } from "react-router-dom"

const App = () => {
  return (
    <Box minH={"100vh"}>
      {/* Navbar */}
      <Router>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
      </Router>
    </Box>
  )
}
export default App