import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { settingsSchema, type SettingsFormData } from '../schemas/settingsSchema'
import Input from '../components/Input'
import Select from '../components/Select'
import Checkbox from '../components/Checkbox'
import Button from '../components/Button'

const STORAGE_KEY = 'userSettings'

const Settings = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  // Load saved settings from localStorage with error handling
  const getDefaultValues = (): SettingsFormData => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_KEY)
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings)
        // Validate against schema to ensure data integrity
        return settingsSchema.parse(parsed)
      }
    } catch (error) {
      console.error('Failed to load saved settings:', error)
      localStorage.removeItem(STORAGE_KEY)
    }
    
    return {
      fullName: '',
      email: '',
      username: '',
      theme: 'light',
      language: 'en',
      emailNotifications: true,
      pushNotifications: false,
    }
  }

  const defaultValues = getDefaultValues()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues,
    mode: 'onBlur',
  })

  const onSubmit = async (data: SettingsFormData) => {
    setIsSubmitting(true)
    setSaveSuccess(false)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))

    setIsSubmitting(false)
    setSaveSuccess(true)

    // Clear success message after 3 seconds
    setTimeout(() => {
      setSaveSuccess(false)
    }, 3000)
  }

  const handleReset = () => {
    reset(defaultValues)
    setSaveSuccess(false)
  }

  const themeOptions = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
  ]

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Manage your account preferences and settings
          </p>

          {saveSuccess && (
            <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-300 rounded-lg">
              Settings saved successfully!
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              id="fullName"
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              error={errors.fullName?.message}
              {...register('fullName')}
            />

            <Input
              id="email"
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              id="username"
              label="Username"
              type="text"
              placeholder="Enter your username"
              error={errors.username?.message}
              {...register('username')}
            />

            <Select
              id="theme"
              label="Theme"
              options={themeOptions}
              error={errors.theme?.message}
              {...register('theme')}
            />

            <Select
              id="language"
              label="Language"
              options={languageOptions}
              error={errors.language?.message}
              {...register('language')}
            />

            <div className="space-y-4">
              <Checkbox
                id="emailNotifications"
                label="Enable Email Notifications"
                {...register('emailNotifications')}
              />

              <Checkbox
                id="pushNotifications"
                label="Enable Push Notifications"
                {...register('pushNotifications')}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                variant="primary"
                isLoading={isSubmitting}
                disabled={!isDirty}
                className="flex-1"
              >
                Save Changes
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={handleReset}
                disabled={!isDirty || isSubmitting}
                className="flex-1"
              >
                Reset
              </Button>
            </div>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Changes are saved locally to your browser</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
