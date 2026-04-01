import { Outlet } from "react-router"
import { Navbar } from "../components/Navbar"
import { Container } from "@mui/material"

const RootLayout = () => {
    return (
        <Container maxWidth={false} disableGutters>
            <Navbar />
            <Outlet />
        </Container>
    )
}

export { RootLayout }