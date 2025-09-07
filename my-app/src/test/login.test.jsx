import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Login from '../pages/Login'
import { useAuthStore } from '../store/useStore'

beforeEach(() => {
  useAuthStore.getState().logout()
})

function renderWithRouter(ui) {
  return render(<BrowserRouter>{ui}</BrowserRouter>)
}

test('نمایش ارور ولیدیشن با ورودی نامعتبر', () => {
  renderWithRouter(<Login />)
  fireEvent.click(screen.getByRole('button', { name: /ورود/i }))
  expect(screen.getByText(/ایمیل معتبر نیست/i)).toBeInTheDocument()
  expect(screen.getByText(/حداقل ۶ کاراکتر/i)).toBeInTheDocument()
})


