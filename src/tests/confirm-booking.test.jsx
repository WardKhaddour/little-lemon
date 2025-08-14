import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ConfirmedBooking } from '../components/confirm-booking'

// Mock localStorage
beforeEach(() => {
  jest.clearAllMocks()
  Storage.prototype.getItem = jest.fn()
})

describe('ConfirmedBooking', () => {
  it('renders booking details from localStorage', () => {
    const mockData = {
      date: '2025-08-25',
      time: '18:30',
      guests: '3',
      occasion: 'Anniversary',
    }
    localStorage.getItem.mockReturnValueOnce(JSON.stringify(mockData))

    render(
      <MemoryRouter>
        <ConfirmedBooking />
      </MemoryRouter>
    )

    expect(screen.getByText('Anniversary')).toBeInTheDocument()
    expect(screen.getByText('18:30')).toBeInTheDocument()
    expect(screen.getByText('3 people')).toBeInTheDocument()
  })

  it('formats date correctly', () => {
    const mockData = {
      date: '2025-12-01',
      time: '17:00',
      guests: '2',
      occasion: 'Birthday',
    }
    localStorage.getItem.mockReturnValueOnce(JSON.stringify(mockData))

    render(
      <MemoryRouter>
        <ConfirmedBooking />
      </MemoryRouter>
    )

    // Expected format: Month Day, Year
    expect(screen.getByText('December 1, 2025')).toBeInTheDocument()
  })

  it('uses "person" when guests is 1', () => {
    const mockData = {
      date: '2025-09-10',
      time: '19:00',
      guests: '1',
      occasion: 'Engagement',
    }
    localStorage.getItem.mockReturnValueOnce(JSON.stringify(mockData))

    render(
      <MemoryRouter>
        <ConfirmedBooking />
      </MemoryRouter>
    )

    expect(screen.getByText('1 person')).toBeInTheDocument()
  })
})
