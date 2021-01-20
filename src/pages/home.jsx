import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from 'components/layout/layout'
import { Calendar } from 'components/calendar'
import { Datepicker } from 'components/datepicker'

const HomePage = () => {
  const pages = [
    { name: 'Sign Up', href: '/signup' },
    { name: 'Login', href: '/login' },
    { name: 'Reset password', href: '/reset-password' },
    { name: 'New password', href: '/new-password' },
    { name: 'Add app', href: '/add-app' },
    { name: 'SDK instruction', href: '/sdk-instruction' },
    { name: 'Settings', href: '/settings' },
    { name: 'Editor', href: '/editor' },
    { name: 'Editor-2', href: '/editor-2' }
  ]

  const [date, setDate] = useState(new Date())

  const handleChange = (params) => {
    console.log('handleChange', params.value)
    setDate(params.value)
  }

  return (
    <Layout center>
      <Calendar
        onClick={({ value }) => console.log(value)}
        value={new Date()}
        withTime
      />
      <nav>
        <ul>
          {pages.map((item, index) => (
            <li>
              <Link target="_blank" to={item.href}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div style={{ width: '300px', height: '400px' }}>
        <Datepicker id="test" onChange={handleChange} value={date} />
      </div>
    </Layout>
  )
}

export default HomePage
