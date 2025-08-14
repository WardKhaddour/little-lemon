import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { BookingForm } from '../components/book-form'

// Mock useNavigate
const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}))

// Mock localStorage
beforeEach(() => {
  jest.clearAllMocks()
  Storage.prototype.setItem = jest.fn()
})

describe('BookingForm', () => {
  it('renders the form with default values', () => {
    render(
      <MemoryRouter>
        <BookingForm />
      </MemoryRouter>
    )

    expect(screen.getByText(/Reserve Your Table/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Time/i)).toHaveValue('17:00')
    expect(screen.getByLabelText(/Number of Guests/i)).toHaveValue(null) // empty
    expect(screen.getByLabelText(/Occasion/i)).toHaveValue('Birthday')
  })

  it('updates inputs when changed', () => {
    render(
      <MemoryRouter>
        <BookingForm />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText(/Date/i), {
      target: { value: '2025-08-20' },
    })
    fireEvent.change(screen.getByLabelText(/Number of Guests/i), {
      target: { value: '4' },
    })
    fireEvent.change(screen.getByLabelText(/Time/i), {
      target: { value: '19:00' },
    })
    fireEvent.change(screen.getByLabelText(/Occasion/i), {
      target: { value: 'Anniversary' },
    })

    expect(screen.getByLabelText(/Date/i)).toHaveValue('2025-08-20')
    expect(screen.getByLabelText(/Number of Guests/i)).toHaveValue(4)
    expect(screen.getByLabelText(/Time/i)).toHaveValue('19:00')
    expect(screen.getByLabelText(/Occasion/i)).toHaveValue('Anniversary')
  })

  it('submits form and navigates when valid', () => {
    render(
      <MemoryRouter>
        <BookingForm />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText(/Date/i), {
      target: { value: '2025-08-20' },
    })
    fireEvent.change(screen.getByLabelText(/Number of Guests/i), {
      target: { value: '4' },
    })

    fireEvent.click(
      screen.getByRole('button', { name: /Confirm Reservation/i })
    )

    expect(localStorage.setItem).toHaveBeenCalledWith(
      'booking-info',
      expect.any(String)
    )
    expect(mockNavigate).toHaveBeenCalledWith('/confirm-booking')
  })

  it('does not navigate if guests field is empty', () => {
    render(
      <MemoryRouter>
        <BookingForm />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText(/Date/i), {
      target: { value: '2025-08-20' },
    })
    // guests left empty

    fireEvent.click(
      screen.getByRole('button', { name: /Confirm Reservation/i })
    )

    expect(mockNavigate).not.toHaveBeenCalled()
  })
})
