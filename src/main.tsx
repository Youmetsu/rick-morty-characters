import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter, Route, Routes} from 'react-router'
import {MainLayout} from './layouts/MainLayout/MainLayout.tsx'
import {CharacterInfoPage, CharactersListPage, NotFound} from './pages'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import './main.css'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route
                        path='/'
                        element={<CharactersListPage />}
                    />
                    <Route
                        path='/character/:id'
                        element={<CharacterInfoPage />}
                    />

                    <Route
                        path='*'
                        element={<NotFound />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    </StrictMode>
)
