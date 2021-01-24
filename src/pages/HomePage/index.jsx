import React, { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from 'components/layout/layout';
import { Calendar } from 'components/calendar';
import { Datepicker } from 'components/datepicker';
import { pages } from './_constants';

export const HomePage = memo(() => {
  const [date, setDate] = useState(new Date());

  const handleChange = (params) => {
    console.log('handleChange', params.value);
    setDate(params.value);
  };

  return (
    <Layout center>
      <Calendar onClick={({ value }) => console.log(value)} value={new Date()} withTime />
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
        <Datepicker id="test" onChange={handleChange} value={date} />
      </div>
    </Layout>
  );
});
