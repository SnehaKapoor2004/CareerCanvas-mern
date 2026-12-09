const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())

const isValidPhone = (phone) => {
  const trimmedPhone = phone.trim()
  const digitCount = trimmedPhone.replace(/\D/g, '').length

  return /^\+?[0-9\s().-]+$/.test(trimmedPhone) && digitCount >= 7 && digitCount <= 15
}

export const validatePersonalInfoField = (field, value) => {
  const trimmedValue = typeof value === 'string' ? value.trim() : ''

  if (field === 'full_name' && !trimmedValue) {
    return 'Full Name is required'
  }

  if (field === 'email') {
    if (!trimmedValue) return 'Email Address is required'
    if (!isValidEmail(trimmedValue)) return 'Please enter a valid email address'
  }

  if (field === 'phone' && trimmedValue && !isValidPhone(trimmedValue)) {
    return 'Enter a valid phone number with 7 to 15 digits'
  }

  return ''
}

export const validatePersonalInfo = (personalInfo = {}) => {
  const fieldsToValidate = ['full_name', 'email', 'phone']
  return fieldsToValidate.reduce((errors, field) => {
    const message = validatePersonalInfoField(field, personalInfo[field] || '')
    if (message) errors[field] = message
    return errors
  }, {})
}
