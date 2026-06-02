import React from 'react';
import AuthLayout from '../../../../components/Layouts/AuthLayout';
import LoginForm from '../../containers/LoginForm/LoginForm';

export default function LoginPage() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
