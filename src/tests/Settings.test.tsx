import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Settings from '../pages/Settings'

describe('Settings Page', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('renders the settings form with all fields', () => {
    render(<Settings />)

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/theme/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/language/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/enable email notifications/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/enable push notifications/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /save changes/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /reset/i })).toBeInTheDocument()
  })

  it('shows validation errors for empty required fields', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    const saveButton = screen.getByRole('button', { name: /save changes/i })
    await user.click(saveButton)

    await waitFor(() => {
      expect(screen.getByText(/full name is required/i)).toBeInTheDocument()
      expect(screen.getByText(/email is required/i)).toBeInTheDocument()
      expect(screen.getByText(/username is required/i)).toBeInTheDocument()
    })
  })

  it('shows validation error for invalid email', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    const emailInput = screen.getByLabelText(/email address/i)
    await user.type(emailInput, 'invalid-email')
    
    // Blur to trigger validation
    await user.tab()

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument()
    })
  })

  it('shows validation error for short username', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    const usernameInput = screen.getByLabelText(/username/i)
    await user.type(usernameInput, 'abc')
    
    // Blur to trigger validation
    await user.tab()

    await waitFor(() => {
      expect(screen.getByText(/username must be at least 4 characters/i)).toBeInTheDocument()
    })
  })

  it('disables save button when form is not dirty', () => {
    render(<Settings />)

    const saveButton = screen.getByRole('button', { name: /save changes/i })
    expect(saveButton).toBeDisabled()
  })

  it('enables save button when form is dirty', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    const fullNameInput = screen.getByLabelText(/full name/i)
    await user.type(fullNameInput, 'John Doe')

    await waitFor(() => {
      const saveButton = screen.getByRole('button', { name: /save changes/i })
      expect(saveButton).not.toBeDisabled()
    })
  })

  it('submits form successfully with valid data', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    await user.type(screen.getByLabelText(/full name/i), 'John Doe')
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com')
    await user.type(screen.getByLabelText(/username/i), 'johndoe')
    
    const saveButton = screen.getByRole('button', { name: /save changes/i })
    await user.click(saveButton)

    await waitFor(() => {
      expect(screen.getByText(/settings saved successfully/i)).toBeInTheDocument()
    })
  })

  it('saves settings to localStorage on successful submission', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    await user.type(screen.getByLabelText(/full name/i), 'John Doe')
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com')
    await user.type(screen.getByLabelText(/username/i), 'johndoe')
    
    const saveButton = screen.getByRole('button', { name: /save changes/i })
    await user.click(saveButton)

    await waitFor(() => {
      const savedSettings = localStorage.getItem('userSettings')
      expect(savedSettings).toBeTruthy()
      
      const parsedSettings = JSON.parse(savedSettings!)
      expect(parsedSettings.fullName).toBe('John Doe')
      expect(parsedSettings.email).toBe('john@example.com')
      expect(parsedSettings.username).toBe('johndoe')
    })
  })

  it('loads saved settings from localStorage on mount', () => {
    const savedSettings = {
      fullName: 'Jane Doe',
      email: 'jane@example.com',
      username: 'janedoe',
      theme: 'dark',
      language: 'es',
      emailNotifications: false,
      pushNotifications: true,
    }
    localStorage.setItem('userSettings', JSON.stringify(savedSettings))

    render(<Settings />)

    expect(screen.getByLabelText(/full name/i)).toHaveValue('Jane Doe')
    expect(screen.getByLabelText(/email address/i)).toHaveValue('jane@example.com')
    expect(screen.getByLabelText(/username/i)).toHaveValue('janedoe')
  })

  it('resets form to default values when reset is clicked', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    await user.type(screen.getByLabelText(/full name/i), 'John Doe')
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com')
    await user.type(screen.getByLabelText(/username/i), 'johndoe')

    const resetButton = screen.getByRole('button', { name: /reset/i })
    await user.click(resetButton)

    await waitFor(() => {
      expect(screen.getByLabelText(/full name/i)).toHaveValue('')
      expect(screen.getByLabelText(/email address/i)).toHaveValue('')
      expect(screen.getByLabelText(/username/i)).toHaveValue('')
    })
  })

  it('disables buttons during submission', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    await user.type(screen.getByLabelText(/full name/i), 'John Doe')
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com')
    await user.type(screen.getByLabelText(/username/i), 'johndoe')

    const saveButton = screen.getByRole('button', { name: /save changes/i })
    await user.click(saveButton)

    // Button should show loading state
    await waitFor(() => {
      expect(saveButton).toHaveTextContent(/loading/i)
      expect(saveButton).toBeDisabled()
    })
  })

  it('clears success message after 3 seconds', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    await user.type(screen.getByLabelText(/full name/i), 'John Doe')
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com')
    await user.type(screen.getByLabelText(/username/i), 'johndoe')

    const saveButton = screen.getByRole('button', { name: /save changes/i })
    await user.click(saveButton)

    await waitFor(() => {
      expect(screen.getByText(/settings saved successfully/i)).toBeInTheDocument()
    })

    vi.advanceTimersByTime(3000)

    await waitFor(() => {
      expect(screen.queryByText(/settings saved successfully/i)).not.toBeInTheDocument()
    })
  })

  it('handles checkbox toggles correctly', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    const emailNotificationsCheckbox = screen.getByLabelText(/enable email notifications/i)
    const pushNotificationsCheckbox = screen.getByLabelText(/enable push notifications/i)

    expect(emailNotificationsCheckbox).toBeChecked()
    expect(pushNotificationsCheckbox).not.toBeChecked()

    await user.click(emailNotificationsCheckbox)
    await user.click(pushNotificationsCheckbox)

    await waitFor(() => {
      expect(emailNotificationsCheckbox).not.toBeChecked()
      expect(pushNotificationsCheckbox).toBeChecked()
    })
  })

  it('validates username format (alphanumeric and underscores only)', async () => {
    const user = userEvent.setup()
    render(<Settings />)

    const usernameInput = screen.getByLabelText(/username/i)
    await user.type(usernameInput, 'user@name')
    
    // Blur to trigger validation
    await user.tab()

    await waitFor(() => {
      expect(screen.getByText(/username can only contain letters, numbers, and underscores/i)).toBeInTheDocument()
    })
  })
})
