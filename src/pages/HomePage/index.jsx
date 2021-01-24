import React, { memo, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from 'components/layout/layout';
import { Calendar } from 'components/calendar';
import { Datepicker } from 'components/datepicker';
import { pages } from './_constants';

export const HomePage = memo(() => {
  const [date, setDate] = useState(new Date());

  const handleChange = useCallback((params) => {
    console.log('handleChange', params);
    console.log('handleChange', typeof params.value);
    setDate(params.value);
  }, []);

  return (
    <Layout center>
      {/* <Calendar onChange={handleChange} value={date} withTime /> */}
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
      <div style={{ width: '300px', height: '400px' }}>
        <Datepicker id="test" lang="ru" onChange={handleChange} value={date} />
      </div>
    </Layout>
  );
});
