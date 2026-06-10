import { Button, Container, Flex, HStack, Link as ChakraLink, IconButton } from "@chakra-ui/react"
import { Link as RouterLink } from "react-router-dom"
import { CiSquarePlus } from "react-icons/ci";
import { useColorMode } from "./ui/color-mode";
import { LuMoon, LuPlus, LuSun } from "react-icons/lu";

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <Container maxW={"1140px"} bg={useColorMode("gray.100", "gray.900")}>
      <Flex
        h={16}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexDir={{
          base: "column",
          sm: "row"
        }}
      >
        <ChakraLink
          as={RouterLink}
          to="/"
          fontSize={{ base: "22px", sm: "28px" }}
          fontWeight="bold"
          textTransform="uppercase"
          textAlign="center"
          bgGradient="linear(to-r, #22d3ee, #3b82f6)"
          bgClip="text"
          color="transparent"
          display="inline-block"
        >
          Product Store
        </ChakraLink>
        <HStack alignItems={"center"}>
          <RouterLink to={"/create"}>
            <Button size={"sm"}><LuPlus /></Button>
          </RouterLink>
          <IconButton onClick={toggleColorMode} variant="outline" size="sm">
            {colorMode === "light" ? <LuSun /> : <LuMoon />}
          </IconButton>
        </HStack>
      </Flex>
    </Container>
  )
}
export default Navbar