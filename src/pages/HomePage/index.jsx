import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from 'components/layout';
import { pages } from './_constants';

export const HomePage = memo(() => (
  <Layout center>
    <nav>
      <ul>
        {pages.map((item) => (
          <li>
            <Link key={item.name} target="_blank" to={item.href}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </Layout>
));
