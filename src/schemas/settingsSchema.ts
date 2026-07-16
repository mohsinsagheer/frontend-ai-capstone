import { z } from 'zod'

export const settingsSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required')
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name must not exceed 100 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  username: z
    .string()
    .min(1, 'Username is required')
    .min(4, 'Username must be at least 4 characters')
    .max(20, 'Username must not exceed 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  theme: z.enum(['light', 'dark'], {
    message: 'Theme is required',
  }),
  language: z.enum(['en', 'es', 'fr'], {
    message: 'Language is required',
  }),
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
})

export type SettingsFormData = z.infer<typeof settingsSchema>
