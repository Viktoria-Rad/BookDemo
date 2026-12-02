import { Route, Routes } from 'react-router'
import LoginPage from './pages/LoginPage.jsx'
import RequireAuth from './auth/RequireAuth.jsx'
import LibraryLayout from './layouts/LibraryLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import BooksPage from './pages/BooksPage.jsx'
import LoansPage from './pages/LoansPage.jsx'
import AddBookPage from './pages/AddBookPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import BookDetailsPage from './pages/BookDetailsPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<LibraryLayout />}>
        <Route index element={<HomePage />} />
        <Route path='books'>
          <Route index element={<BooksPage />} />
          <Route element={<RequireAuth admin />} >
            <Route path='new' element={<AddBookPage />} />
          </Route>
          <Route path=':bookId' element={<BookDetailsPage />} />
        </Route>
        <Route path='login' element={<LoginPage />} />
        <Route element={<RequireAuth />} >
          <Route path='loans' element={<LoansPage />} />
        </Route>
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
