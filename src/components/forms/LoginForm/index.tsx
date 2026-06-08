'use client'

import { FormError } from '@/components/forms/FormError'
import { FormItem } from '@/components/forms/FormItem'
import { Message } from '@/components/Message'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/providers/Auth'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useCallback, useRef } from 'react'
import { useForm } from 'react-hook-form'

type FormData = {
  email: string
  password: string
}

export const LoginForm: React.FC = () => {
  const searchParams = useSearchParams()
  const allParams = searchParams.toString() ? `?${searchParams.toString()}` : ''
  const redirect = useRef(searchParams.get('redirect'))
  const { login } = useAuth()
  const router = useRouter()
  const [error, setError] = React.useState<null | string>(null)

  const {
    formState: { errors, isLoading },
    handleSubmit,
    register,
  } = useForm<FormData>()

  const onSubmit = useCallback(
    async (data: FormData) => {
      try {
        await login(data)
        if (redirect?.current) router.push(redirect.current)
        else router.push('/account')
      } catch (_) {
        setError('ایمیل یا رمز عبور اشتباه است. لطفاً دوباره تلاش کنید.')
      }
    },
    [login, router],
  )

  return (
    <form className="text-right" onSubmit={handleSubmit(onSubmit)}>
      <Message className="classes.message" error={error} />
      <div className="flex flex-col gap-8">
        <FormItem>
          <Label className="w-full block" htmlFor="email">ایمیل</Label>
          <Input
            id="email"
            type="email"
            placeholder="example@email.com"
            {...register('email', { required: 'ایمیل الزامی است.' })}
          />
          {errors.email && <FormError message={errors.email.message} />}
        </FormItem>

        <FormItem>
          <Label className="w-full block" htmlFor="password">رمز عبور</Label>
          <Input
            id="password"
            type="password"
            placeholder="********"
            {...register('password', { required: 'رمز عبور الزامی است.' })}
          />
          {errors.password && <FormError message={errors.password.message} />}
        </FormItem>

        <div className="text-primary/70 mb-6 prose prose-a:hover:text-primary dark:prose-invert">
          <p>
            رمز عبور خود را فراموش کرده‌اید؟{' '}
            <Link href={`/forgot-password${allParams}`}>برای بازیابی کلیک کنید</Link>
          </p>
        </div>
      </div>

      <div className="flex flex-row-reverse gap-4 justify-between">
        <Button className="grow" disabled={isLoading} size="lg" type="submit" variant="default">
          {isLoading ? 'در حال پردازش...' : 'ورود'}
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href={`/create-account${allParams}`} className="grow max-w-[50%]">
            ایجاد حساب کاربری
          </Link>
        </Button>
      </div>
    </form>
  )
}
