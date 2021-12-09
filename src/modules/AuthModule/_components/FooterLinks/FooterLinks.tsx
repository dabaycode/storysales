import React from 'react';
import block from 'bem-cn';
import { Link } from 'react-router-dom';
import './FooterLinks.scss';

const b = block('FooterLinks');

type PropTypes = {
  links: Array<{ href: string; title: string }>;
};

export const FooterLinks = ({ links }: PropTypes) => (
  <section className={b()}>
    {links.map((link) => (
      <Link className={b('link')} to={link.href}>
        {link.title}
      </Link>
    ))}
  </section>
);
