import { render, screen } from '@testing-library/react'
import SmartLink from '@/components/SmartLink'

jest.mock('next/link', () => {
  return function MockLink({ href, children, ...rest }) {
    if (href == null) {
      throw new TypeError("Cannot destructure property 'auth' of 'a' as it is undefined.")
    }
    return (
      <a href={typeof href === 'string' ? href : href?.pathname} {...rest}>
        {children}
      </a>
    )
  }
})

describe('SmartLink', () => {
  it('renders an internal link when href is provided', () => {
    render(<SmartLink href='/oops'>Oops</SmartLink>)
    expect(screen.getByText('Oops').closest('a')).toHaveAttribute('href', '/oops')
  })

  it('falls back to a safe href when the post link is missing', () => {
    render(<SmartLink href={undefined}>Missing href</SmartLink>)
    expect(screen.getByText('Missing href').closest('a')).toHaveAttribute('href', '#')
  })
})
