import { Route, Routes } from "react-router"
import { RootLayout } from "./layouts/RootLayout"
import { Rome } from "./pages/Rome"
import { FirstTriumvirate } from "./pages/firstTriunvirate/FirstTriumvirate"
import { TriumvirDetails as GaiusJuliusCaesar } from "./pages/firstTriunvirate/CaesarDetails"
import { FirstTriumvirateCarousel } from "./pages/firstTriunvirate/FirstTriumvirateCarousel"
import { AnotherPersons } from "./pages/persons/AnotherPersons"
import { Suspense } from "react"
import { CircularProgress } from "@mui/material"
import { Battles } from "./pages/battles/Battles"
import { SecondTriumvirate } from "./pages/secondTriumvirate/SecondTriumvirate"
import { SecondTriumvirateCarousel } from "./pages/secondTriumvirate/SecondTriumvirateCarousel"
import { PersonDetails } from "./pages/persons/PersonDetails"
import { BattleDetails } from "./pages/battles/BattleDetails"

function App() {
  return (
    <Routes>
      <Route path='/' element={<RootLayout />}>
        <Route index element={<Rome />} />
        <Route path='/FirstTriumvirate' element={<FirstTriumvirate />}>
          <Route index element={<FirstTriumvirateCarousel />} />
          <Route path="GaiusJuliusCaesar" element={<GaiusJuliusCaesar />} />
        </Route>
        <Route path='/SecondTriumvirate' element={<SecondTriumvirate />}>
          <Route index element={<SecondTriumvirateCarousel />} />
        </Route>
        <Route path="/Another" element={
          <Suspense fallback={<CircularProgress />}>
            <AnotherPersons />
          </Suspense>
        } />
        <Route path="/person/:id" element={
          <Suspense fallback={<CircularProgress />}>
            <PersonDetails />
          </Suspense>
        } />
        <Route path="/Battles" element={<Battles />} />
        <Route path="/battle/:id" element={
          <Suspense fallback={<CircularProgress />}>
            <BattleDetails />
          </Suspense>
        } />
      </Route>
    </Routes>
  );
}

export { App }
