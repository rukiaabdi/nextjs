
'use server';

type FormState = {
  success: boolean;
  message: string;
  error: string;
};

// Basic Form
export async function submitForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {

  const email = formData.get('email')?.toString();

  console.log('Submitted Email:', email);

  return {
    success: true,
    message: 'Thanks for submitting!',
    error: ''
  };
}

//  Required Field
export async function checkPassword(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {

  const password = formData.get('password')?.toString();

  if (!password || password.length < 6) {
    return {
      success: false,
      message: '',
      error: 'Password must be at least 6 characters.'
    };
  }

  return {
    success: true,
    message: 'Password is valid!',
    error: ''
  };
}

//  Full Name Greeting
export async function greetUser(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {

  const firstName = formData.get('firstName')?.toString();
  const lastName = formData.get('lastName')?.toString();

  if (!firstName?.trim() || !lastName?.trim()) {
    return {
      success: false,
      message: '',
      error: 'Both names are required.'
    };
  }

  return {
    success: true,
    message: `Hello, ${firstName} ${lastName}!`,
    error: ''
  };
}
