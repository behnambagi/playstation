import type { Metadata } from 'next'

import { RenderParams } from '@/components/RenderParams'
import Link from 'next/link'
import React from 'react'

import { headers as getHeaders } from 'next/headers'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { LoginForm } from '@/components/forms/LoginForm'
import { redirect } from 'next/navigation'

export default async function Login() {
  const headers = await getHeaders()
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers })

  if (user) {
    redirect(`/account?warning=${encodeURIComponent('شما قبلاً وارد شده‌اید.')}`)
  }

  return (
    <div className="container">
      <div className="max-w-xl mx-auto my-12 text-right">
        <RenderParams />

        <h1 className="mb-4 text-[1.8rem]">ورود به حساب</h1>
        <p className="mb-8 text-neutral-600">
          در این بخش می‌توانید وارد حساب کاربری خود شوید تا تاریخچه سفارشات، آدرس‌ها و اطلاعات کاربری خود را مدیریت کنید.
        </p>
        <LoginForm />
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  description: 'برای شروع، وارد حساب کاربری خود شوید یا یک حساب جدید بسازید.',
  openGraph: {
    title: 'ورود',
    url: '/login',
  },
  title: 'ورود',
}
