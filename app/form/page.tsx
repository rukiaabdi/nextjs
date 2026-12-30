
'use client';

import { useActionState } from 'react';

import {
  submitForm,
  checkPassword,
  greetUser
} from './actions';

const initialState = {
  success: false,
  message: '',
  error: ''
};

export default function FormPage() {

  const [emailState, emailAction] =
    useActionState(submitForm, initialState);

  const [passwordState, passwordAction] =
    useActionState(checkPassword, initialState);

  const [nameState, nameAction] =
    useActionState(greetUser, initialState);

  return (
    <div>

      {/*  Basic Form */}
      <h2> Basic Form</h2>

      <form action={emailAction}>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
        />

        <button type="submit">Submit</button>

        {emailState.message && <p>{emailState.message}</p>}
        {emailState.error && <p>{emailState.error}</p>}
      </form>

      <hr />

      {/*  Required Field */}
      <h2> Required Field</h2>

      <form action={passwordAction}>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          required
        />

        <button type="submit">Submit</button>

        {passwordState.message && <p>{passwordState.message}</p>}
        {passwordState.error && <p>{passwordState.error}</p>}
      </form>

      <hr />

      {/*  Full Name Greeting */}
      <h2> Full Name Greeting</h2>

      <form action={nameAction}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          required
        />

        <button type="submit">Submit</button>

        {nameState.message && <p>{nameState.message}</p>}
        {nameState.error && <p>{nameState.error}</p>}
      </form>

    </div>
  );
}
