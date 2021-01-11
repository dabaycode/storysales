import React from 'react';
import {
  Link
} from 'react-router-dom';
import Layout from 'components/layout/layout';

const HomePage = () => {
  const pages = [
    { name: "Sign Up", href: "/signup" },
    { name: "Login", href: "/login" },
    { name: "Reset password", href: "/reset-password" },
    { name: "New password", href: "/new-password" },
    { name: "Add app", href: "/add-app" },
    { name: "SDK instruction", href: "/sdk-instruction" },
    { name: "Settings", href: "/settings" },
    { name: "Editor", href: "/editor" },
    { name: "Editor-2", href: "/editor-2" },
  ];

  return (
    <Layout center>
      <nav>
        <ul>
          {
            pages.map((item, index) => (
              <li>
                <Link target="_blank" to={item.href}>{item.name}</Link>
              </li>
            ))
          }
        </ul>
      </nav>
    </Layout>
  )
};

export default HomePage;
